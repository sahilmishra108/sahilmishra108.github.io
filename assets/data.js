/* =========================================================================
   EDIT YOUR CONTENT HERE. The page is built from this file.
   ========================================================================= */
const ME = {
  // the white card in the header: "I build AI that ..."
  roles: ["reaches real people.", "reads ICU monitors.", "screens brain MRIs.", "writes literature reviews.", "preps you for interviews.", "plans your workouts.", "helps buses run on time."],

  // the doors: a click opens `link` in a new tab
  projects: [
    { name: "e-Vilochan", tagline: "the smart ICU", color: "#2a4a78",
      link: "https://e-vilochan-frontend.onrender.com/", code: "https://github.com/sahilmishra108/e-Vilochan" },
    { name: "Vyora", tagline: "the AI career coach", color: "#5d4c6b",
      link: "https://saarthi-ze3m.vercel.app", code: "https://github.com/sahilmishra108/saarthi" },
    { name: "FitMate", tagline: "your AI personal trainer", color: "#6f9079",
      link: "https://fitmate-five.vercel.app", code: "https://github.com/sahilmishra108/fitmate" },
    { name: "DocuPilot", tagline: "your AI research assistant", color: "#c4602f",
      link: "https://docupilot-6jbx.onrender.com", code: "https://github.com/sahilmishra108/Docupilot" },
    { name: "NeuroScan", tagline: "brain tumor screening", color: "#8a2f3f",
      link: "https://neuroscan-aqxo.onrender.com", code: "https://github.com/sahilmishra108/Brain-Tumor-Classification-Using-Deep-Learning" }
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

  // framed on the wall; `img` is the picture in the frame
  certificates: [
    { title: "OCI Certified Generative AI Professional", text: "Oracle University, August 2025. Valid till August 2027.", img: "images/certs/oracle.webp", url: "certificates/oracle-genai.pdf" },
    { title: "Top 20 Finalist, UNLEASH LLM Innovation Challenge", text: "With Meta, IndiaAI and AICTE, 2026. For e-Vilochan, my Smart ICU.", img: "images/certs/unleash.webp", url: "certificates/unleash-llm-top20.pdf" }
  ],

  // extra-curricular: the passes on the hooks
  extras: [
    { role: "Associate, Strategy and Operations", org: "Mindshare India", at: "NGO for children's education", date: "", color: "#6b4a7d", text: "Strategy and operations for an NGO that helps children get an education." },
    { role: "Technical Brand Promoter", org: "Qualcomm", at: "India AI Impact Summit 2026", date: "Feb 2026", color: "#2f5489", text: "Explained Snapdragon processors and on-device AI to industry professionals and visitors." },
    { role: "Team Supervisor", org: "JBM stall", at: "Bharat Mobility Global Expo 2025", date: "Jan 2025", color: "#b9562a", text: "Led a team of 12: schedules, product demos, inventory and a lot of very curious visitors." },
    { role: "Content Writer", org: "InAmigos Foundation", at: "Internship", date: "Dec 2024 – Jan 2025", color: "#4a6d55", text: "Wrote content for the foundation as an intern." }
  ],

  // the record player: title, artist, YouTube id (the part after "watch?v=")
  songs: [
    ["Gravity", "John Mayer", "_iGOWk-r614"],
    ["Slow Dancing in a Burning Room", "John Mayer", "aEi646akxko"],
    ["Human Nature", "Michael Jackson", "YNzuiRuQNYY"],
    ["Beat It", "Michael Jackson", "oRdxUFDoQe0"],
    ["Deewana Hua Badal", "Mohammed Rafi, Asha Bhosle", "idC4iAUGc6g"],
    ["Khoya Khoya Chand", "Mohammed Rafi", "jgINHfzMQuQ"]
  ],

  contacts: [
    ["Email", "sahilkrmishra108@gmail.com", "mailto:sahilkrmishra108@gmail.com"],
    ["LinkedIn", "sahil-kr-mishra108", "https://www.linkedin.com/in/sahil-kr-mishra108/"],
    ["GitHub", "sahilmishra108", "https://github.com/sahilmishra108"],
    ["Résumé", "Open the PDF", "Sahil_Mishra_Resume.pdf"]
  ]
};
