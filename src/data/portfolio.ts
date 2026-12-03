export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  period: string;
  badge?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  /** Leave undefined to show a clear placeholder badge until the real URL is added */
  liveUrl?: string;
  /** Leave undefined to show a clear placeholder badge until the real URL is added */
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  stack?: string[];
  liveUrl?: string;
  githubUrl?: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  status: string;
}

export interface CommunityItem {
  role: string;
  event: string;
  period: string;
  note?: string;
}

export const SITE_CONFIG = {
  name: "Promise Morolake Oluwalade",
  shortName: "Promise.",
  role: "Frontend Developer & Aspiring AI Engineer",
  location: "Nigeria (Open to remote)",
  email: "oluwalademorolake@gmail.com",
  phone: "+234 913 370 7153",
  resumePath: "/Promise_Oluwalade_Resume.pdf",
  siteUrl: "https://promise-oluwalade.vercel.app",
  seoTitle: "Promise Morolake Oluwalade — Frontend Developer & AI Engineer",
  seoDescription:
    "Portfolio of Promise Morolake Oluwalade, a Computer Science graduate and Frontend Developer in Nigeria building responsive web applications with React, Next.js, TypeScript, Tailwind CSS, and AI-powered backends.",
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/Promisestay",
      handle: "github.com/Promisestay",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/oluwalade-promise-b80645298",
      handle: "linkedin.com/in/oluwalade-promise-b80645298",
    },
  },
} as const;

export const HERO_CONTENT = {
  availability: "Available for frontend & AI engineering roles",
  greeting: "Hi, I'm Promise.",
  headline: "Frontend Developer building thoughtful digital experiences.",
  intro:
    "I'm Promise Morolake Oluwalade, a Computer Science graduate based in Nigeria focused on crafting fast, accessible web interfaces with React, Next.js, and TypeScript—and connecting them to practical AI and backend systems.",
};

export const ABOUT_CONTENT = {
  lead: "I bridge clean user interfaces with practical engineering to ship software that solves real-world problems.",
  paragraphs: [
    "I recently graduated with a B.Sc. in Computer Science from Bamidele Olumilua University of Education, Science and Technology (CGPA 4.11/5.00). Over the past few years, I have led student developer teams, built hackathon prototypes under tight deadlines, and shipped full-stack web applications.",
    "My core strength lies in modern frontend engineering—translating design systems into responsive, maintainable React, Next.js, and TypeScript applications with Tailwind CSS. Alongside frontend work, I am actively building in AI engineering, working with FastAPI, local embeddings, document retrieval pipelines, and machine-learning integrations.",
  ],
  quickFacts: [
    { label: "Location", value: "Nigeria · Open to remote" },
    { label: "Degree", value: "B.Sc. Computer Science (4.11/5.00)" },
    { label: "Focus", value: "Frontend Engineering & Applied AI" },
    { label: "Leadership", value: "TechHub & GDGoC BOUESTI" },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Component architecture, responsive layouts, and accessible UI.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend & APIs",
    description: "Integrating client interfaces with typed services and AI pipelines.",
    items: ["Python", "FastAPI", "REST API Integration", "Axios", "Groq API"],
  },
  {
    title: "Databases",
    description: "Structured data modeling and persistence for web applications.",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Tools & Workflow",
    description: "Version control, code review, debugging, and cloud deployment.",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "Chrome DevTools",
      "Figma",
      "ESLint & Prettier",
    ],
  },
];

