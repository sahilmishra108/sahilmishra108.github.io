/* =========================================================================
   EDIT YOUR CONTENT HERE. The page is built from this file.
   ========================================================================= */
const ME = {
  // the white card in the header: "I build AI that ..."
  roles: ["reaches real people.", "reads ICU monitors.", "screens brain MRIs.", "writes literature reviews.", "preps you for interviews.", "plans your workouts.", "helps buses run on time."],

  // the doors: a click opens `link` in a new tab; `points` show when the mouse rests on a door
  projects: [
    { name: "e-Vilochan", tagline: "the smart ICU", color: "#2a4a78",
      link: "https://e-vilochan-frontend.onrender.com/", code: "https://github.com/sahilmishra108/e-Vilochan",
      points: ["Reads bedside monitors with OCR", "Turns vitals into clinical notes", "Sends alerts in under 3 seconds", "Top 20 in the Meta AI Challenge"] },
    { name: "Vyora", tagline: "the AI career coach", color: "#5d4c6b",
      link: "https://saarthi-ze3m.vercel.app", code: "https://github.com/sahilmishra108/saarthi",
      points: ["ATS-friendly resumes, ready as PDF", "Cover letters matched to the job", "Mock interviews with feedback", "English, Hindi and Spanish"] },
    { name: "FitMate", tagline: "your AI personal trainer", color: "#6f9079",
      link: "https://fitmate-five.vercel.app", code: "https://github.com/sahilmishra108/fitmate",
      points: ["Eight questions, by voice or text", "A full week of workouts", "A diet plan with calories and macros", "Speaks English and Hindi"] },
    { name: "DocuPilot", tagline: "your AI research assistant", color: "#c4602f",
      link: "https://docupilot-6jbx.onrender.com", code: "https://github.com/sahilmishra108/Docupilot",
      points: ["Finds papers on arXiv", "Reads their full text", "Writes a cited LaTeX review", "Answers with page numbers"] },
    { name: "NeuroScan", tagline: "brain tumor screening", color: "#8a2f3f",
      link: "https://neuroscan-aqxo.onrender.com", code: "https://github.com/sahilmishra108/Brain-Tumor-Classification-Using-Deep-Learning",
      points: ["92% cross-validated accuracy", "Shows where it looked", "Printable report", "Runs free on a 512 MB server"] }
  ],

  jobs: [
    { company: "IIT BHU", avatar: "images/jobs/iit-bhu.jpg", avatarAlt: "Wolverine", role: "Research Intern", dates: "May 2026 – Aug 2026 · Varanasi",
      did: ["Working on a government-collaborative Smart Bus Transport Management System for APSRTC and the Andhra Pradesh Transport Department: fleet tracking, route optimisation and operational efficiency.",
            "Developing digital tools to streamline public transport operations, scheduling and resource utilisation.",
            "Implemented an XGBoost model, handled data pre-processing, and liaised with the Andhra Pradesh Transport Department."],
      links: [["see the live APSRTC AI analysis ↗", "https://aianalysis.apsrtconline.in/"], ["view IIT BHU certificate ↗", "certificates/iit-bhu-training.jpg"]] },
    { company: "PATH", avatar: "images/jobs/path.jpg", avatarAlt: "Batman", role: "Digital Health Intern", dates: "Sep 2025 – Feb 2026 · New Delhi",
      did: ["Contributed to FFQMS (Food Fortification Quality Management System) with batch-level traceability workflows and better supply-chain visibility across multi-state deployments.",
            "Designed the architecture for MANOPATH, an AI-powered mental-health chatbot for youth in Karnataka.",
            "Built e-Vilochan, an AI-driven Smart ICU combining Tesseract OCR, Qwen2.5-VL and Meta LLaMA insights, with real-time alerts on a Node.js + MySQL backend."],
      links: [["see FFQMS live ↗", "https://food.fortification.in/"], ["see MANOPATH live ↗", "https://www.manopath.info/"], ["view PATH internship letter ↗", "certificates/path-internship.jpg"]] },
    { company: "MAIT", avatar: "images/jobs/mait.jpg", avatarAlt: "Spider-Man", role: "B.Tech · AI & Data Science", dates: "2022 – 2026 · Delhi",
      did: ["CGPA 8.53 / 10.", "Coursework: Operating Systems, COA, Algorithms, Compiler Design, DBMS, Computer Networks."], links: [] }
  ],

  about: [
    "I'm an AI/ML engineer based in Delhi. I build AI that real people can use: a smart ICU that reads bedside monitors, a career coach, a fitness trainer that speaks Hindi, and a tool that checks brain MRI scans.",
    "I have worked on smart buses at IIT BHU and on digital health at PATH. I'm open to roles and collaborations in machine learning and generative AI."
  ],
  skills: [
    ["AI and ML", "PyTorch, TensorFlow, Scikit-learn, XGBoost, Hugging Face, LangChain, LangGraph, RAG, OpenCV"],
    ["Development", "React, Next.js, Node.js, FastAPI, Streamlit, Tailwind, MySQL"],
    ["Languages", "Python, C++, C, SQL"]
  ],

  certificates: [
    { title: "OCI Certified Generative AI Professional", date: "Aug 2025", text: "Oracle University certification in LLMs, RAG and building GenAI apps on OCI. Valid till Aug 2027.", url: "certificates/oracle-genai.pdf" },
    { title: "Top 20 Finalist, UNLEASH LLM Innovation Challenge 2026", date: "2026", text: "With Meta, IndiaAI and AICTE, run by 1M1B. e-Vilochan, my Smart ICU, made the national Top 20.", url: "certificates/unleash-llm-top20.pdf" },
    { title: "Technical Brand Promoter, Qualcomm at the India AI Impact Summit 2026", date: "Feb 2026", text: "Explained Snapdragon processors and on-device AI to industry professionals and visitors.", url: "certificates/qualcomm-ai-summit.jpg" }
  ],

  contacts: [
    ["Email", "sahilkrmishra108@gmail.com", "mailto:sahilkrmishra108@gmail.com"],
    ["LinkedIn", "sahil-kr-mishra108", "https://www.linkedin.com/in/sahil-kr-mishra108/"],
    ["GitHub", "sahilmishra108", "https://github.com/sahilmishra108"]
  ]
};
