import { put, head } from '@vercel/blob';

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

function newId() {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 20);
}

function str(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

// Ne garde que les champs utiles et bornés d'une carte.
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

async function loadGroup(id) {
  const info = await head('groups/' + id + '.json');
  const res = await fetch(info.url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!res.ok) throw new Error('read');
  return JSON.parse(await res.text());
}

async function saveGroup(id, data) {
  await put('groups/' + id + '.json', JSON.stringify(data), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60
  });
}

// Carte à plusieurs : création, lecture et signature.
export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
  try {
    const data = await loadGroup(id);
    return json(data);
  } catch (e) {
    return json({ error: 'not found' }, 404);
  }
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'body' }, 400);

  if (body.op === 'create') {
    const card = cleanCard(body.card);
    if (!card) return json({ error: 'card' }, 400);
    try {
      const id = newId();
      await saveGroup(id, { card: card, entries: [], at: Date.now() });
      return json({ id: id });
    } catch (e) {
      return json({ error: 'storage' }, 503);
    }
  }

  if (body.op === 'sign') {
    const id = String(body.id || '');
    if (!ID_RE.test(id)) return json({ error: 'id' }, 400);
    const entry = { name: str(body.name, MAX_NAME), msg: typeof body.msg === 'string' ? body.msg.trim().slice(0, MAX_MSG) : '' };
    if (!entry.name || !entry.msg) return json({ error: 'entry' }, 400);
    try {
      const data = await loadGroup(id);
      if (!Array.isArray(data.entries)) data.entries = [];
      if (data.entries.length >= MAX_ENTRIES) return json({ error: 'full' }, 429);
      data.entries.push(entry);
      await saveGroup(id, data);
      return json({ ok: true, count: data.entries.length });
    } catch (e) {
      return json({ error: 'not found' }, 404);
    }
  }

  return json({ error: 'op' }, 400);
}
