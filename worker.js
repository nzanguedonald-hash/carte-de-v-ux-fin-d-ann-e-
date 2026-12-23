const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const VOICE_TYPES = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3' };
const ID_RE = /^[a-f0-9]{20}$/;
const MAX_ENTRIES = 80;
const MAX_NAME = 40;
const MAX_MSG = 1000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function cleanCard(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return null;
  const card = {
    imgId: str(c.imgId, 20) || 'sapin',
    theme: c.theme === 'nouvelan' ? 'nouvelan' : 'noel',
    to: str(c.to, 60),
    from: str(c.from, 60),
    msg: typeof c.msg === 'string' ? c.msg.slice(0, 20000) : '',
    music: str(c.music, 20) || 'none'
  };
  if (typeof c.photo === 'string' && c.photo) card.photo = c.photo.slice(0, 500);
  if (typeof c.sig === 'string' && c.sig) card.sig = c.sig.slice(0, 500);
  if (typeof c.voice === 'string' && c.voice) card.voice = c.voice.slice(0, 500);
  return card;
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
      if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
      const obj = await env.FILES.get('photos/' + id);
      if (!obj) return json({ error: 'not found' }, 404);
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set('etag', obj.httpEtag);
      headers.set('cache-control', 'public, max-age=31536000, immutable');
      return new Response(obj.body, { headers });
    }

    // Envoi d'un message vocal de carte
    if (url.pathname === '/api/voice') {
      if (request.method !== 'POST') return json({ error: 'method' }, 405);
      const type = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!VOICE_TYPES[type]) return json({ error: 'type' }, 415);
      const declared = Number(request.headers.get('content-length') || 0);
      if (declared > MAX_BYTES) return json({ error: 'size' }, 413);
      const buf = await request.arrayBuffer();
      if (buf.byteLength === 0 || buf.byteLength > MAX_BYTES) return json({ error: 'size' }, 413);

      const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
      await env.FILES.put('voices/' + id, buf, {
        httpMetadata: { contentType: type, cacheControl: 'public, max-age=31536000, immutable' }
      });
      return json({ id });
    }

    // Lecture d'un message vocal
    if (url.pathname.startsWith('/api/voice/') && request.method === 'GET') {
      const id = url.pathname.slice('/api/voice/'.length);
      if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
      const obj = await env.FILES.get('voices/' + id);
      if (!obj) return json({ error: 'not found' }, 404);
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set('etag', obj.httpEtag);
      headers.set('cache-control', 'public, max-age=31536000, immutable');
      return new Response(obj.body, { headers });
    }

    // Carte à plusieurs : lecture
    if (url.pathname === '/api/group' && request.method === 'GET') {
      const id = url.searchParams.get('id') || '';
      if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
      const obj = await env.FILES.get('groups/' + id + '.json');
      if (!obj) return json({ error: 'not found' }, 404);
      return json(JSON.parse(await obj.text()));
    }

    // Carte à plusieurs : création et signature
    if (url.pathname === '/api/group' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
      if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'body' }, 400);

      if (body.op === 'create') {
        const card = cleanCard(body.card);
        if (!card) return json({ error: 'card' }, 400);
        const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
        await env.FILES.put('groups/' + id + '.json', JSON.stringify({ card, entries: [], at: Date.now() }), {
          httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' }
        });
        return json({ id });
      }

      if (body.op === 'sign') {
        const id = String(body.id || '');
        if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
        const entry = { name: str(body.name, MAX_NAME), msg: typeof body.msg === 'string' ? body.msg.trim().slice(0, MAX_MSG) : '' };
        if (!entry.name || !entry.msg) return json({ error: 'entry' }, 400);
        const key = 'groups/' + id + '.json';
        const obj = await env.FILES.get(key);
        if (!obj) return json({ error: 'not found' }, 404);
        let data;
        try { data = JSON.parse(await obj.text()); } catch (e) { return json({ error: 'read' }, 500); }
        if (!Array.isArray(data.entries)) data.entries = [];
        if (data.entries.length >= MAX_ENTRIES) return json({ error: 'full' }, 429);
        data.entries.push(entry);
        await env.FILES.put(key, JSON.stringify(data), {
          httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' }
        });
        return json({ ok: true, count: data.entries.length });
      }

      return json({ error: 'op' }, 400);
    }

    // Compteur d'ouvertures d'une carte : lecture
    if (url.pathname === '/api/track' && request.method === 'GET') {
      const id = url.searchParams.get('id') || '';
      if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
      const obj = await env.FILES.get('counts/' + id + '.json');
      if (!obj) return json({ n: 0 });
      let data;
      try { data = JSON.parse(await obj.text()); } catch (e) { data = { n: 0 }; }
      return json({ n: typeof data.n === 'number' && data.n >= 0 ? data.n : 0 });
    }

    // Compteur d'ouvertures d'une carte : création et incrément
    if (url.pathname === '/api/track' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
      if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'body' }, 400);

      if (body.op === 'create') {
        const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
        await env.FILES.put('counts/' + id + '.json', JSON.stringify({ n: 0 }), {
          httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' }
        });
        return json({ id });
      }

      if (body.op === 'hit') {
        const id = String(body.id || '');
        if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
        const key = 'counts/' + id + '.json';
        const obj = await env.FILES.get(key);
        let data;
        try { data = obj ? JSON.parse(await obj.text()) : { n: 0 }; } catch (e) { data = { n: 0 }; }
        const n = (typeof data.n === 'number' && data.n >= 0 ? data.n : 0) + 1;
        await env.FILES.put(key, JSON.stringify({ n: n }), {
          httpMetadata: { contentType: 'application/json', cacheControl: 'no-store' }
        });
        return json({ n: n });
      }

      return json({ error: 'op' }, 400);
    }

    return env.ASSETS.fetch(request);
  }
};
