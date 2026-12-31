export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  mode: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  detail: string;
  emphasis?: string;
}

export interface FocusColumn {
  label: string;
  items: string[];
}

export const PORTFOLIO = {
  identity: {
    name: "Rohit Kumar Singh",
    shortName: "RS",
    handle: "rohitksingh-021",
    role: "Software Engineer & AI Engineer",
    degree: "B.Tech in Information Technology",
    institution: "SAREC, Mirzapur",
    location: "Uttar Pradesh, India",
    availabilityLabel: "Open to opportunities",
    openTo: [
      "Software Engineering Internships",
      "AI/ML Engineering Opportunities",
      "Full-Stack Engineering",
      "Backend Engineering",
      "AI Product Engineering",
      "Open Source Collaboration",
    ],
  },
  hero: {
    eyebrow: "INDEPENDENTLY CURIOUS. ENGINEERING MINDED.",
    headlineLines: [
      "Building intelligent systems.",
      "Crafting meaningful experiences.",
    ],
    intro:
      "I'm Rohit, an IT student and software engineer focused on building intelligent applications, scalable systems and thoughtful digital products.",
    metadata: [
      "Based in India",
      "Software Engineering",
      "AI / Full Stack",
      "Open to opportunities",
    ],
  },
  about: {
    label: "02 / A LITTLE ABOUT ME",
    headingLines: ["Curious by nature.", "Engineer by practice."],
    portrait: {
      // Drop your photo at public/images/profile.jpg (or .png / .webp / .avif),
      // or set a custom local path or image URL here.
      src: "",
      alt: "Rohit Kumar Singh",
      label: "PORTRAIT / 01",
      caption: "Rohit Kumar Singh",
      meta: "Mirzapur, IN",
    },
    paragraphs: [
      "I'm Rohit Kumar Singh, a B.Tech Information Technology student at SAREC, Mirzapur focused on software engineering, AI/ML, and full-stack product development.",
      "I enjoy building systems that go beyond demos — applications designed around real workflows, useful abstractions, reliable APIs, intelligent data retrieval, and practical user experiences.",
      "My engineering work spans full-stack web applications, retrieval-augmented generation (RAG), semantic and hybrid search, multi-agent LLM orchestration, and backend architecture. During industry internships at Grasim Industries Limited and Hindalco Industries Limited, I built internal platforms for organizational knowledge retrieval, intern record management, and workforce skill-gap analysis.",
    ],
    philosophy:
      "Understand the problem → Design the system → Build the product → Measure the impact → Iterate.",
    certifications: [
      "Develop Generative AI Applications",
      "Build RAG Applications & Vector Databases for RAG",
      "Introduction to Model Context Protocol (MCP)",
      "Product Management",
    ],
  },
  experience: [
    {
      id: "hindalco",
      company: "Hindalco Industries Limited",
      role: "Web Development Intern",
      period: "August 2025 – September 2025",
      mode: "Onsite",
      summary:
        "Partnered with the Training and IT Departments to build internal software solutions that replaced manual processes and strengthened workforce intelligence.",
      highlights: [
        "Engineered an Intern Record Management web application to centralize intern onboarding, department records, and date-range tracking.",
        "Streamlined data-entry workflows and improved accuracy and efficiency across departmental record keeping.",
        "Collaborated with the IT Department on a Skill Gap Analysis Tool to identify organizational skill gaps.",
        "Delivered data-driven insights supporting targeted employee upskilling and long-term workforce planning.",
      ],
      stack: [
        "Web Development",
        "Full Stack",
        "Enterprise Applications",
        "Workflow Automation",
      ],
    },
    {
      id: "grasim",
      company: "Grasim Industries Limited",
      role: "AI Engineering Intern",
      period: "July 2025 – August 2025",
      mode: "Onsite",
      summary:
        "Worked on the Grasim Intelligence Platform, an enterprise AI knowledge system enabling natural-language retrieval across operational documentation.",
      highlights: [
        "Designed an end-to-end Retrieval-Augmented Generation (RAG) pipeline across SOPs, maintenance manuals, safety guidelines, and incident reports.",
        "Implemented document processing, OCR workflows, embedding generation, and vector database retrieval.",
        "Built semantic and hybrid search paired with contextual LLM responses and source citations.",
        "Developed document summarization, SOP version comparison, incident knowledge retrieval, AI-assisted quiz generation, and role-based access control.",
      ],
      stack: [
        "FastAPI",
        "Next.js",
        "TypeScript",
        "RAG",
        "PostgreSQL",
        "Redis",
        "Docker",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      index: "01",
      title: "Programming Languages",
      items: ["Python", "TypeScript", "JavaScript", "Java"],
    },
    {
      index: "02",
      title: "Frontend Development",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Framer Motion",
        "Recharts",
        "HTML5 Canvas",
      ],
    },
    {
      index: "03",
      title: "Backend Engineering",
      items: [
        "FastAPI",
        "Node.js",
        "Express",
        "REST APIs",
        "Pydantic",
        "Uvicorn",
        "Streamlit",
      ],
    },
    {
      index: "04",
      title: "AI / Machine Learning",
      items: [
        "Retrieval-Augmented Generation",
        "LLM Applications",
        "Semantic & Hybrid Search",
        "Multi-Agent Systems",
        "Document OCR & Extraction",
        "Google GenAI SDK",
        "Whisper.cpp & Ollama",
        "MediaPipe Hands",
      ],
    },
    {
      index: "05",
      title: "Databases & Search",
      items: [
        "Vector Databases",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "MySQL",
        "SQLite",
      ],
    },
    {
      index: "06",
      title: "Cloud & DevOps",
      items: ["Docker", "Git", "GitHub", "Linux", "Vercel", "Streamlit Cloud"],
    },
    {
      index: "07",
      title: "Tools & Standards",
      items: [
        "Model Context Protocol (MCP)",
        "ABDM FHIR R4 (SNOMED CT, ICD-10)",
        "Role-Based Access Control",
        "System Architecture",
        "Antigravity",
        "Claude",
        "ChatGPT",
      ],
    },
  ] satisfies SkillCategory[],
  achievements: [
    {
      id: "swoc",
      title: "Social Winter of Code",
      category: "Open Source Contributor",
      detail:
        "Contributed to open-source engineering workflows and collaborative software initiatives.",
      emphasis: "SWOC",
    },
    {
      id: "gsc",
      title: "Google Solution Challenge",
      category: "Open Source & Product Builder",
      detail:
        "Participated as an open-source contributor building technology solutions aligned with real-world needs.",
      emphasis: "Google",
    },
    {
      id: "hackspace",
      title: "National Top 25 — Hackspace Hackathon",
      category: "Hackathon Finalist",
      detail:
        "Selected among the top 25 teams nationwide at the Hackspace Hackathon.",
      emphasis: "Top 25",
    },
    {
      id: "agentic-ai",
      title: "India's First Agentic AI Hackathon",
      category: "Hackathon Finalist",
      detail:
        "Reached the finals building autonomous multi-agent AI product workflows.",
      emphasis: "Finalist",
    },
  ] satisfies AchievementItem[],
  currentFocus: [
    {
      label: "LEARNING",
      items: [
        "Advanced system design",
        "Scalable backend architecture",
        "AI agents",
        "Advanced RAG systems",
        "LLM application engineering",
      ],
    },
    {
      label: "BUILDING",
      items: [
        "AI-powered enterprise applications",
        "Full-stack production systems",
        "Multi-agent products",
        "Intelligent knowledge platforms",
      ],
    },
    {
      label: "EXPLORING",
      items: [
        "Agentic AI",
        "Semantic search",
        "Vector databases",
        "Product engineering",
        "Developer infrastructure",
      ],
    },
  ] satisfies FocusColumn[],
  contact: {
    label: "07 / LET'S CONNECT",
    headlineLines: ["Have something interesting in mind?", "Let's build it."],
    phone: "+91 95691 16617",
    email: "rohitksingh2195@gmail.com",
    github: "https://github.com/rohitksingh-021",
    linkedin: "https://www.linkedin.com/in/rohitksingh021/",
    instagram: "https://www.instagram.com/rohit_singh.h/",
    instagramHandle: "rohit_singh.h",
  },
  footer: {
    tagline: "Designed with intention. Built with curiosity.",
    location: "Uttar Pradesh, India",
  },
} as const;
