/* =========================================================================
   🤖 sahil.ai: a tiny bot that runs in the browser (no API key needed)
   Each entry: keywords to match → reply. Edit freely.
   ========================================================================= */
const RESUME = "Sahil_Mishra_Resume.pdf";   // the PDF sitting next to index.html
$("#cvBar").href = RESUME;
const BRAIN = [
  { k: ["resume", "cv", "pdf", "download"], a: "Sure, here's Sahil's resume. One click and it's yours 📄", cv: true },
  { k: ["contact", "email", "mail", "reach", "phone", "number", "call", "whatsapp", "linkedin", "github", "hire", "connect"], a: "Here's how to reach Sahil:\n✉ Email: sahilkrmishra108@gmail.com\n📞 Phone: +91 87088 78446\n💼 LinkedIn: linkedin.com/in/sahil-kr-mishra108\nHe replies faster than a cold start ⚡", contact: true },
  { k: ["hi", "hello", "hey", "yo", "sup", "namaste"], a: "hey hey 👋 I'm Sahil's tiny AI sidekick. Ask me about his skills, experience, projects, or how to reach him." },
  { k: ["who", "about", "yourself", "sahil", "intro"], a: "Sahil Mishra is a GenAI & applied ML enthusiast doing a B.Tech in AI & Data Science at MAIT, Delhi. He likes building AI things that help real people, ideally with chai in hand ☕" },
  { k: ["skill", "stack", "tech", "know", "language", "tools"], a: "Python, C++, C and SQL. On the ML side: PyTorch, TensorFlow, Scikit-learn, Hugging Face, LangChain, LangGraph and RAG. For shipping things: React, Next.js, Node.js, Express, FastAPI, Streamlit, Tailwind and MySQL." },
  { k: ["experience", "work", "intern", "job", "iit", "bhu", "path", "qualcomm", "snapdragon", "bharat", "mobility", "expo", "jbm", "inamigos", "content", "writer", "mindshare", "ngo", "children", "education", "strategy", "operations"], a: "He's a Research Intern at IIT BHU (May–Aug 2026), working on a Smart Bus Transport system with the Andhra Pradesh Transport Department. Before that he was a Digital Health Intern at PATH (Sep 2025–Feb 2026). He also represented Qualcomm as a Technical Brand Promoter at the India AI Impact Summit 2026, led a 12-member team at the JBM stall at Bharat Mobility Global Expo 2025, and was a Content Writer intern at InAmigos Foundation. Another role is Associate, Strategy and Operations at Mindshare India, an NGO that helps children get an education." },
  { k: ["project", "built", "build", "vilochan", "docupilot", "tumor", "tumour", "vyora", "fitmate", "fitness", "gym", "career"], a: "Five favourites: e-Vilochan, a Smart ICU (Top 20, Meta AI Challenge) · Vyora, an AI career coach for resumes, cover letters and mock interviews · FitMate, an AI personal trainer with a voice robot coach that speaks English and Hindi · DocuPilot, an AI research assistant built on RAG · NeuroScan, a brain tumor MRI screener at 92% accuracy. Each one is a door on this page. Click it and the site opens 🚪" },
  { k: ["education", "college", "degree", "mait", "cgpa", "study", "university"], a: "B.Tech in AI & Data Science at Maharaja Agrasen Institute of Technology, Delhi (2022–2026), with a CGPA of 8.53/10." },
  { k: ["cert", "oracle", "oci", "proof"], a: "He's an OCI Certified Generative AI Professional (Oracle University, Aug 2025, valid till Aug 2027) and a Top 20 Finalist of the UNLEASH LLM Innovation Challenge 2026 (with Meta). You can open them in the Certificates section, and the IIT BHU and PATH ones under \"How I got here\"." },
  { k: ["hobby", "fun", "free", "like", "love"], a: "Reading papers so his agents don't have to, tinkering with LLMs at 3am, and drinking an unreasonable amount of chai." },
  { k: ["joke", "funny"], a: "Why did the neural net break up with the dataset? It said it needed more space… and fewer outliers. 🥁" },
  { k: ["ai", "llm", "gpt", "real", "bot", "are you"], a: "I'm a very small brain: keyword matching plus vibes, running right in your browser. Sahil builds the real LLM stuff. 😉" },
  { k: ["thank", "thanks", "cool", "nice", "awesome"], a: "anytime ✨ go say hi to Sahil, he'd love it." }
];
const FALLBACK = "hmm, my tiny brain didn't catch that 🤔 Try asking about skills, experience, projects, education, or contact.";
const CHIPS = ["resume","who is Sahil?", "skills", "experience", "projects", "how do I reach him?", "tell me a joke"];

