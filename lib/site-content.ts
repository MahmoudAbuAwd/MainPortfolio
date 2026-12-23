import { Github, Linkedin, Mail, Twitter, type LucideIcon } from "lucide-react"

import { PROFILE } from "@/lib/profile"

/*
 * Everything personal on the site lives here: identity, links, skills,
 * projects, roles and certificates. Layout and UI are adapted from
 * st4nz/portfolio (MIT, © 2025 Anil Paneru); the content is Mahmoud's.
 */

export const SITE_URL = "https://abuawd.com"

export const CONTENT = {
  name: "Mahmoud AbuAwd",
  initials: "MA",
  role: "AI / ML Engineer",
  location: "Amman, Jordan",
  coords: "31.95° N, 35.93° E",
  email: "mahmoodabuawad08@gmail.com",
  github: "MahmoudAbuAwd",
  linkedinSlug: "mahmoud-abuawd-247290225",
  headline: "Associate AI Developer at the Jordanian Ministry of Interior · Freelance AI Engineer at Kawkab AI",
  social: [
    { name: "GitHub", icon: Github as LucideIcon, link: "https://github.com/MahmoudAbuAwd" },
    { name: "LinkedIn", icon: Linkedin as LucideIcon, link: "https://www.linkedin.com/in/mahmoud-abuawd-247290225/" },
    { name: "Twitter", icon: Twitter as LucideIcon, link: "https://twitter.com/s9mod" },
    { name: "Email", icon: Mail as LucideIcon, link: "mailto:mahmoodabuawad08@gmail.com" },
  ],
}

/** Words that rotate under the name in the hero. */
export const ROLES = ["AI Engineer", "Machine Learning", "Cloud & MLOps"]

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Resume" },
  { to: "/blog", label: "Blog" },
  { to: "/setup", label: "Setup" },
  { to: "/contact", label: "Contact" },
]

/** Core stack shown on the home page (each has an icon in /public/images/tech-stack). */
export const CORE_STACK = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "Scikit-learn",
  "LangChain",
  "FastAPI",
  "Flask",
  "Docker",
  "AWS",
  "Git",
  "Next.js",
]

