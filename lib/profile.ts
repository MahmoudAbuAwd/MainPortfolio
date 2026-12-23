/*
 * Mahmoud's professional profile, taken from public/Resume.pdf.
 * Single source for the chatbot, its follow-up suggestions, /llms.txt and /context.txt.
 * When the résumé changes, update this file and everything else follows.
 */

export const PROFILE = {
  name: "Mahmoud Ibrahim AbuAwd",
  title: "AI & ML Engineer",
  location: "Amman, Jordan",
  phone: "+962 79 103 4222",
  email: "mahmoodabuawad08@gmail.com",
  links: {
    portfolio: "https://abuawd.com",
    linkedin: "https://www.linkedin.com/in/mahmoud-abuawd-247290225/",
    github: "https://github.com/MahmoudAbuAwd",
    resume: "https://abuawd.com/Resume.pdf",
  },
  summary:
    "AI Engineer who builds and ships production LLM systems: RAG applications, AI agents and multi-agent workflows, and bilingual (Arabic/English) chatbots, taking them from architecture to secure cloud deployment. Hands-on with LangChain, LangGraph, and Amazon Bedrock AgentCore. Strong foundation in machine learning and deep learning, from data preparation and model training to computer vision and NLP, using PyTorch, TensorFlow, and scikit-learn. AWS and Azure certified, with experience delivering AI for startups and enterprises.",

  experience: [
    {
      role: "Associate AI Developer",
      org: "Jordanian Ministry of Interior",
      period: "Aug 2026 – Present",
      points: [
        "Contributes to the architecture, AI integration, and technical documentation of internal systems for the Jordanian Ministry of Interior, working with government teams to design, develop, and maintain them.",
        "Defines technical requirements for outsourced software vendors, reviews their implementations, and resolves technical issues to keep delivery aligned with project objectives.",
        "Acts as the technical link between internal teams and external development partners to deliver secure, scalable enterprise solutions and continuous system improvements.",
      ],
    },
    {
      role: "AI Engineer (Freelance)",
      org: "Kawkab AI",
      period: "Aug 2026 – Present",
      points: ["Continues working with Kawkab AI as a freelance AI engineer, building LLM-powered products for business clients."],
    },
    {
      role: "AI Engineer (Full-time)",
      org: "Kawkab AI",
      period: "Sep 2025 – Aug 2026",
      points: [
        "Built LLM-powered products for business clients (AI agents, multi-agent systems, RAG applications, and chatbots) using LangChain and other LLM frameworks, and fine-tuned language models for domain-specific use cases.",
        "Owned solutions end to end: system architecture, full-stack development, deployment to VPS and cloud environments, and technical documentation.",
        "Researched and evaluated emerging AI technologies with the team to solve technical challenges and ship secure, production-ready platforms.",
      ],
    },
    {
      role: "AI Engineer Intern",
      org: "Future Advance Internet Solutions",
      period: "Oct 2024 – Feb 2025",
      points: [
        "Built and trained deep learning models (CNNs, RNNs) for classification and prediction tasks, iterating on architectures to improve accuracy across multiple real-world datasets.",
        "Designed and implemented end-to-end data preprocessing pipelines (missing values, feature scaling, encoding, feature engineering) to prepare raw datasets for production ML workflows.",
        "Delivered a predictive analytics prototype that automated key business decision workflows and reduced manual analysis time for stakeholders.",
      ],
    },
  ],

  // Also listed on the portfolio site, not on the résumé.
  earlierExperience: [
    { role: "Intern", org: "Coach You", period: "Jun 2025 – May 2026", note: "Startup building: idea validation, product development, market research and team leadership." },
    { role: "Intern", org: "Youth Innovation Club", period: "Jun 2024 – Aug 2024", note: "3D modeling and robotic design." },
  ],

  education: {
    school: "Al-Balqa' Applied University",
    degree: "Bachelor of AI and Robotics",
    period: "2021 – 2025",
    gpa: "3.34 (Very Good)",
    place: "Salt, Jordan",
  },

  skills: [
    { area: "Generative AI & LLMs", items: "AI Agents, Multi-Agent Systems, RAG, LangChain, LangGraph, Strands Agents, Prompt Engineering, Fine-tuning, Embeddings & Vector Search" },
    { area: "Machine & Deep Learning", items: "PyTorch, TensorFlow, scikit-learn, CNNs, RNNs, Transformers, GANs, Computer Vision (OpenCV), NLP (NLTK)" },
    { area: "Cloud & Deployment", items: "AWS (GenAI & Serverless), Microsoft Azure, Docker, FastAPI, Flask, Streamlit" },
    { area: "Programming & Data", items: "Python, SQL (MySQL, PostgreSQL), Git, pandas, NumPy, Feature Engineering, Power BI, Matplotlib, Seaborn" },
    { area: "Web", items: "React, Next.js, REST APIs" },
    { area: "Languages", items: "Arabic (Native), English (Professional)" },
  ],

  keyProjects: [
    {
      name: "MedGAN-SynTumorClassifier (Graduation Project)",
      url: "https://github.com/MahmoudAbuAwd/MedGANs",
      text: "Flask web app that augments scarce brain tumor MRI data with 12 GANs (Meningioma, Glioma, Pituitary) and classifies tumor vs non-tumor with a Vision Transformer, generating high-resolution, realistic synthetic scans and reaching 92% classification accuracy.",
    },
    {
      name: "Price-Pilot Agentic System",
      url: "https://github.com/MahmoudAbuAwd/price-pilot",
      text: "Multi-agent AI platform that helps small and mid-sized retailers sell, restock, and deliver through one conversational interface: six specialized agents (chat, inventory, orders, logistics, ARIMA demand forecasting, recommendations), containerized with Docker and deployed to Google Cloud Run through CI/CD pipelines.",
    },
    {
      name: "Bilingual RAG Support Agent on Amazon Bedrock AgentCore",
      url: "https://github.com/MahmoudAbuAwd/bedrock-agentcore-support-agent",
      text: "Serverless AI chatbot in English and Arabic that streams answers grounded in a knowledge base through a single chat interface, built with Amazon Bedrock AgentCore, Nova Lite, RAG and fail-closed Guardrails.",
    },
    {
      name: "Serverless GenAI on AWS: From Bedrock API to AgentCore Agent",
      url: "https://github.com/MahmoudAbuAwd/aws-bedrock-serverless-api",
      url2: "https://github.com/MahmoudAbuAwd/aws-bedrock-agentcore-rag",
      text: "Two-phase serverless AI project on AWS: first a CDK-defined Bedrock API (API Gateway, Lambda and Claude), then a containerized RAG agent on Bedrock AgentCore with a Knowledge Base, memory and Guardrails.",
    },
  ],

  otherProjects: [
    { name: "PhishGuard", url: "https://github.com/MahmoudAbuAwd/PhishGuard-ML-Based-Threat-Detection", text: "Phishing website detection comparing Logistic Regression, KNN and SVC on URL-derived features." },
    { name: "RecruitmentAI", url: "https://github.com/MahmoudAbuAwd/RecruitmentAI", text: "Recruitment system with AI-powered candidate matching, evaluation and interviewing." },
    { name: "DevInsight Agent", url: "https://github.com/MahmoudAbuAwd/DevInsightAgent", text: "Local AI agent that clones GitHub repositories, analyses code quality, tech stack and structure, and writes an improvement report with LLMs." },
    { name: "FluentWave", url: "https://github.com/MahmoudAbuAwd/FluentWave-Web-Based-Speech-Transcriber", text: "Speech-to-text web app (Flask) with Word2Vec semantic analysis." },
    { name: "Network Anomaly Detection", url: "https://github.com/MahmoudAbuAwd/Anomaly-Detection-in-Network-Traffic-Using-Isolation-Forest-and-Deep-Learning", text: "Hybrid Isolation Forest and Keras neural network for network traffic anomalies." },
    { name: "ML Toolkit", url: "https://github.com/MahmoudAbuAwd/MLToolkit", text: "Implementations of supervised and unsupervised ML algorithms." },
  ],

  certifications: [
    "AWS Certified Cloud Practitioner, Amazon Web Services (Sep 2026)",
    "Microsoft Certified: Azure Fundamentals, Microsoft (Jun 2026)",
    "AWS Certified AI Practitioner, Amazon Web Services (May 2025)",
    "Deep Learning & TensorFlow Developer Specializations (9 courses), DeepLearning.AI / Coursera (2024–2025)",
    "Generative AI, RAG & AI Agents (5 courses), IBM / Coursera (Jan 2026)",
    "Azure AI & ML, Power BI & Excel Analytics (4 courses), Microsoft / Coursera (Jul 2025)",
  ],

  volunteering: ["Google Developer Group (Oct 2024 – Present)", "IEEE (May 2024 – Dec 2024)"],
  research: [
    "MEDGAN: Advanced Medical Image Generation (2025)",
    "The Role of AI in Improving the Criminal Justice System to Reduce Arbitrary Detention (2024)",
  ],
  awards: ["Scientific Research Paper Award, University of Jordan (2023)"],
}

