/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL SITE CONTENT
 * ─────────────────────────────────────────────────────────────────────────
 *  Update copy, links, projects, skills, etc. here — the entire UI reads
 *  from this file. No component hard-codes personal content.
 *  See README → "Updating content" for a quick guide.
 */

import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Mail,
  MapPin,
  Palette,
  Phone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

/* ───────────────────────────── Site / SEO ───────────────────────────── */

export const siteConfig = {
  name: "Arul M.S.",
  role: "AI Engineer • Full-Stack Developer • Automation Specialist",
  shortRole: "AI Engineer & Full-Stack Developer",
  description:
    "Arul M.S. — AI Engineer, Full-Stack Developer & Automation Specialist. I build AI-powered applications, intelligent automation systems and scalable web platforms that solve real business problems.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arul-portfolio.vercel.app",
  locale: "en_US",
  keywords: [
    "Arul M.S.",
    "AI Engineer",
    "Full-Stack Developer",
    "Automation Specialist",
    "Machine Learning Engineer",
    "LangChain",
    "n8n Automation",
    "Next.js Developer",
    "Portfolio",
  ],
};

export const contactInfo = {
  email: "msarul2005@gmail.com",
  phone: "+91 88385 77150",
  location: "Chennai, Tamil Nadu, India",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/MS-Arul-19",
    linkedin: "https://www.linkedin.com/in/msarul/",
  },
};

/* ───────────────────────────── Navigation ───────────────────────────── */

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/* ─────────────────────────────── Hero ───────────────────────────────── */

export const hero = {
  greeting: "Hi, I'm",
  name: "Arul M.S.",
  // Phrases cycled by the typing effect.
  roles: [
    "AI Engineer",
    "Full-Stack Developer",
    "Automation Specialist",
  ],
  description:
    "I build AI-powered applications, automation systems and scalable web platforms that solve real business problems. My expertise spans AI/ML, Full-Stack Development, REST APIs, Cloud Infrastructure and Workflow Automation.",
};

/* ─────────────────────────────── Stats ──────────────────────────────── */

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { label: "Internships", value: 2, icon: Rocket },
  { label: "Projects Built", value: 5, icon: Sparkles },
];

/* ─────────────────────────────── About ──────────────────────────────── */

export const about = {
  paragraphs: [
    "AI & Machine Learning engineer with internship experience in AI automation, data analytics and full-stack development.",
    "I'm passionate about building production-ready AI applications, intelligent automation workflows and scalable cloud solutions that create measurable business impact.",
  ],
  highlights: [
    { label: "AI Engineer", icon: Brain },
    { label: "Full-Stack Developer", icon: Code2 },
    { label: "Automation Engineer", icon: Workflow },
    { label: "Cloud & DevOps", icon: Cloud },
  ] as { label: string; icon: LucideIcon }[],
};

/* ─────────────────────────────── Services ───────────────────────────── */

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
  accent: "primary" | "secondary" | "accent";
}

export const services: Service[] = [
  {
    title: "Full-Stack & Web Development",
    description:
      "Modern, responsive websites and web apps with React, Next.js and Node.js — fast frontends and robust backends.",
    deliverables: ["React / Next.js", "REST APIs", "Node.js / FastAPI", "Responsive UI"],
    icon: Code2,
    accent: "primary",
  },
  {
    title: "AI Automation",
    description:
      "Business workflow automation with n8n, Make, Zapier and AI agents that eliminate repetitive manual work.",
    deliverables: ["n8n / Make / Zapier", "AI Agents", "Process Automation", "API Integrations"],
    icon: Workflow,
    accent: "secondary",
  },
  {
    title: "Data Analytics & Visual Dashboards",
    description:
      "Python-driven analysis and modern visual dashboards that turn raw data into clear, decision-ready insights.",
    deliverables: ["Python Analysis", "KPI Dashboards", "Data Visualization", "Reporting"],
    icon: BarChart3,
    accent: "accent",
  },
  {
    title: "UI & UX Design",
    description:
      "Clean, user-centered interface design in Figma — from wireframes and prototypes to polished design systems.",
    deliverables: ["Figma", "Wireframes", "Prototypes", "Design Systems"],
    icon: Palette,
    accent: "primary",
  },
  {
    title: "AI Integration",
    description:
      "Embedding LLMs and AI APIs into your existing products — chatbots, assistants and intelligent features.",
    deliverables: ["LLM APIs", "Chatbots", "Prompt Engineering", "RAG Pipelines"],
    icon: Brain,
    accent: "secondary",
  },
  {
    title: "App Development",
    description:
      "Cross-platform, mobile-friendly applications built with modern stacks, clean architecture and smooth UX.",
    deliverables: ["Cross-Platform Apps", "PWAs", "Clean Architecture", "Deployment"],
    icon: Smartphone,
    accent: "accent",
  },
];

