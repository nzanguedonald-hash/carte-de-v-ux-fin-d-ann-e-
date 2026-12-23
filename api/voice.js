import { put } from '@vercel/blob';

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3' };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

// Envoi d'un message vocal de carte : stocké sur Vercel Blob, le lien ne garde que son adresse.
export async function POST(request) {
  const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const ext = TYPES[type];
  if (!ext) return json({ error: 'type' }, 415);

  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BYTES) return json({ error: 'size' }, 413);

  const buf = await request.arrayBuffer();
  if (buf.byteLength === 0 || buf.byteLength > MAX_BYTES) return json({ error: 'size' }, 413);

  try {
    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    const blob = await put('voices/' + id + '.' + ext, buf, {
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
