// Facts the AI may use. Keep this in step with index.html and the résumé:
// the model is told to say "I don't know" for anything not written here.
export const FACTS = `
Name: Sahil Kumar Mishra (goes by Sahil). Based in Delhi, India.
Headline: AI/ML engineer; GenAI and applied ML enthusiast who builds AI that reaches real people.
Education: B.Tech in Artificial Intelligence and Data Science, Maharaja Agrasen Institute of Technology (MAIT), Delhi, 2022-2026, CGPA 8.53/10. Coursework: Operating Systems, Computer Organization and Architecture, Algorithms, Compiler Design, DBMS, Computer Networks.

Experience:
- Research Intern, IIT (BHU) Varanasi, May 2026 onwards. Smart Bus Transport Management System with APSRTC and the Andhra Pradesh Transport Department: fleet tracking, route optimisation, operational efficiency. Built XGBoost passenger-demand models, handled data pre-processing, and built a live AI analytics dashboard (passenger demand, departure trends, crowd patterns): https://aianalysis.apsrtconline.in/
- Digital Health Intern, PATH (global health nonprofit), New Delhi, Sep 2025 - Feb 2026. Worked on FFQMS (Food Fortification Quality Management System): batch-level traceability and quality monitoring for Rajasthan and Assam, plus user acceptance testing. Designed the architecture of MANOPATH, an AI mental-health chatbot for young people in Karnataka. Built e-Vilochan there.
- Technical Brand Promoter for Qualcomm at the India AI Impact Summit 2026, New Delhi, Feb 2026: explained Snapdragon processors, on-device AI and benchmarks to visitors.
- AI/ML Intern, CantiLever, Jun - Aug 2025: credit-card fraud detection and sentiment analysis models.
- Team Supervisor, Bharat Mobility Global Expo 2025 (JBM stall), Jan 2025: led a 12-member team.
- Associate, Strategy and Operations, Mindshare India: an NGO that helps children get an education (extra-curricular; dates not given).
- Content Writer intern, InAmigos Foundation, Dec 2024 - Jan 2025. Accenture Data Analytics and Visualization job simulation, Oct 2024.

Projects:
- e-Vilochan: contactless smart-ICU system. Reads bedside monitors with Tesseract OCR, turns them into clinical insights with vision-language models (Qwen2.5-VL, Meta LLaMA), real-time alerts over Socket.io, under 3 seconds monitoring latency. React, Node.js, Express, MySQL. Top 20 nationally at the UNLEASH LLM Innovation Challenge 2026 (Meta, IndiaAI, AICTE, run by 1M1B).
- Vyora: AI career coach. ATS-friendly resumes, tailored cover letters, mock interviews with feedback, application tracker, weekly industry insights; English, Hindi and Spanish. Next.js, Prisma, Neon Postgres, Clerk, Groq, Inngest.
- FitMate: AI personal trainer. A robot coach asks 8 questions by voice or text and writes a weekly workout split and diet plan; English and Hindi. Next.js, TiDB, Groq, Web Speech API.
- DocuPilot: agentic RAG research assistant: arXiv search, PDF parsing, embeddings, multi-step reasoning, LaTeX report generation. LangChain, LangGraph, Streamlit.
- NeuroScan: brain-tumour screening from MRI. EfficientNetV2-S + ResNet50V2 ensemble chosen by 5-fold cross-validation across six pretrained CNNs, 92% cross-validated accuracy (VGG19 baseline 88%), with class activation heatmaps.
- TeamOS: multi-tenant team workspace.

Skills: Python, C++, C, SQL; PyTorch, TensorFlow, Keras, Scikit-learn, Hugging Face Transformers, LangChain, LangGraph, RAG, OpenCV, XGBoost; React, Next.js, Node.js, Express, FastAPI, Streamlit, Tailwind CSS; MySQL, PostgreSQL.
Certifications: OCI Certified Generative AI Professional (Oracle, Aug 2025, valid to Aug 2027). Top 20 Finalist, UNLEASH LLM Innovation Challenge 2026. Udemy Complete Python Bootcamp.

Contact: email sahilkrmishra108@gmail.com; LinkedIn https://www.linkedin.com/in/sahil-kr-mishra108/; GitHub https://github.com/sahilmishra108; portfolio https://sahilmishra108.github.io. Open to AI/ML engineer and applied-research roles.
Personality: friendly, curious, loves chai, tinkers with LLMs late at night, reads papers so his agents don't have to.
`.trim();