function think(q) {
  const words = q.toLowerCase();
  let best = null, score = 0;
  for (const b of BRAIN) {
    const s = b.k.reduce((n, k) => n + (new RegExp(`\\b${k}`).test(words) ? 1 : 0), 0);
    if (s > score) { score = s; best = b; }
  }
  return best || { a: FALLBACK };
}
function say(text, who) {
  const m = document.createElement("div"); m.className = "msg " + who; m.textContent = text;
  $("#aiLog").appendChild(m); $("#aiLog").scrollTop = 1e9; return m;
}
function botReply(reply, withCv, withContact) {   // reply: a string, or a promise of one
  const t = document.createElement("div"); t.className = "msg bot typing"; t.innerHTML = "<span></span><span></span><span></span>";
  $("#aiLog").appendChild(t); $("#aiLog").scrollTop = 1e9;
  Promise.all([Promise.resolve(reply), new Promise(r => setTimeout(r, 500 + Math.random() * 500))]).then(([text]) => {
    t.className = "msg bot"; t.textContent = "";
    const out = document.createElement("span"); t.appendChild(out);
    let i = 0; const iv = setInterval(() => {      // stream it like a real LLM
      out.textContent = text.slice(0, ++i); $("#aiLog").scrollTop = 1e9;
      if (i >= text.length) {
        clearInterval(iv);
        if (withContact) {
          const links = [["Email", "mailto:sahilkrmishra108@gmail.com"], ["Call", "tel:+918708878446"], ["LinkedIn", "https://www.linkedin.com/in/sahil-kr-mishra108/"]];
          t.appendChild(document.createElement("br"));
          links.forEach(([label, href]) => {
            const a = document.createElement("a"); a.className = "cv-link"; a.href = href; a.textContent = label;
            if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
            t.appendChild(a); t.appendChild(document.createTextNode(" "));
          });
          $("#aiLog").scrollTop = 1e9;
        }
        if (withCv) {
          const a = document.createElement("a"); a.className = "cv-link"; a.href = RESUME; a.download = "";
          a.textContent = "Download resume"; t.appendChild(document.createElement("br")); t.appendChild(a);
          $("#aiLog").scrollTop = 1e9;
        }
      }
    }, calm ? 0 : 14);
  });
}
const chatHistory = [];
async function aiAnswer(q, fallback) {
  if (!AI_API) return fallback;
  chatHistory.push({ role: "user", content: q });
  try {
    const r = await fetch(AI_API + "/chat", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory.slice(-10) }), signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(r.status);
    const { reply } = await r.json();
    chatHistory.push({ role: "assistant", content: reply });
    return reply;
  } catch { chatHistory.pop(); return fallback; }
}
// The AI writes the answer; the keyword match still decides whether to add resume or contact buttons,
// and is the answer whenever the AI can't be reached.
function ask(q) { if (!q.trim()) return; say(q, "me"); const r = think(q); botReply(aiAnswer(q, r.a), r.cv, r.contact); }

$("#aiChips").innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join("");
$("#aiChips").onclick = e => { if (e.target.tagName === "BUTTON") ask(e.target.textContent); };
$("#aiForm").onsubmit = e => { e.preventDefault(); ask($("#aiInput").value); $("#aiInput").value = ""; };
let greeted = false;
function chat(open) {
  $("#aiPanel").classList.toggle("open", open);
  if (!open) return;
  if (!greeted) { greeted = true; botReply("hey 👋 Ask me anything about Sahil, or grab his resume from the bar above."); }
  setTimeout(() => $("#aiInput").focus({ preventScroll: true }), 300);
}
const chatting = () => $("#aiPanel").classList.contains("open");
$("#heroAsk").onclick = () => chat(!chatting());
$("#aiClose").onclick = () => chat(false);
addEventListener("keydown", e => { if (e.key === "Escape" && chatting()) chat(false); });
