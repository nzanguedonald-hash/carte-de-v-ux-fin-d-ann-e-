import { put, head } from '@vercel/blob';

const ID_RE = /^[a-f0-9]{20}$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function newId() {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 20);
}

async function saveCount(id, n) {
  await put('counts/' + id + '.json', JSON.stringify({ n: n }), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60
  });
}

async function loadCount(id) {
  try {
    const info = await head('counts/' + id + '.json');
    const res = await fetch(info.url + '?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.n === 'number' && data.n >= 0 ? data.n : 0;
  } catch (e) {
    return null;
  }
}

// Compteur d'ouvertures d'une carte : création, lecture et incrément.
export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
  const n = await loadCount(id);
  return json({ n: n === null ? 0 : n });
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'body' }, 400);

  if (body.op === 'create') {
    try {
      const id = newId();
      await saveCount(id, 0);
      return json({ id: id });
    } catch (e) {
      return json({ error: 'storage' }, 503);
    }
  }

  if (body.op === 'hit') {
    const id = String(body.id || '');
    if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
    try {
      let n = await loadCount(id);
      if (n === null) n = 0;
      // deux lectures rapprochées : on relit une fois pour limiter les pertes
      await new Promise(function (r) { setTimeout(r, 40); });
      const again = await loadCount(id);
      if (again !== null && again > n) n = again;
      n += 1;
      await saveCount(id, n);
      return json({ n: n });
    } catch (e) {
      return json({ error: 'storage' }, 503);
    }
  }

  return json({ error: 'op' }, 400);
}
