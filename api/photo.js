import { put } from '@vercel/blob';

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

// Envoi d'une photo de carte : elle est stockée sur Vercel Blob et le lien ne garde que son adresse.
export async function POST(request) {
  const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const ext = TYPES[type];
  if (!ext) return json({ error: 'type' }, 415);

  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BYTES) return json({ error: 'size' }, 413);

  const buf = await request.arrayBuffer();
  if (buf.byteLength === 0 || buf.byteLength > MAX_BYTES) return json({ error: 'size' }, 413);

  const b = new Uint8Array(buf.slice(0, 12));
  const isJpg = b[0] === 0xFF && b[1] === 0xD8;
  const isPng = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
  const isWebp = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
  if (!isJpg && !isPng && !isWebp) return json({ error: 'content' }, 415);

  try {
    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    const blob = await put('photos/' + id + '.' + ext, buf, {
      access: 'public',
      contentType: type,
      addRandomSuffix: false,
      cacheControlMaxAge: 31536000
    });
    return json({ id: blob.url });
  } catch (e) {
    return json({ error: 'storage' }, 503);
  }
}
