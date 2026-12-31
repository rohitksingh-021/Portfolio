export interface ResumeEducationItem {
  institution: string;
  degree: string;
  period: string;
  location?: string;
}

export interface ResumeExperienceItem {
  company: string;
  role: string;
  period: string;
  mode: string;
  bullets: string[];
}

export interface ResumeProjectItem {
  title: string;
  subtitle?: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  label: string;
  items: string[];
}

export const RESUME = {
  name: "Rohit Kumar Singh",
  tagline: "Bachelor of Technology — Information Technology",
  phone: "+91 95691 16617",
  email: "rohitksingh2195@gmail.com",
  linkedinLabel: "linkedin.com/in/rohitksingh021",
  linkedinUrl: "https://www.linkedin.com/in/rohitksingh021/",
  githubLabel: "github.com/rohitksingh-021",
  githubUrl: "https://github.com/rohitksingh-021",
  instagramLabel: "@rohit_singh.h",
  instagramUrl: "https://www.instagram.com/rohit_singh.h/",
  pdfHref: "/Rohit-Kumar-Singh-Resume.pdf",
  education: [
    {
      institution: "SAREC Mirzapur",
      degree: "Bachelor of Technology, Information Technology",
      period: "2024 – 2028 (Expected)",
      location: "Mirzapur, Uttar Pradesh",
    },
    {
      institution: "NCHS",
      degree: "Senior Secondary School (Class XII)",
      period: "2023",
    },
    {
      institution: "NCHS",
      degree: "High School (Class X)",
      period: "2021",
    },
  ] satisfies ResumeEducationItem[],
  experience: [
    {
      company: "Hindalco Industries Limited",
      role: "Web Development Intern",
      period: "Aug 2025 – Sep 2025",
      mode: "Onsite",
      bullets: [
        "Engineered an Intern Record Management web application in partnership with the Training Department, streamlining data entry workflows and improving the accuracy and efficiency of intern record-keeping.",
        "Collaborated with the IT Department to design and build a Skill Gap Analysis tool, surfacing data-driven insights that guided employee upskilling initiatives and long-term workforce planning.",
      ],
    },
    {
      company: "Grasim Industries Limited",
      role: "AI Engineering Intern",
      period: "Jul 2025 – Aug 2025",
      mode: "Onsite",
      bullets: [
        "Built the Grasim Intelligence Platform (GIP), an AI-powered enterprise knowledge platform enabling employees to query SOPs, technical and maintenance manuals, safety guidelines, incident reports, and training materials in natural language.",
        "Designed a retrieval-augmented generation (RAG) pipeline — document OCR and processing, embeddings, vector database storage, hybrid search, and LLM response generation — that returned contextual answers with source citations.",
        "Delivered core capabilities including semantic and hybrid search, document summarization, SOP version comparison, incident knowledge retrieval, AI-assisted training/quiz generation, and role-based access control, using React, Next.js, TypeScript, FastAPI, PostgreSQL, Redis, and Docker.",
      ],
    },
  ] satisfies ResumeExperienceItem[],
  projects: [
    {
      title: "Intern Record Management Web Application",
      bullets: [
        "Designed and deployed a full-stack web application, in partnership with the Training Department, replacing manual tracking with automated workflows to centralize and improve the accuracy of intern record-keeping.",
      ],
    },
    {
      title: "Skill Gap Analysis Tool",
      bullets: [
        "Built a web application, in collaboration with the IT Department, to identify and quantify workforce-wide skill gaps and guide targeted employee upskilling.",
      ],
    },
    {
      title: "Financial Twin AI",
      subtitle: "Next.js 15 | FastAPI | Multi-Agent Systems",
      bullets: [
        "Architected an autonomous wealth-building platform that reimagines digital banking, shifting it from a transactional record-keeper to a predictive financial partner, with a Next.js 15 frontend and a FastAPI-orchestrated multi-agent framework simulating future net-worth trajectories.",
        "Designed a multidimensional Financial Vitality Score and a turn-by-turn goal-navigation system (Wealth GPS) to guide users toward their financial goals.",
      ],
    },
  ] satisfies ResumeProjectItem[],
  technicalSkills: [
    {
      label: "Languages",
      items: ["Python", "Java", "TypeScript"],
    },
    {
      label: "Frameworks",
      items: ["Node.js", "Express.js", "FastAPI", "Next.js", "React"],
    },
    {
      label: "Databases & AI/ML",
      items: [
        "MySQL",
        "MongoDB",
        "PostgreSQL",
        "Redis",
        "Vector Databases",
        "RAG",
        "LLMs",
        "Semantic Search",
      ],
    },
    {
      label: "Tools",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Antigravity",
        "Claude",
        "ChatGPT",
      ],
    },
  ] satisfies ResumeSkillGroup[],
  certifications: [
    "Develop Generative AI Applications",
    "Build RAG Applications & Vector Databases for RAG",
    "Introduction to Model Context Protocol (MCP)",
    "Product Management",
  ],
  achievements: [
    "Open Source Contributor — Social Winter of Code and Google Solution Challenge",
    "Finalist — National Top 25 Hackspace Hackathon",
    "Finalist — India's First Agentic AI Hackathon",
  ],
} as const;