/** Skills by area, used by the command palette and the setup page. */
export const SKILL_GROUPS: { area: string; items: string[] }[] = [
  { area: "Machine learning", items: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Deep learning", "Computer vision"] },
  { area: "Language models", items: ["Transformers", "RAG", "LLMs", "LangChain", "Prompt engineering", "Agentic AI"] },
  { area: "Infrastructure", items: ["AWS", "Docker", "MLOps", "Git", "FastAPI", "Flask"] },
  { area: "Data", items: ["Pandas", "NumPy", "Power BI", "Jupyter", "Data analysis"] },
  { area: "Web", items: ["React", "Next.js", "REST APIs", "SEO"] },
]

export type Project = {
  id: number
  title: string
  description: string
  tags: string[]
  github: string
  demo?: string
  role?: string
  body: string
}

export const slugify = (value: string) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

export const projectSlug = (p: Project) => `${p.id}-${slugify(p.title)}`

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "MedGANs",
    description: "GAN architectures for generating synthetic medical images, focusing on brain tumor MRI scans.",
    tags: ["PyTorch", "Generative AI", "Medical Imaging"],
    github: "https://github.com/MahmoudAbuAwd/MedGANs",
    body: `MedGAN is a framework for generating high-quality **synthetic medical images** with Generative Adversarial Networks, focused on **brain tumor MRI scans**.

### What's inside
- **Four GAN implementations:** DCGAN, ProGAN, StyleGAN2 and WGAN with gradient penalty
- **Pre-trained models** for three tumor types: glioma, meningioma and pituitary
- A **ViT-based tumor detection model** (92% accuracy, as reported in the repository)
- A **web application** to generate synthetic brain MRI scans and detect tumor types from uploaded images

### Comparing architectures
The repository compares the four GANs on image quality, training stability, generation diversity and training speed: StyleGAN2 gives the best image quality and diversity, ProGAN the most stable training, and DCGAN the fastest training.`,
  },
  {
    id: 2,
    title: "PhishGuard",
    description: "ML-based phishing detection comparing Logistic Regression, KNN, and SVC classifiers.",
    tags: ["Scikit-learn", "ML", "Cybersecurity"],
    github: "https://github.com/MahmoudAbuAwd/PhishGuard-ML-Based-Threat-Detection",
    body: `PhishGuard detects **phishing websites** with classical machine learning models trained on **URL-derived features**.

### How it works
- Loads and preprocesses a phishing dataset, then selects features
- Trains several classifiers, including **Logistic Regression, KNN and SVC**, and keeps the best one by **F1 score**
- Saves the best model and ships separate scripts to train and evaluate it

The project replaces a notebook workflow with **reproducible Python scripts** and a simple pipeline.`,
  },
  {
    id: 3,
    title: "FluentWave",
    description: "Web-based speech-to-text system enhanced with Word2Vec semantic vectors.",
    tags: ["Flask", "NLP", "Web App"],
    github: "https://github.com/MahmoudAbuAwd/FluentWave-Web-Based-Speech-Transcriber",
    body: `FluentWave is a **speech-to-text** system that turns spoken audio into text and then analyses the transcript semantically with **Word2Vec**.

### Features
- Speech recognition with the Python **speech_recognition** library (Google Speech Recognition)
- **Semantic analysis** of the transcript with a pre-trained Word2Vec model loaded through **Gensim**
- A **Flask** web interface for uploading audio files and viewing the results`,
  },
  {
    id: 4,
    title: "Price Pilot",
    description: "AI-powered multi-agent system for e-commerce pricing and operations.",
    tags: ["AI Agents", "LLMs", "E-commerce"],
    github: "https://github.com/MahmoudAbuAwd/price-pilot",
    body: `Price Pilot is an intelligent **multi-agent system** for e-commerce operations: AI-powered chat, inventory, orders, logistics, demand forecasting and product recommendations.

### The agents
- **ChatAgent:** natural-language interface that delegates tasks
- **InventoryAgent:** monitors and manages stock levels
- **OrderAgent:** order processing and ERP integration
- **LogisticsAgent:** shipment tracking with Aramex and Naqel
- **ForecastAgent:** demand prediction with ARIMA models
- **RecommendAgent:** AI-powered product recommendations

Runs with **Python** and **Docker Compose**.`,
  },
  {
    id: 5,
    title: "Network Anomaly Detection",
    description: "Isolation Forest and deep learning for detecting anomalies in network traffic.",
    tags: ["Deep Learning", "Cybersecurity", "Anomaly Detection"],
    github: "https://github.com/MahmoudAbuAwd/Anomaly-Detection-in-Network-Traffic-Using-Isolation-Forest-and-Deep-Learning",
    body: `An end-to-end system for detecting **anomalies in network traffic**, using a hybrid of **Isolation Forest** and a **deep learning** model on synthetic traffic data.

### Method
1. **Preprocessing:** min-max scaling and engineered features such as total bytes and total packets
2. **Isolation Forest** detects anomalies without labels; its predictions become labels
3. A **Keras neural network** (hidden layers of 64 and 32 units) is trained on those labels

### Evaluation
Confusion matrix, classification report (precision, recall, F1) and **ROC-AUC**.`,
  },
  {
    id: 6,
    title: "ML Toolkit",
    description: "Collection of supervised and unsupervised ML models for classification, regression, and clustering.",
    tags: ["Scikit-learn", "ML", "Data Science"],
    github: "https://github.com/MahmoudAbuAwd/MLToolkit",
    body: `MLToolkit is a collection of Python scripts implementing popular **machine learning algorithms**, built for learning, experimenting and quick reference.

### Supervised models
AdaBoost, CatBoost, Decision Tree, Gradient Boosting, KNN, LightGBM, Linear Regression, Logistic Regression, Random Forest, SVM and XGBoost.

### Unsupervised models
k-means, DBSCAN, hierarchical clustering, PCA and t-SNE.`,
  },
]

export const HIGHLIGHTS = [
  "Associate AI Developer at the Jordanian Ministry of Interior",
  "AI Engineer at Kawkab AI (full-time, then freelance)",
  "AWS AI & Cloud Practitioner Certified",
  "Founder of MedGAN AI",
  "30+ professional certifications",
  "Active open-source contributor",
  "IEEE & GDG volunteer",
]

/** Roles shown on the Resume page, taken from the résumé profile (lib/profile.ts). */
export const EXPERIENCE: { title: string; company: string; period: string; points: string[] }[] = [
  ...PROFILE.experience.map((e) => ({ title: e.role, company: e.org, period: e.period, points: e.points })),
  ...PROFILE.earlierExperience.map((e) => ({ title: e.role, company: e.org, period: e.period, points: [e.note] })),
].sort((a, b) => startOf(b.period) - startOf(a.period))

function startOf(period: string) {
  const [mon, yr] = period.split("–")[0].trim().split(/\s+/)
  return Number(yr) * 12 + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(mon)
}