/** Plain-text profile used inside LLM prompts. */
export function profileAsText(): string {
  const p = PROFILE
  const lines: string[] = []
  lines.push(`NAME: ${p.name}, ${p.title}, ${p.location}`)
  lines.push(
    `CONTACT: Email ${p.email} | Phone ${p.phone} | LinkedIn ${p.links.linkedin} | GitHub ${p.links.github} | Portfolio ${p.links.portfolio} | Résumé PDF ${p.links.resume}`,
  )
  lines.push("", `SUMMARY: ${p.summary}`, "", "WORK EXPERIENCE:")
  p.experience.forEach((e, i) => {
    lines.push(`${i + 1}. ${e.role} at ${e.org} (${e.period})`)
    e.points.forEach((pt) => lines.push(`   - ${pt}`))
  })
  lines.push("", "EARLIER EXPERIENCE:")
  p.earlierExperience.forEach((e) => lines.push(`- ${e.role} at ${e.org} (${e.period}): ${e.note}`))
  const ed = p.education
  lines.push("", `EDUCATION: ${ed.degree}, ${ed.school} (${ed.period}), GPA ${ed.gpa}, ${ed.place}`, "", "SKILLS:")
  p.skills.forEach((s) => lines.push(`- ${s.area}: ${s.items}`))
  lines.push("", "KEY PROJECTS:")
  p.keyProjects.forEach((k, i) => lines.push(`${i + 1}. ${k.name}: ${k.text} (${k.url}${k.url2 ? `, ${k.url2}` : ""})`))
  lines.push("", "OTHER PROJECTS:")
  p.otherProjects.forEach((o) => lines.push(`- ${o.name}: ${o.text} (${o.url})`))
  lines.push("", "CERTIFICATIONS:")
  p.certifications.forEach((c) => lines.push(`- ${c}`))
  lines.push("", `VOLUNTEERING: ${p.volunteering.join("; ")}`)
  lines.push(`RESEARCH PAPERS: ${p.research.join("; ")}`)
  lines.push(`AWARDS: ${p.awards.join("; ")}`)
  return lines.join("\n")
}