/**
 * NOTE: Update any `githubUrl` or `liveUrl` left as `undefined` below
 * whenever you are ready to publish those repository or deployment links.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "supportiq-ai",
    title: "SupportIQ AI",
    context: "Personal Project",
    period: "Oct 2026 – Present",
    badge: "Full-Stack AI",
    summary:
      "An AI-powered customer-support web application built with a Next.js frontend and a FastAPI backend, deployed on Vercel and Render.",
    highlights: [
      "Built dual workflows for business users (upload/delete documents, query knowledge base, review unanswered questions) and end customers.",
      "Implemented document chunking, local embeddings, and similarity-ranked search paired with the Groq API for grounded responses.",
    ],
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Groq API", "Vercel", "Render"],
    liveUrl: "https://supportiq-ai-ashen.vercel.app",
    githubUrl: "https://github.com/Promisestay/supportiq-ai",
  },
  {
    id: "eco-route-logistics",
    title: "Eco-Route Logistics",
    context: "InterSwitch Hackathon",
    period: "Feb 2026",
    badge: "Geospatial Web App",
    summary:
      "A logistics web application that helps delivery businesses optimize multi-stop routes and estimate fuel consumption across deliveries.",
    highlights: [
      "Integrated OpenStreetMap Nominatim for address geocoding and the OSRM Trip API for Travelling Salesman route sequencing.",
      "Built interactive maps with React-Leaflet, saved route management, and customizable vehicle fuel consumption settings.",
    ],
    technologies: ["React", "Tailwind CSS", "React-Leaflet", "Nominatim API", "OSRM Trip API"],
    liveUrl: "https://stack-nova-orcin.vercel.app",
    githubUrl: "https://github.com/Promisestay/StackNova",
  },
  {
    id: "order-management-platform",
    title: "Order Management Platform (Manage)",
    context: "InnovateX Africa Hackathon",
    period: "Sep 2026",
    badge: "Regional Stage",
    summary:
      "An operations dashboard for an order-based service platform, designed and shipped in a single day by a four-person hackathon team.",
    highlights: [
      "Built dynamic order, revenue, and status charts and integrated the live revenue API for real-time business insights.",
      "Crafted custom lightweight charts using semantic elements instead of heavy charting libraries to keep mobile performance fast.",
    ],
    technologies: ["React", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://manage-app-xi.vercel.app",
    githubUrl: "https://github.com/Tfadaka/Manage",
  },
  {
    id: "synapse",
    title: "Synapse",
    context: "Hackathon Team Project",
    period: "Nov 2025",
    badge: "2nd Place",
    summary:
      "A skill-trading platform enabling users to discover peers and exchange skills, built as a frontend developer on a four-person team.",
    highlights: [
      "Built the landing, skill exchange, notification, profile, and leaderboard pages with responsive Tailwind layouts.",
      "Integrated backend REST APIs across core user flows, helping the team earn second place.",
    ],
    technologies: ["React", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://synapse-skilltrade.vercel.app",
    // Placeholder: add your Synapse GitHub repository URL here when ready
    githubUrl: "https://github.com/Promisestay/Synapse.git",
  },
  {
    id: "techub-bouesti",
    title: "TechHub BOUESTI",
    context: "Student Organization · Team Lead",
    period: "Nov 2025 – Sep 2026",
    badge: "Student Tech Platform",
    summary:
      "A student-focused web platform for TechHub BOUESTI that helps aspiring tech students navigate available courses, discover upcoming tech events, and apply for a hub pass.",
    highlights: [
      "Built the landing and events experiences with Next.js and Tailwind CSS so students can explore courses, find events to attend, and request access passes to the hub.",
      "Led a four-developer student team, reviewed pull requests before production pushes, and deployed the live platform on Vercel.",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://techub-bouesti.vercel.app",
    githubUrl: "https://github.com/Promisestay/Techub-Bouesti",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Frontend Developer Lead",
    organization: "TechHub BOUESTI",
    period: "November 2025 – September 2026",
    location: "Ikere-Ekiti, Nigeria",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://techub-bouesti.vercel.app",
    githubUrl: "https://github.com/Promisestay/Techub-Bouesti",
    bullets: [
      "Led a four-developer team building a student-focused web application with Next.js and Tailwind CSS, guiding technical decisions and reviewing pull requests before production pushes.",
      "Built the landing page and events page so students could access learning resources, apply for TechHub passes, and view upcoming events.",
      "Tested the platform with the TechHub core team, deployed it on Vercel, and documented a smooth handover to the incoming lead after graduating.",
    ],
  },
  {
    role: "Web Developer Lead",
    organization: "Google Developer Groups on Campus (GDGoC), BOUESTI",
    period: "August 2024 – August 2025",
    location: "Ikere-Ekiti, Nigeria",
    stack: ["HTML5", "CSS3", "JavaScript", "UI/UX Collaboration"],
    bullets: [
      "Led campus web development activities, bringing together students interested in starting tech careers and teaching web fundamentals.",
      "Translated UI/UX designs into responsive, accessible interfaces.",
      "Collaborated closely with designers and backend developers across community builds.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science",
    institution: "Bamidele Olumilua University of Education, Science and Technology (BOUESTI)",
    location: "Ikere-Ekiti, Nigeria",
    period: "Graduated Sep 2026",
    details: "CGPA: 4.11 / 5.00",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Google AI Professional Certificate",
    issuer: "Google",
    status: "Completed · Nov 2026",
  },
  {
    name: "Learn2Earn AI Engineer Fellowship",
    issuer: "Learn2Earn",
    status: "In progress",
  },
];

export const COMMUNITY: CommunityItem[] = [
  {
    role: "Co-organizer",
    event: '"Shaping the Root of Tech" — TechHub BOUESTI',
    period: "2026",
  },
  {
    role: "Event Volunteer",
    event: "GDG Ado-Ekiti",
    period: "2024 & 2026",
    note: "Supported event operations and the attendee experience.",
  },
];
