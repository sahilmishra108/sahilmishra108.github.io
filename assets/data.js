/* =========================================================================
   EDIT YOUR CONTENT HERE. The design reads everything from this file.
   ========================================================================= */
const ME = {
  name: "Sahil Mishra",
  short: "sahil",               // nickname used in a few playful spots
  initials: "SM",
  intro: {                      // the tone slider switches between these
    chill: [
      "yo, I'm <b>Sahil</b> <span class=\"wave\">👋</span>",
      "I mostly hang out with neural nets. They don't talk back. Usually.",
      "Grab a chai, scroll around, stay as long as you like."
    ],
    casual: [
      "hey, this is <b>Sahil</b> <span class=\"wave\">👋</span><br>Want to build something or talk AI, tech, or why the model works at 3am but not at 3pm? I'm your guy.",
      "People much, <i>much</i> smarter than me taught sand to do linear algebra. Now I get to sit around, ask it nice questions, and watch it (sometimes) give nice answers.",
      "Honestly? Best hobby ever."
    ],
    ats: [
      "<b>Sahil Mishra</b>: GenAI &amp; Applied ML enthusiast.",
      "B.Tech in AI &amp; Data Science, Maharaja Agrasen Institute of Technology, Delhi.",
      "Open to roles and collaborations in machine learning and generative AI."
    ]
  },
  penNote: "years of handwriting practice and all I do is prompt now, smh",
  contacts: [   // icon, label, link
    ["✉", "sahilkrmishra108@gmail.com", "mailto:sahilkrmishra108@gmail.com"],
    ["in", "sahil-kr-mishra108", "https://www.linkedin.com/in/sahil-kr-mishra108/"],
    ["gh", "sahilmishra108", "https://github.com/sahilmishra108"]
  ],
  quote: ["attention is all you need", "— Vaswani et al., and also my inbox"],
  photos: [  // put an image URL in `img` or leave null for a coloured placeholder
    // `art` picks an animated scene from PHOTO_ART below; `img` (a photo) wins if both are set
    { img: null, art: "icu", go: "e-Vilochan", emoji: "🏥", color: "#4f9d8f", cap: "teaching ICUs to text doctors" },
    { img: null, art: "bus", go: "#work", emoji: "🚌", color: "#d08a3c", cap: "making buses less late, one model at a time" },
    { img: null, art: "career", go: "Vyora", emoji: "🚀", color: "#6d4fc2", cap: "my resume got an AI strategist before I did" },
    { img: null, art: "gym", go: "FitMate", emoji: "🏋️", color: "#0e7490", cap: "a robot coach that counts my reps (and my excuses)" },
    { img: null, art: "papers", go: "DocuPilot", emoji: "📚", color: "#8e7dbe", cap: "reading papers so my agent doesn't have to" },
    { img: null, art: "brain", go: "NeuroScan", emoji: "🧠", color: "#5b7fbf", cap: "92% accurate, and it tells you when it isn't sure" }
  ],
  notesTitle: "Quick facts, scribbled on sticky notes. All verifiable, none hallucinated.",
  testimonials: [   // shown as sticky notes
    { name: "🏆 Meta AI Challenge", title: "Top 20 Finalist", text: "e-Vilochan, my Smart ICU, made the national Top 20 with Meta.", cert: "certificates/unleash-llm-top20.pdf" },
    { name: "☁️ Oracle certified", title: "OCI Generative AI Professional", text: "Oracle University. Issued Aug 2025, valid till Aug 2027.", cert: "certificates/oracle-genai.pdf" },
    { name: "🎓 MAIT Delhi", title: "B.Tech, AI & Data Science · 2022–2026", text: "CGPA 8.53 / 10. Fond of OS, DBMS and Networks." },
    { name: "🤖 AI / ML", title: "the fun part", text: "PyTorch, TensorFlow, Hugging Face, LangChain, RAG, OpenCV." },
    { name: "🛠 Dev", title: "the part that ships it", text: "React, Node.js, FastAPI, Tailwind, MySQL." },
    { name: "💬 Languages", title: "human & machine", text: "Python, C++, C, SQL. Fluent in prompt, conversational in regex." }
  ],
  jobs: [
    { company: "IIT BHU", avatar: "images/jobs/iit-bhu.jpg", avatarAlt: "Wolverine", role: "Research Intern", dates: "May 2026 – Aug 2026 · Varanasi", bg: "#1b1b1d", c1: "#e63946", c2: "#f1faee",

      did: ["Working on a government-collaborative Smart Bus Transport Management System for APSRTC and the Andhra Pradesh Transport Department: fleet tracking, route optimisation and operational efficiency.",
            "Developing digital tools to streamline public transport operations, scheduling and resource utilisation.",
            "Implemented an XGBoost model, handled data pre-processing, and liaised with the Andhra Pradesh Transport Department."], cert: "certificates/iit-bhu-training.jpg", certLabel: "view IIT BHU certificate ↗",
      links: [{ url: "https://aianalysis.apsrtconline.in/", label: "see the live APSRTC AI analysis ↗", short: "APSRTC AI analysis — live ↗" }] },
    { company: "PATH", avatar: "images/jobs/path.jpg", avatarAlt: "Batman", role: "Digital Health Intern", dates: "Sep 2025 – Feb 2026 · New Delhi", bg: "#0f3d5e", c1: "#2a9d8f", c2: "#e9c46a",

      did: ["Contributed to FFQMS (Food Fortification Quality Management System) with batch-level traceability workflows and better supply-chain visibility across multi-state deployments.",
            "Designed the architecture for MANOPATH, an AI-powered mental-health chatbot for youth in Karnataka.",
            "Built e-Vilochan, an AI-driven Smart ICU combining Tesseract OCR, Qwen2.5-VL and Meta LLaMA insights, with real-time alerts on a Node.js + MySQL backend."], cert: "certificates/path-internship.jpg", certLabel: "view PATH internship letter ↗",
      links: [{ url: "https://food.fortification.in/", label: "see FFQMS live ↗", short: "FFQMS — live ↗" },
              { url: "https://www.manopath.info/", label: "see MANOPATH live ↗", short: "MANOPATH — live ↗" }] },
    { company: "MAIT", avatar: "images/jobs/mait.jpg", avatarAlt: "Spider-Man", role: "B.Tech · AI & Data Science", dates: "2022 – 2026 · Delhi", bg: "#3a1d4f", c1: "#f4a261", c2: "#264653",

      did: ["CGPA 8.53 / 10.", "Coursework: Operating Systems, COA, Algorithms, Compiler Design, DBMS, Computer Networks."] }
  ],
  postsATitle: "Credentials, simply explained",
  postsA: [
    { title: "OCI Certified Generative AI Professional", date: "Aug '25", blurb: "Oracle University certification in LLMs, RAG and building GenAI apps on OCI.", aside: "valid till Aug 2027. renewing before my LLM forgets.", url: "certificates/oracle-genai.pdf", read: "view≫" },
    { title: "Top 20 Finalist, UNLEASH LLM Innovation Challenge 2026", date: "2026", blurb: "With Meta, IndiaAI & AICTE, run by 1M1B. e-Vilochan, my Smart ICU, made the national Top 20.", aside: "open-source LLMs for real-world impact", url: "certificates/unleash-llm-top20.pdf", read: "view≫" },
    { title: "Research Training, IIT BHU Varanasi", date: "May – Jun '26", blurb: "Training at the Indian Institute of Technology (BHU), Varanasi. Conduct: satisfactory (their words, I'll take it).", aside: "Smart Bus Transport for APSRTC", url: "certificates/iit-bhu-training.jpg", read: "view≫",
      links: [{ url: "https://aianalysis.apsrtconline.in/", label: "see the live APSRTC AI analysis ↗" }] },
    { title: "Digital Health Internship, PATH", date: "Sep '25 – Feb '26", blurb: "Internship letter from PATH India for my five months in digital health.", aside: "FFQMS · MANOPATH · e-Vilochan", url: "certificates/path-internship.jpg", read: "view≫",
      links: [{ url: "https://food.fortification.in/", label: "see FFQMS live ↗" }, { url: "https://www.manopath.info/", label: "see MANOPATH live ↗" }] },
    { title: "Technical Brand Promoter, Qualcomm · India AI Impact Summit 2026", date: "Feb '26", blurb: "Represented Qualcomm at the summit, explaining Snapdragon processors and on-device AI to industry professionals and visitors.", aside: "Snapdragon · on-device AI", url: "certificates/qualcomm-ai-summit.jpg", read: "view≫" },
    { title: "Team Supervisor, Bharat Mobility Global Expo 2025", date: "Jan '25", blurb: "Led a 12-member team at the JBM stall: schedules, product demos, inventory and a lot of very curious visitors.", aside: "JBM stall · team of 12", url: "#", read: "✓" },
    { title: "B.Tech in AI & Data Science, MAIT Delhi", date: "2022 – 2026", blurb: "CGPA 8.53/10. Four years of gradient descent, mostly downhill (in the good way).", aside: "Maharaja Agrasen Institute of Technology", url: "#", read: "✓" }
  ],
  postsBTitle: "",              // leave empty to hide the second list
  postsB: [],
  bookTitle: "The Side Project Graveyard",
  projects: [
    { name: "e-Vilochan", tagline: "the smart ICU", years: "Top 20 · Meta AI Challenge",
      tags: ["React (Vite)", "Node.js", "Express", "MySQL", "Socket.io", "Tesseract OCR", "Qwen2.5-VL", "Meta LLaMA"], color: "linear-gradient(135deg,#0f766e,#14b8a6)",
      story: ["Rural ICUs often don't have a specialist on hand. e-Vilochan bridges that urban–rural gap with AI-powered remote ICU monitoring and real-time specialist connectivity.",
              "It reads bedside monitors with Tesseract OCR, turns them into clinical insights with vision-language models (Qwen2.5-VL, LLaMA), and pushes anomaly alerts over Socket.io. Monitoring latency stays under 3 seconds."],
      img: "images/projects/e-vilochan.jpg", imgAlt: "e-Vilochan patient dashboard: patient and bed details, timeline filters, and session analytics for heart rate, pulse, SpO2 and EtCO2",
      shotCap: "vitals in, alerts out, under 3 seconds", link: "https://e-vilochan-frontend.onrender.com/",
      code: "https://github.com/sahilmishra108/e-Vilochan" },
    { name: "Vyora", tagline: "the AI career coach", years: "GenAI · Full-stack",
      tags: ["Next.js 15", "React 19", "Tailwind + shadcn/ui", "Clerk", "Prisma", "Neon Postgres", "Groq / Mistral", "Inngest"], color: "linear-gradient(135deg,#6d28d9,#14b8a6)",
      story: ["Job hunting means juggling a resume, cover letters, interview prep and a spreadsheet of applications. Vyora puts all of it in one place, with an AI strategist in your corner.",
              "It builds ATS-friendly resumes with AI suggestions and PDF export, tailors cover letters to a job description, runs mock interviews with feedback and a performance trend, and tracks every application. Industry salary and skill insights refresh weekly through background jobs, and the UI speaks English, Hindi and Spanish."],
      img: "images/projects/vyora.jpg", imgAlt: "Vyora home page: \"Your next career move, planned by AI\" beside a dashboard with resume ATS score, interview readiness and top skills",
      shotCap: "resume, cover letter, interview: sorted", link: "https://saarthi-ze3m.vercel.app",
      code: "https://github.com/sahilmishra108/saarthi" },
    { name: "FitMate", tagline: "your AI personal trainer", years: "GenAI · Voice · हिंदी",
      tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Clerk", "TiDB (MySQL)", "Groq", "Web Speech API"], color: "linear-gradient(135deg,#0e7490,#ff6b2c)",
      story: ["Most workout apps hand you a template. In FitMate, Coach Titan, an animated robot coach, asks eight quick questions by voice or text, then writes a weekly workout split, a diet plan with calories and macros, and recovery tips around your goal, equipment and injuries.",
              "Speech recognition and text-to-speech run in the browser, plans come from an LLM on Groq and are saved per user in TiDB, and the whole app switches between English and Hindi, down to the coach's voice and the plan itself."],
      img: "images/projects/fitmate.jpg", imgAlt: "FitMate home page: \"Train harder. Recover faster. Get stronger.\" beside the FitMate muscle robot with heart-rate and rep counters",
      shotCap: "8 questions in, a full week of training out", link: "https://fitmate-five.vercel.app",
      code: "https://github.com/sahilmishra108/fitmate" },
    { name: "DocuPilot", tagline: "your AI research assistant", years: "GenAI · RAG",
      tags: ["Python", "LangChain", "LangGraph", "FastAPI", "Groq", "FastEmbed", "Hybrid RAG", "LaTeX"], color: "linear-gradient(135deg,#1e3c72,#2a5298)",
      story: ["Literature reviews are mostly tab-hoarding. DocuPilot turns one research question into a cited literature review: it finds papers on arXiv, reads their full text and writes them up.",
              "A LangGraph pipeline plans searches, parses PDFs, summarises each paper and typesets a LaTeX report. Hybrid RAG (BM25 + embeddings, fused by reciprocal rank) answers follow-up questions with page-level citations, served from a FastAPI app with per-visitor limits."],
      img: "images/projects/docupilot.jpg", imgAlt: "DocuPilot home screen: enter a research question and choose how many papers to review",
      shotCap: "40 open tabs → 1 LaTeX report", link: "https://docupilot-6jbx.onrender.com",
      code: "https://github.com/sahilmishra108/Docupilot" },
    { name: "NeuroScan", tagline: "brain tumor screening from MRI", years: "Deep Learning · 92% CV acc",
      tags: ["Python", "TensorFlow", "EfficientNetV2", "ResNet50V2", "ONNX Runtime", "Scikit-learn", "OpenCV", "Flask"], color: "linear-gradient(135deg,#614385,#516395)",
      story: ["Upload a brain MRI and NeuroScan says whether it sees a tumor, how sure it is, and where it looked, in a clinical-style viewer with case intake, a findings panel and a printable report.",
              "An EfficientNetV2-S + ResNet50V2 ensemble, picked by cross-validating six pretrained networks, reaches 92% accuracy (VGG19 managed 88%). Heatmaps are exact class activation maps, and 8-bit ONNX models cut memory 4× so it runs free on a 512 MB server."],
      img: "images/projects/neuroscan.jpg", imgAlt: "NeuroScan analysing an example MRI: heatmap over the tumor, 95.8% tumor probability and the findings panel",
      shotCap: "here's the tumor, and here's how sure I am", link: "https://neuroscan-aqxo.onrender.com",
      code: "https://github.com/sahilmishra108/Brain-Tumor-Classification-Using-Deep-Learning" }
  ],
  libraryName: "MAIT Public Library",
  libraryNote: "still haven't returned any of these. the exams took them.",
  books: [   // [title, author/code, year] — here it's coursework
    ["Operating Systems", "CS core", "nope"],
    ["Computer Organization & Architecture", "CS core", "nope"],
    ["Algorithms", "CS core", "nope"],
    ["Database Management Systems", "CS core", "nope"],
    ["Compiler Design", "CS core", "nope"],
    ["Computer Networks", "CS core", "nope"]
  ],
  // [title, artist, YouTube video id, newspaper clipping text]
  // the id is the part after "watch?v=" in a YouTube link
  songs: [
    ["Gravity", "John Mayer", "_iGOWk-r614",
      { paper: "The Evening Strum", page: 7, head: "Local man still not over that guitar solo",
        blurb: "Years later, the bends still hit just as hard. Sources confirm it remains the official soundtrack of debugging past 2am.",
        note: "best played loud, alone, at night." }],
    ["Slow Dancing in a Burning Room", "John Mayer", "aEi646akxko",
      { paper: "The Evening Strum", page: 8, head: "Romance, but make it a fire hazard",
        blurb: "Fire marshals advise against it. Guitarists advise learning the intro immediately. The live version is, frankly, unfair.",
        note: "the live one > everything." }],
    ["Human Nature", "Michael Jackson", "YNzuiRuQNYY",
      { paper: "The Moonwalk Gazette", page: 1, head: "City sighs as night breeze gets a soundtrack",
        blurb: "Residents report staring out of windows for no reason. Experts trace it to one synth line and a question nobody can answer: why?",
        note: "late-night city lights song." }],
    ["Beat It", "Michael Jackson", "oRdxUFDoQe0",
      { paper: "The Moonwalk Gazette", page: 2, head: "Rival gangs settle dispute with choreography",
        blurb: "Police confirm no arrests, only a guitar solo so loud it ended the argument. Red jacket sales up sharply across the district.",
        note: "that solo. that's it. that's the note." }],
    ["Deewana Hua Badal", "Mohammed Rafi & Asha Bhosle", "idC4iAUGc6g",
      { paper: "Bombay Melody Mail", page: 3, head: "Clouds lose their minds over Kashmir, again",
        blurb: "Weather officials report unusually romantic skies. Locals blame Rafi sahab and Asha ji. Nobody is complaining.",
        note: "monsoon mood, any season." }],
    ["Khoya Khoya Chand", "Mohammed Rafi", "jgINHfzMQuQ",
      { paper: "Bombay Melody Mail", page: 4, head: "Moon reported missing; open sky unbothered",
        blurb: "Search parties found it humming along to Rafi, refusing to come home. Stargazers say this is completely understandable.",
        note: "for late-night walks." }]
  ]
};

/* ---- extras used by the new design ---- */
ME.roles = ["reaches real people.", "reads ICU monitors.", "screens brain MRIs.", "writes literature reviews.", "preps you for interviews.", "plans your workouts.", "helps buses run on time."];
ME.stack = ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face", "LangChain", "LangGraph", "RAG", "OpenCV", "XGBoost", "C++", "SQL", "React", "Next.js", "Node.js", "FastAPI", "Streamlit", "MySQL"];
ME.chips = { fun: ["☕ chai powered", "🌙 3am debugger", "⌨️ prompt > handwriting"], ats: ["🏆 Top 20 · UNLEASH LLM", "☁️ OCI GenAI certified", "🔬 ex-PATH · IIT BHU"] };
ME.stats = [
  { value: 92, suffix: "%", label: "cross-validated accuracy, NeuroScan" },
  { value: 20, prefix: "Top ", label: "UNLEASH LLM Challenge finalist" }
];
ME.moods = [[0, "probably asleep (or debugging)"], [6, "first chai of the day"], [10, "shipping hours"], [13, "lunch o'clock"], [15, "back to the keyboard"], [19, "tinkering with LLMs"], [23, "just one last run"]];
ME.github = { user: "sahilmishra108", hide: ["sahilmishra108", "sahilmishra108.github.io"] };

/* what each door says when you stop in front of it, its colour, and the little scene in its room */
ME.doors = {
  "e-Vilochan": { color: "#7a2531", art: "icu", points: ["Reads bedside monitors with OCR", "Turns vitals into clinical notes", "Sends alerts in under 3 seconds", "Top 20 in the Meta AI Challenge"] },
  "Vyora": { color: "#1d6064", art: "career", points: ["ATS-friendly resumes, ready as PDF", "Cover letters matched to the job", "Mock interviews with feedback", "English, Hindi and Spanish"] },
  "FitMate": { color: "#b0742a", art: "gym", points: ["Eight questions, by voice or text", "A full week of workouts", "A diet plan with calories and macros", "Speaks English and Hindi"] },
  "DocuPilot": { color: "#2b4579", art: "papers", points: ["Finds papers on arXiv", "Reads their full text", "Writes a cited LaTeX review", "Answers with page numbers"] },
  "NeuroScan": { color: "#3f6148", art: "brain", points: ["92% cross-validated accuracy", "Shows where it looked", "Printable report", "Runs free on a 512 MB server"] }
};
