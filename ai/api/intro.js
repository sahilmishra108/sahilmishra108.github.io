// POST /api/intro -> { chill: [3 lines], casual: [3 lines] }
// A fresh, playful intro for every visit to the portfolio.
import { cors, rateLimited, groq } from "../lib/groq.js";

const ANGLES = [
  "grabbing chai and just scrolling", "talking to computers more than people", "debugging at 3am and regretting it",
  "pretending to be productive", "a sleepy sunday mood", "the wifi that always drops at the worst moment",
  "snacks as a main personality trait", "making a to-do list instead of doing the things", "thinking about lunch",
  "tabs that never get closed",
];

const clean = a => Array.isArray(a) && a.length === 3 && a.every(s => typeof s === "string" && s.length > 3 && s.length <= 160)
  ? a.map(s => s.replace(/[<>]/g, "").trim()) : null;

export default async function handler(req, res) {
  if (!cors(req, res)) return;
  if (rateLimited(req, 12, 10 * 60 * 1000)) return res.status(429).json({ error: "slow down" });

  const angle = ANGLES[Math.floor(Math.random() * ANGLES.length)];
  try {
    const out = await groq({
      models: ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "llama-3.1-8b-instant"],
      temperature: 1.0,
      maxTokens: 400,
      json: true,
      messages: [
        { role: "system", content:
`You write the opening lines of Sahil's personal portfolio, in first person, as Sahil.
Return JSON: {"chill": [3 strings], "casual": [3 strings]}.
- "chill": very relaxed, lowercase, slangy, a bit funny. Line 1 greets and says the name Sahil. Each line under 90 characters.
- "casual": friendly and warm with light jokes, normal capitalisation. Line 1 greets and says the name Sahil. Each line under 140 characters.
- Keep it simple, silly and humble, like a friend saying hi. Joke about everyday things (chai, snacks, wifi, procrastination, sleep).
- Do NOT mention projects, jobs, internships, companies, awards, skills, degrees, tools or achievements. No bragging or showing off, no "AI engineer" talk, no numbers.
- No hashtags, no HTML, no markdown, at most one emoji per version.` },
        { role: "user", content: `Write a brand-new version. Today's theme to lean on: ${angle}. Random seed: ${Math.random().toString(36).slice(2, 8)}.` },
      ],
    });
    const j = JSON.parse(out.replace(/^```(?:json)?\s*|\s*```$/g, ""));
    const chill = clean(j.chill), casual = clean(j.casual);
    if (!chill || !casual) throw new Error("bad shape");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ chill, casual });
  } catch (e) {
    console.error("intro:", e.message);
    return res.status(502).json({ error: "intro unavailable" });
  }
}
