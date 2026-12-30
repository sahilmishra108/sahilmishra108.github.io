/* What each project page says. Edit the text here; names, taglines and links stay in data.js. */
const INFO = {
  "e-Vilochan": {
    what: "A smart ICU that watches bedside monitors without touching them. A camera reads the screen, AI turns the numbers into clinical insight, and doctors get an alert the moment something looks wrong.",
    points: ["Reads vital signs from a live camera every 30 seconds, or from an uploaded video", "Sends real-time alerts for abnormal readings", "Patient records, bed assignments, trend charts and CSV export", "Top 20 at the UNLEASH LLM Innovation Challenge 2026"],
    tools: ["React", "TypeScript", "Node.js", "MySQL", "Socket.io", "Qwen2.5-VL", "Tesseract"]
  },
  "Vyora": {
    what: "A career coach for the whole job hunt: write the resume, tailor the cover letter, practise the interview and keep track of every application in one place.",
    points: ["ATS-friendly resumes with AI suggestions and PDF export", "Mock interviews with feedback and a performance trend", "Salary, demand and skill insights, refreshed every week", "Works in English, Hindi and Spanish"],
    tools: ["Next.js", "React", "Prisma", "Neon Postgres", "Clerk", "Groq", "Inngest"]
  },
  "FitMate": {
    what: "A personal trainer you can talk to. Coach Titan, an animated robot, asks eight questions by voice or text, then writes your weekly workout and diet plan.",
    points: ["Answer by speaking, typing or tapping", "Plans around your injuries, equipment and schedule", "Sets, reps, rest, calories and macros in clear tables", "The whole site and the coach's voice work in English and Hindi"],
    tools: ["Next.js", "TypeScript", "Tailwind", "Clerk", "MySQL", "Groq", "Web Speech API"]
  },
  "DocuPilot": {
    what: "Ask a research question and get back a cited literature review. It searches arXiv, reads the full papers, and writes a structured report you can download.",
    points: ["Plans its own searches, then reads every PDF in full", "Reports in PDF and LaTeX, with clickable citations", "Ask the papers questions and get page-level sources", "Shows each step live while it works"],
    tools: ["Python", "LangGraph", "FastAPI", "RAG", "Groq", "arXiv", "LaTeX"]
  },
  "NeuroScan": {
    what: "Upload a brain MRI and see what the model thinks, how sure it is, and a heatmap of the area that drove the decision. It is a student project, not a medical device.",
    points: ["92% accuracy in 5-fold cross-validation over 253 scans", "Two networks vote: EfficientNetV2-S and ResNet50V2", "Viewer with zoom, contrast and heatmap overlay", "Printable one-page report"],
    tools: ["Python", "TensorFlow", "Scikit-learn", "ONNX", "OpenCV"]
  }
};
