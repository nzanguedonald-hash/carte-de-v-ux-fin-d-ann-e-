const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Envoi d'une photo de carte (stockée dans R2, le lien ne contient que son identifiant)
    if (url.pathname === '/api/photo') {
      if (request.method !== 'POST') return json({ error: 'method' }, 405);
      const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!TYPES[type]) return json({ error: 'type' }, 415);
      const declared = Number(request.headers.get('content-length') || 0);
      if (declared > MAX_BYTES) return json({ error: 'size' }, 413);
      const buf = await request.arrayBuffer();
      if (buf.byteLength === 0 || buf.byteLength > MAX_BYTES) return json({ error: 'size' }, 413);

      const b = new Uint8Array(buf.slice(0, 12));
      const isJpg = b[0] === 0xFF && b[1] === 0xD8;
      const isPng = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
      const isWebp = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
      if (!isJpg && !isPng && !isWebp) return json({ error: 'content' }, 415);

      const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
      await env.FILES.put('photos/' + id, buf, {
        httpMetadata: { contentType: type, cacheControl: 'public, max-age=31536000, immutable' }
      });
      return json({ id });
    }

    // Lecture d'une photo de carte
    if (url.pathname.startsWith('/api/photo/') && request.method === 'GET') {
      const id = url.pathname.slice('/api/photo/'.length);
      if (!/^[a-f0-9]{20}$/.test(id)) return json({ error: 'id' }, 400);
      const obj = await env.FILES.get('photos/' + id);
      if (!obj) return json({ error: 'not found' }, 404);
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set('etag', obj.httpEtag);
      headers.set('cache-control', 'public, max-age=31536000, immutable');
      return new Response(obj.body, { headers });
    }

    return env.ASSETS.fetch(request);
  }
};
