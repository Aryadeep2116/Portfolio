import { site } from "./site";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Honest label — never implies client work that didn't happen */
  kind: string;
  year: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  caseStudy?: boolean;
}

export const featuredProject: Project & { liveUrl: string } = {
  id: "builditup",
  name: "BuildItUp",
  tagline: "AI-powered project planning for developers",
  description:
    "A web application that turns a rough project idea into a structured, technically realistic build plan — project direction, technology choices, architecture and a step-by-step implementation guide.",
  kind: "Independent product",
  year: "2026",
  role: "Design & development",
  stack: ["React", "JavaScript", "Tailwind CSS", "Cloudflare Workers AI"],
  liveUrl: site.links.builditup,
  sourceUrl: site.links.builditupSource || undefined,
  caseStudy: true,
};

export const additionalProjects: Project[] = [
  {
    id: "commit-log",
    name: "Commit Log",
    tagline: "GitHub activity, turned into a developer profile",
    description:
      "Enter a GitHub username and get commit activity, languages and repository insights in one dashboard. Caching per username keeps it inside the unauthenticated API rate limit, and timezone handling stops commit streaks shifting depending on where the visitor is.",
    kind: "Independent project",
    year: "2026",
    role: "Design & development",
    stack: ["React", "Node.js", "Express", "GitHub API"],
    liveUrl: "https://commit-log.onrender.com/",
    sourceUrl: "https://github.com/Aryadeep2116/GIT_ANALYZER",
  },
  {
    id: "missing-link",
    name: "Missing-Link",
    tagline: "Marketing site for a web, e-commerce and AI services studio",
    description:
      "A responsive marketing site — services, positioning and contact flow — built and deployed on Vercel.",
    kind: "Independent build",
    year: "2026",
    role: "Design & development",
    stack: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://agency-missing-link.vercel.app",
  },
  {
    id: "egc-classes",
    name: "EGC Classes",
    tagline: "Site for a coaching institute in Lake Town, Kolkata",
    description:
      "Course and enquiry pages for a coaching institute — responsive layout, clear course sections and a contact path that works on a phone.",
    kind: "Site build",
    year: "2026",
    role: "Design & development",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aryadeep2116.github.io/EGC-Website/",
  },
  {
    id: "salon-demo",
    name: "Works of ART Hair Salon",
    tagline: "A salon site build",
    description:
      "A full-page build for a hair salon — services, gallery and booking call-to-action, built as a practice project to push layout and typography.",
    kind: "Demo build",
    year: "2026",
    role: "Design & development",
    stack: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://workofart-two.vercel.app",
  },
  {
    id: "portfolio",
    name: "This website",
    tagline: "A portfolio designed like a product",
    description:
      "The site you're reading — a design-system-driven portfolio with theming, accessibility, SEO and performance treated as features, not afterthoughts.",
    kind: "Personal product",
    year: "2026",
    role: "Design & development",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    sourceUrl: "https://github.com/Aryadeep2116/Portfolio",
  },
];

export const allProjects = [featuredProject, ...additionalProjects];