export const CERTIFICATIONS: { file: string; label: string; issuer: string; date: string }[] = [
  { file: "Mahmoud Abu Awad - AWS Certified AI Practitioner.pdf", label: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", date: "May 2025" },
  { file: "AWS-Certified-Cloud-Practitioner.pdf", label: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Sep 2026" },
  { file: "Cert60094732260.pdf", label: "Azure Fundamentals", issuer: "Microsoft", date: "Jun 2026" },
  { file: "Deep-Learning-specialization.pdf", label: "Deep Learning Specialization", issuer: "DeepLearning.AI", date: "Sep 2024" },
  { file: "DeepLearning.AI-TensorFlow-Developer.pdf", label: "TensorFlow Developer Certificate", issuer: "DeepLearning.AI", date: "Feb 2025" },
  { file: "aws-cloud-practitioner-essentials.pdf", label: "Cloud Practitioner Essentials", issuer: "Amazon Web Services", date: "Jun 2025" },
  { file: "Artificial-Intelligence-on-Microsoft-Azure.pdf", label: "AI on Microsoft Azure", issuer: "Microsoft", date: "Jun 2025" },
  { file: "Microsoft-Azure-Machine-Learning.pdf", label: "Azure Machine Learning", issuer: "Microsoft", date: "Jul 2025" },
  { file: "Coursera RPTTHMOVRFDQ.pdf", label: "Build RAG Applications", issuer: "IBM", date: "Oct 2025" },
  { file: "Advanced RAG-with-Vector-Databases-and-Retrievers.pdf", label: "Advanced RAG with Vector Databases", issuer: "IBM", date: "Oct 2025" },
  { file: "develop-Generative-AI-Applications-Get-Started.pdf", label: "Develop Generative AI Applications", issuer: "IBM", date: "Oct 2025" },
  { file: "Build-Multimodal-Generative-AI-Applications.pdf", label: "Build Multimodal Gen AI Apps", issuer: "IBM", date: "Nov 2025" },
  { file: "Coursera QVU2E4HXVVDU.pdf", label: "Fundamentals of Building AI Agents", issuer: "IBM", date: "Feb 2026" },
  { file: "neural-networks.pdf", label: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI", date: "Apr 2024" },
  { file: "Coursera WPZETQXD9APJ.pdf", label: "Improving Deep Neural Networks", issuer: "DeepLearning.AI", date: "Jul 2024" },
  { file: "Coursera U7XAVF5N39L4.pdf", label: "Structuring ML Projects", issuer: "DeepLearning.AI", date: "Aug 2024" },
  { file: "Convolutional-Neural-Networks.pdf", label: "Convolutional Neural Networks", issuer: "DeepLearning.AI", date: "Sep 2024" },
  { file: "Sequence-Models.pdf", label: "Sequence Models", issuer: "DeepLearning.AI", date: "Sep 2024" },
  { file: "Introduction-to-TensorFlow-for-Artificial-Intelligence-Machine-Learning-and-Deep-Learning.pdf", label: "Introduction to TensorFlow", issuer: "DeepLearning.AI", date: "Oct 2024" },
  { file: "Convolutional-Neural-Networks-in-TensorFlow.pdf", label: "CNNs in TensorFlow", issuer: "DeepLearning.AI", date: "Jan 2025" },
  { file: "Coursera VF311PYYKCJ2.pdf", label: "NLP in TensorFlow", issuer: "DeepLearning.AI", date: "Jan 2025" },
  { file: "Coursera QUROULK5RKLZ.pdf", label: "Sequences, Time Series and Prediction", issuer: "DeepLearning.AI", date: "Feb 2025" },
  { file: "Harnessing-the-Power-of-Data-with-Power-BI.pdf", label: "Power of Data with Power BI", issuer: "Microsoft", date: "Apr 2025" },
  { file: "Preparing-Data-for-Analysis-with-Microsoft-Excel.pdf", label: "Data Analysis with Excel", issuer: "Microsoft", date: "Mar 2025" },
  { file: "Intensive-power-bi-course.pdf", label: "Intensive Power BI Course", issuer: "Microsoft", date: "2024" },
  { file: "AWS-AI-PRACTITIONER-COURSE.pdf", label: "AWS AI Practitioner Course", issuer: "Amazon Web Services", date: "2025" },
  { file: "AWS-Becoming-Machine-learning-engineer.pdf", label: "Becoming a Machine Learning Engineer", issuer: "Amazon Web Services", date: "2025" },
  { file: "Python-for-DataScience-MachineLearning.pdf", label: "Python for Data Science & ML", issuer: "Udemy", date: "Mar 2024" },
  { file: "Embedded-Systems.pdf", label: "Embedded Systems Design", issuer: "INJO4", date: "2024" },
  { file: "Scientific-Research-Paper-Award.pdf", label: "Scientific Research Paper Award", issuer: "University of Jordan", date: "2023" },
]
