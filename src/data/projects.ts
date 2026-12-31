export type ProjectVisibility = "public" | "enterprise" | "hybrid";

export type ProjectVisualKind =
  | "grasim-rag"
  | "financial-twin"
  | "intern-records"
  | "skill-gap"
  | "scribeshield"
  | "blooming-flower";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  visibility: ProjectVisibility;
  visibilityNote: string;
  organization: string;
  timeframe: string;
  shortDescription: string;
  contribution: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualKind: ProjectVisualKind;
  featuredSpan: "full" | "half";
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "grasim-intelligence-platform",
    index: "01",
    title: "Grasim Intelligence Platform",
    subtitle: "Enterprise AI Knowledge System",
    category: "AI Engineering · RAG Architecture",
    visibility: "enterprise",
    visibilityNote: "Private Enterprise System · Grasim Industries Limited",
    organization: "Grasim Industries Limited",
    timeframe: "Jul 2025 – Aug 2025",
    shortDescription:
      "An enterprise AI knowledge platform enabling employees to query SOPs, technical and maintenance manuals, safety guidelines, incident reports, and training materials in natural language.",
    contribution:
      "Designed and implemented the end-to-end RAG pipeline, OCR document processing, vector embeddings, semantic and hybrid search, contextual LLM responses with source citations, SOP version comparison, incident knowledge retrieval, AI-assisted quiz generation, and role-based access control.",
    architectureHighlights: [
      "Document ingestion pipeline with OCR extraction, chunking, and dense embedding generation.",
      "Hybrid retrieval combining vector similarity with lexical search for grounded citations.",
      "SOP version comparison and incident knowledge retrieval tailored to plant operations.",
      "Role-based access control (RBAC) ensuring secure, permission-scoped enterprise queries.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "RAG & Vector DB",
    ],
    visualKind: "grasim-rag",
    featuredSpan: "full",
  },
  {
    id: "financial-twin-ai",
    index: "02",
    title: "Financial Twin AI",
    subtitle: "Autonomous Wealth-Building Platform",
    category: "Multi-Agent AI · Full-Stack FinTech",
    visibility: "public",
    visibilityNote: "Open Source · Live Deployment",
    organization: "Personal Engineering Project",
    timeframe: "2026",
    shortDescription:
      "Transforms digital banking from reactive record-keeping into a predictive financial partner through a living digital twin, multi-year net-worth simulation, and an 8-agent AI advisor.",
    contribution:
      "Architected the Next.js 15 / React 19 frontend and FastAPI-orchestrated 8-agent framework (Orchestrator, Financial Analyst, Investment Strategist, Behavioral Coach, Risk Manager, Tax Advisor, Goal Planner, and Explainability Agent) alongside Wealth GPS, Financial Vitality Score, and What-If Scenario Simulator.",
    architectureHighlights: [
      "Multi-horizon net-worth trajectory modeling (realistic, optimistic, pessimistic paths).",
      "Multidimensional Financial Vitality Score (0–100) evaluating liquidity, growth, protection, and risk.",
      "Wealth GPS goal navigation with dynamic savings adjustments and stress monitoring.",
      "Cooperative 8-agent FastAPI backend with confidence scoring and explainable outputs.",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "FastAPI",
      "Python",
      "Pydantic v2",
      "Recharts",
      "Framer Motion",
    ],
    githubUrl: "https://github.com/rohitksingh-021/Financial-Twin-AI",
    liveUrl: "https://financial-twin-ai-two.vercel.app/",
    visualKind: "financial-twin",
    featuredSpan: "half",
  },
  {
    id: "intern-record-management",
    index: "03",
    title: "Intern Record Management",
    subtitle: "Enterprise Workflow Automation",
    category: "Full-Stack Web · Enterprise Workflow",
    visibility: "hybrid",
    visibilityNote: "Hindalco Internship · Public Prototype Available",
    organization: "Hindalco Industries Limited",
    timeframe: "Aug 2025 – Sep 2025",
    shortDescription:
      "A web application developed in partnership with the Training Department to replace fragmented manual intern tracking with centralized onboarding, admin portals, and structured filtering.",
    contribution:
      "Built the intern registration flow, admin portal, credential lookup, and department/date-range record filtering around real Training Department requirements to improve data accuracy and administrative efficiency.",
    architectureHighlights: [
      "Centralized intern registration capturing academic, departmental, and project details.",
      "Admin dashboard tracking ongoing and completed internships across departments.",
      "Date-range and department filtering for historical record lookup and certificate tracking.",
      "Designed to eliminate manual spreadsheets and fragmented departmental logs.",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "Full-Stack Web",
      "Workflow Automation",
      "Admin Portal",
    ],
    githubUrl: "https://github.com/rohitksingh-021/Internship-Project",
    visualKind: "intern-records",
    featuredSpan: "half",
  },
  {
    id: "skill-gap-analysis-tool",
    index: "04",
    title: "Skill Gap Analysis Tool",
    subtitle: "Workforce Intelligence Platform",
    category: "Enterprise Web · Workforce Analytics",
    visibility: "enterprise",
    visibilityNote: "Internal Enterprise Tool · Hindalco Industries Limited",
    organization: "Hindalco Industries Limited",
    timeframe: "Aug 2025 – Sep 2025",
    shortDescription:
      "A workforce-focused web application built with the IT Department to identify and quantify organizational skill gaps, connecting technical assessments with targeted employee upskilling.",
    contribution:
      "Designed skill-gap analysis workflows and built data-driven workforce insights enabling leadership and training teams to spot capability shortages and plan targeted upskilling initiatives.",
    architectureHighlights: [
      "Structured competency mapping comparing role baselines against current workforce capabilities.",
      "Quantified gap scoring to prioritize training interventions across teams.",
      "Actionable reporting connecting individual skill readiness to long-term workforce planning.",
      "Built under controlled enterprise workflows with the IT Department.",
    ],
    technologies: [
      "Web Application",
      "Workforce Analytics",
      "Enterprise Workflows",
      "Data Visualization",
    ],
    visualKind: "skill-gap",
    featuredSpan: "full",
  },
  {
    id: "scribeshield-bharat",
    index: "05",
    title: "ScribeShield Bharat",
    subtitle: "Offline-First Ambient Clinical AI",
    category: "Edge AI · Healthcare Interoperability",
    visibility: "public",
    visibilityNote: "Open Source · Live Demo",
    organization: "Personal Engineering Project",
    timeframe: "2026",
    shortDescription:
      "Ambient clinical AI for Indian Primary Health Centres and Tier-2/3 clinics that transcribes Hindi, Hinglish, and English consultations into SOAP notes, ABDM FHIR R4 bundles, and Hindi dosage slips — online or 100% offline.",
    contribution:
      "Engineered the hybrid edge + cloud inference router combining offline Whisper.cpp (pywhispercpp) and Ollama (qwen3:4b / gemma3:4b) with multi-model Gemini fallback, ABDM FHIR R4 JSON builder (SNOMED CT & ICD-10), Devanagari thermal printer slip generator, and SQLite store-and-forward sync.",
    architectureHighlights: [
      "Air-gapped edge pipeline using Whisper.cpp + Ollama for zero-egress clinic privacy (DPDP Act 2023).",
      "Automatic multi-model Gemini cloud fallback preventing 503/429 consultation disruptions.",
      "Standards-compliant ABDM FHIR R4 OPConsultationRecord bundles with SNOMED CT and ICD-10 coding.",
      "SQLite store-and-forward buffer persisting consultations locally for batch sync on intermittent networks.",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "Google GenAI SDK",
      "Whisper.cpp",
      "Ollama",
      "ABDM FHIR R4",
      "SQLite3",
    ],
    githubUrl: "https://github.com/rohitksingh-021/scribeshield-bharat",
    liveUrl: "https://scribeshield-bharat.streamlit.app/",
    visualKind: "scribeshield",
    featuredSpan: "half",
  },
  {
    id: "blooming-flower",
    index: "06",
    title: "Blooming Flower",
    subtitle: "Gesture-Controlled Procedural Canvas",
    category: "Computer Vision · Creative Coding",
    visibility: "public",
    visibilityNote: "Open Source · Live Demo",
    organization: "Personal Engineering Project",
    timeframe: "2026",
    shortDescription:
      "An interactive browser experience where real-time webcam hand pinch gestures grow and bloom a procedural tulip while palm movement generates organic wind physics across petals and pollen.",
    contribution:
      "Built the zero-dependency HTML5 Canvas procedural renderer and MediaPipe Hands gesture engine mapping left-hand pinch to bloom, right-hand pinch to stem and branch growth, and horizontal palm velocity to layered sine-wave wind dynamics.",
    architectureHighlights: [
      "Distance-invariant pinch recognition using normalized MediaPipe hand landmarks.",
      "24-segment procedural stem, quadratic Bézier leaves, 4 sub-branches, and 60 floating pollen particles.",
      "Layered sine-wave OrganicNoise wind field with smooth frame-rate-independent LERP interpolation.",
    ],
    technologies: [
      "JavaScript",
      "HTML5 Canvas",
      "CSS3",
      "MediaPipe Hands",
      "WebRTC Camera",
    ],
    githubUrl: "https://github.com/rohitksingh-021/Blooming-Flower",
    liveUrl: "https://blooming-flower-six.vercel.app/",
    visualKind: "blooming-flower",
    featuredSpan: "half",
  },
];
