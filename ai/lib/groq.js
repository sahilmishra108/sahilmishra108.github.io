// Shared helpers for the portfolio's AI endpoints (Vercel serverless functions).

const ALLOWED_ORIGINS = new Set([
  "https://sahilmishra108.github.io",
  "http://localhost:8766",
  "http://127.0.0.1:8766",
]);

// Answers CORS and pre-flight requests. Returns false when the request should stop here.
export function cors(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.status(204).end(); return false; }
  if (req.method !== "POST") { res.status(405).json({ error: "POST only" }); return false; }
  if (!ALLOWED_ORIGINS.has(origin)) { res.status(403).json({ error: "origin not allowed" }); return false; }
  return true;
}

// Best-effort limit per visitor IP, per warm function instance.
const hits = new Map();
export function rateLimited(req, max, windowMs) {
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

const API = "https://api.groq.com/openai/v1";
const SKIP = /whisper|tts|playai|guard|prompt-guard|orpheus|distil|compound|vision/i;
let liveModels = null;   // what this key can use, looked up once per warm instance

// Asks Groq which models this key can use; used when a preferred model has been retired.
async function availableModels(key) {
  if (liveModels) return liveModels;
  const r = await fetch(`${API}/models`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(6000) });
  if (!r.ok) return [];
  liveModels = ((await r.json()).data || []).filter(m => m.active !== false && !SKIP.test(m.id)).map(m => m.id);
  return liveModels;
}

async function call(key, model, { messages, maxTokens, temperature, json }) {
  const reasoning = /gpt-oss|qwen3/i.test(model);
  const r = await fetch(`${API}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model, messages, temperature,
      // reasoning models spend tokens thinking first, so give them room and keep the thinking short
      max_tokens: reasoning ? maxTokens + 1200 : maxTokens,
      ...(reasoning ? { reasoning_effort: "low" } : {}),
      ...(json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) {
    const err = new Error(`Groq ${r.status} (${model}): ${(await r.text()).slice(0, 200)}`);
    err.retire = r.status === 404 || r.status === 400;   // model gone or not usable this way: try another
    throw err;
  }
  const data = await r.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}

// Tries the preferred models in order, then any other model the key can use.
export async function groq({ models, ...opts }) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY is not set");
  const tried = new Set();
  let lastErr;
  for (const pass of [models, null]) {
    const list = pass || (await availableModels(key)).filter(m => !tried.has(m)).slice(0, 3);
    for (const model of list) {
      if (tried.has(model)) continue;
      tried.add(model);
      try {
        const out = await call(key, model, opts);
        if (out) return out;
        lastErr = new Error(`empty reply from ${model}`);
      } catch (e) {
        lastErr = e;
        if (!e.retire) throw e;
      }
    }
  }
  throw lastErr || new Error("no Groq model available");
}
