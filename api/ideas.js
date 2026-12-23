// Idées de messages de vœux générées par IA (Gemini gratuit, repli Groq).
// Variables d'environnement attendues : GEMINI_API_KEY (prioritaire), GROQ_API_KEY (facultative).
// Aucune clé n'est jamais renvoyée au navigateur.

const LANG_NAME = { fr: 'French', en: 'English' };
const THEME_NAME = { noel: 'Christmas', nouvelan: 'New Year' };
const GEMINI_FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-3.8-flash'];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function buildPrompt({ lang, theme, to, count, avoid }) {
  const langName = LANG_NAME[lang] || 'French';
  const themeName = THEME_NAME[theme] || 'Christmas';
  const who = to ? ` The recipient's first name is "${to}". You may use this first name naturally in some of the messages.` : '';
  const avoidTxt = avoid.length
    ? `\nDo not repeat or closely copy these previous ideas:\n${avoid.map((s) => '- ' + s).join('\n')}`
    : '';
  return `Write ${count} short greeting-card wishes in ${langName} for a ${themeName} card.${who}
Rules:
- Each wish is 1 to 3 sentences, between 40 and 300 characters.
- Warm, sincere and personal tone.
- No emoji, no hashtag, no numbering, no surrounding quotes.
- Vary the wording and the ideas between the wishes.
- Answer ONLY with the ${count} wishes, one per line, with no introduction and no title.${avoidTxt}`;
}

function cleanIdeas(text, count, avoid) {
  const out = [];
  const seen = new Set(avoid.map((s) => s.toLowerCase()));
  for (const raw of String(text || '').split(/\r?\n/)) {
    let s = raw.trim();
    if (!s) continue;
    s = s.replace(/^[-*•\u2022\d.)\s]+/, '');
    s = s.replace(/^["'«»“”\s]+|["'«»“”\s]+$/g, '');
    s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '');
    s = s.replace(/\s+/g, ' ').trim();
    if (s.length < 20 || s.length > 400) continue;
    const key = s.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
    if (out.length >= count) break;
  }
  return out;
}

async function callGemini(key, prompt, modelOverride) {
  const models = [];
  if (modelOverride) models.push(modelOverride.trim());
  for (const m of GEMINI_FALLBACK_MODELS) {
    if (!models.includes(m)) models.push(m);
  }
  let lastErr = null;
  for (const model of models) {
    let res;
    try {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 1.0, maxOutputTokens: 2048 }
        })
      });
    } catch (e) {
      lastErr = new Error('gemini network');
      continue;
    }
    if (!res.ok) {
      let msg = '';
      try { msg = await res.text(); } catch (e) {}
      if (res.status === 404 || (res.status === 400 && /model/i.test(msg))) {
        lastErr = new Error('gemini model');
        continue;
      }
      lastErr = new Error('gemini ' + res.status);
      break;
    }
    let data;
    try { data = await res.json(); } catch (e) { lastErr = new Error('gemini json'); continue; }
    const cand = data && data.candidates && data.candidates[0];
    const parts = cand && cand.content && cand.content.parts;
    const text = Array.isArray(parts) ? parts.map((p) => (p && typeof p.text === 'string' ? p.text : '')).join('\n') : '';
    if (text.trim()) return text;
    lastErr = new Error('gemini empty');
  }
  throw lastErr || new Error('gemini failed');
}

async function callGroq(key, prompt, modelOverride) {
  const model = (modelOverride || '').trim() || 'openai/gpt-oss-20b';
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
    body: JSON.stringify({
      model,
      temperature: 1.0,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) throw new Error('groq ' + res.status);
  const data = await res.json();
  const msg = data && data.choices && data.choices[0] && data.choices[0].message;
  return (msg && typeof msg.content === 'string' && msg.content) || '';
}

// GET : indique si une clé est configurée (sans jamais l'afficher).
export async function GET() {
  const gemini = !!process.env.GEMINI_API_KEY;
  const groq = !!process.env.GROQ_API_KEY;
  return json({ ready: gemini || groq, provider: gemini ? 'gemini' : groq ? 'groq' : null });
}

// POST { lang, theme, to, count, avoid } -> { ideas: [...], provider }
export async function POST(request) {
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: 'body' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'body' }, 400);

  const lang = body.lang === 'en' ? 'en' : 'fr';
  const theme = body.theme === 'nouvelan' ? 'nouvelan' : 'noel';
  const to = typeof body.to === 'string' ? body.to.trim().slice(0, 40) : '';
  const count = Math.max(1, Math.min(6, parseInt(body.count, 10) || 4));
  const avoid = Array.isArray(body.avoid)
    ? body.avoid.filter((s) => typeof s === 'string').map((s) => s.trim().slice(0, 400)).filter(Boolean).slice(-16)
    : [];

  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  if (!geminiKey && !groqKey) return json({ error: 'nokey' }, 503);

  const prompt = buildPrompt({ lang, theme, to, count, avoid });
  let text = '';
  let provider = '';
  if (geminiKey) {
    try { text = await callGemini(geminiKey, prompt, process.env.GEMINI_MODEL); provider = 'gemini'; } catch (e) {}
  }
  if (!text && groqKey) {
    try { text = await callGroq(groqKey, prompt, process.env.GROQ_MODEL); provider = 'groq'; } catch (e) {}
  }

  const ideas = cleanIdeas(text, count, avoid);
  if (!ideas.length) return json({ error: 'ai' }, 502);
  return json({ ideas, provider });
}