/* ─────────────────────────────── Skills ─────────────────────────────── */

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  accent: "primary" | "secondary" | "accent";
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    icon: Code2,
    accent: "primary",
    skills: ["Python", "JavaScript", "Java", "C", "Node.js"],
  },
  {
    title: "Frontend",
    icon: Layers,
    accent: "secondary",
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "Figma"],
  },
  {
    title: "Backend",
    icon: Cpu,
    accent: "accent",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Authentication"],
  },
  {
    title: "AI / ML",
    icon: Brain,
    accent: "primary",
    skills: [
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "LangChain",
      "Pandas",
      "NumPy",
      "Prompt Engineering",
      "LLMs",
    ],
  },
  {
    title: "Automation",
    icon: Workflow,
    accent: "secondary",
    skills: ["n8n", "Make", "Zapier", "AI Agents", "Workflow Automation"],
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    accent: "accent",
    skills: ["AWS", "Docker", "Git", "GitHub", "MongoDB", "MySQL"],
  },
];

/* ───────────────────────────── Experience ───────────────────────────── */

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  current?: boolean;
  summary: string;
}

export const experiences: Experience[] = [
  {
    role: "AI & Automation Intern",
    company: "ShotZoo",
    period: "Apr 2026 – Present",
    location: "Chennai, India",
    current: true,
    summary:
      "Designing and shipping AI automation systems that streamline business operations end-to-end.",
  },
  {
    role: "Data Analyst Intern",
    company: "Mandalo Tech",
    period: "Jul 2025 – Aug 2025",
    location: "Chennai, India",
    summary:
      "Turned raw operational data into decision-ready insights and dashboards.",
  },
];

/* ─────────────────────────────── Projects ───────────────────────────── */

export interface Project {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  icon: LucideIcon;
  accent: "primary" | "secondary" | "accent";
  featured?: boolean;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "AI Automation Platform",
    category: "AI Automation",
    description:
      "An end-to-end automation platform that orchestrates LLMs, n8n workflows and third-party APIs to automate complex business operations with human-in-the-loop controls.",
    highlights: [
      "LLM-driven workflow orchestration",
      "Reusable automation templates",
      "Real-time monitoring dashboard",
    ],
    tech: ["LangChain", "n8n", "OpenAI", "Node.js", "REST APIs"],
    icon: Workflow,
    accent: "primary",
    featured: true,
    github: "https://github.com/MS-Arul-19",
    demo: "#",
  },
  {
    title: "Fake ID & Forgery Detection",
    category: "Computer Vision",
    description:
      "A deep-learning system that detects fraudulent identity documents by combining OCR text extraction with CNN-based image-forgery analysis for high-accuracy verification.",
    highlights: [
      "OCR + deep-learning fusion",
      "Tamper & splice detection",
      "Confidence-scored results",
    ],
    tech: ["TensorFlow", "OpenCV", "OCR", "CNN", "Python"],
    icon: ShieldCheck,
    accent: "secondary",
    featured: true,
    github: "https://github.com/MS-Arul-19",
    demo: "#",
  },
  {
    title: "Cyber Threat Detection",
    category: "Cybersecurity",
    description:
      "A multi-model intrusion-detection engine that fuses CNN, RNN and Transformer architectures to identify advanced cyber threats in network traffic in near real-time.",
    highlights: [
      "Hybrid CNN·RNN·Transformer",
      "Real-time anomaly scoring",
      "Low false-positive rate",
    ],
    tech: ["PyTorch", "Transformers", "RNN", "CNN", "Pandas"],
    icon: Cpu,
    accent: "accent",
    featured: true,
    github: "https://github.com/MS-Arul-19",
    demo: "#",
  },
  {
    title: "Cloud Security Framework",
    category: "Cloud Security",
    description:
      "A deep-learning cloud-security framework optimized with the ORCA metaheuristic to detect intrusions and secure cloud infrastructure with improved detection accuracy.",
    highlights: [
      "ORCA-optimized deep model",
      "Cloud intrusion detection",
      "Optimized feature selection",
    ],
    tech: ["Deep Learning", "ORCA Optimization", "AWS", "Python", "Keras"],
    icon: Cloud,
    accent: "primary",
    github: "https://github.com/MS-Arul-19",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    category: "Web Development",
    description:
      "This very site — a premium, animated portfolio built with Next.js 15, Framer Motion and GSAP, scoring 95+ on Lighthouse with full accessibility support.",
    highlights: [
      "Framer Motion + GSAP animations",
      "95+ Lighthouse score",
      "Fully responsive & accessible",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: Sparkles,
    accent: "secondary",
    github: "https://github.com/MS-Arul-19",
    demo: "#",
  },
];

/* ───────────────────────────── Contact links ────────────────────────── */

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

export const contactChannels: ContactChannel[] = [
  {
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "Location",
    value: contactInfo.location,
    href: "https://maps.google.com/?q=Chennai,Tamil+Nadu,India",
    icon: MapPin,
    external: true,
  },
  {
    label: "Availability",
    value: "Open to opportunities",
    href: "#contact",
    icon: Zap,
  },
];
