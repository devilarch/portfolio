export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: "full-time" | "freelance";
  highlights: string[];
  tags: string[];
}

export interface FeaturedProject {
  title: string;
  date: string;
  summary: string;
  stack: string[];
  highlights: string[];
  accent: "green" | "red";
  liveUrl?: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: "green" | "red";
  items: string[];
}

export const PROFILE = {
  name: "Fahim Ahmad",
  handle: "devilarch",
  title: "Backend Developer & Application Security Engineer",
  location: "Bangalore, Karnataka",
  phone: "+91 8084643539",
  email: "fahimahmad904@gmail.com",
  github: "https://github.com/devilarch",
  linkedin: "https://linkedin.com/in/fahim-ahmad-b8911621a",
  resumeUrl: "/Fahim_Ahmad_Resume.pdf",
  summary:
    "Backend developer with 1 year of professional experience building and maintaining enterprise applications, with a strong focus on application security and backend engineering. Experienced in Node.js/Express, Java/Spring Boot, REST APIs, authentication, authorization, Redis and MongoDB, with hands-on web and API penetration testing experience.",
};

export const METRICS = [
  {
    value: "200+",
    label: "Valid Vulnerabilities",
    sub: "Reported to NCIIPC",
    accent: "red" as const,
  },
  {
    value: "Top 4%",
    label: "TryHackMe Rank",
    sub: "Offensive & Web Security",
    accent: "green" as const,
  },
  {
    value: "500+",
    label: "LeetCode Solved",
    sub: "DSA & Algorithms",
    accent: "green" as const,
  },
  {
    value: "30+",
    label: "API Vulns Patched",
    sub: "300+ Defects Triaged",
    accent: "red" as const,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Cognizant Pvt. Ltd.",
    role: "Programmer Analyst Trainee",
    period: "Nov 2025 – Present",
    type: "full-time",
    highlights: [
      "Develop and maintain features on the SAP Commerce Cloud (Hybris) platform, working daily with ImpEx, FlexibleSearch, HAC, and Backoffice for catalog and storefront workflows.",
      "Built a custom storefront end-to-end during platform implementation, applying Java and Spring Boot fundamentals to backend service development.",
      "Collaborate in an enterprise team environment using Git and Jira to deliver and track day-to-day platform tasks.",
    ],
    tags: ["Java", "Spring Boot", "SAP Commerce Cloud", "ImpEx", "FlexibleSearch", "Jira"],
  },
  {
    company: "Hireanything Ltd.",
    role: "QA & Security Tester (Freelance)",
    period: "Jan 2025 – Nov 2025",
    type: "freelance",
    highlights: [
      "Performed functional, UI, and API testing across core application flows; authored and documented 200+ test cases.",
      "Identified and reported 30+ security vulnerabilities through manual API testing, including access-control and authentication weaknesses, strengthening the application's data handling.",
      "Logged 300+ defects with detailed reproduction steps, severity classification, and expected-vs-actual documentation, accelerating developer triage.",
    ],
    tags: ["API Pentesting", "Burp Suite", "OWASP Top 10", "Postman", "RBAC / IDOR"],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "Bangalore Street Food",
    date: "Dec 2026",
    summary:
      "Full-stack geospatial street food discovery platform for Bangalore with interactive Leaflet maps, community submissions, and role-based moderation.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Leaflet", "Vitest"],
    highlights: [
      "Built an interactive Leaflet map explorer (MapScreen) with dedicated place pages, community spot submissions (/add), and dynamic OpenGraph/sitemap SEO.",
      "Implemented Supabase SSR authentication, PostgreSQL migrations, and an /admin moderation workflow with super-admin RBAC seeding.",
      "Added automated Vitest unit/component suites alongside database, mobile-readiness, and launch verification scripts.",
    ],
    accent: "green",
    liveUrl: "https://banglorestreetfood.vercel.app",
  },
  {
    title: "Resilient Notification Queue",
    date: "Dec 2025",
    summary:
      "Fault-tolerant asynchronous job-processing engine with global rate-limiting, configurable retries, and an abuse-prevention layer.",
    stack: ["Node.js", "Express.js", "BullMQ", "Redis", "MongoDB"],
    highlights: [
      "Engineered parallel job execution with BullMQ and Redis, global rate-limiting, and configurable retry policies.",
      "Designed a real-time admin control panel for toggling services and monitoring system and provider health.",
      "Built an abuse-prevention layer with RBAC, JWT auth, and a Redis-cached \"Safe Numbers\" allow/deny system to block spam.",
    ],
    accent: "red",
    liveUrl: "https://otp-lkxs.onrender.com/",
  },
  {
    title: "LogicAI Backend",
    date: "Mar 2025",
    summary:
      "Production-grade modular backend powering AI chat, document uploads, subscriptions, and role-based access control.",
    stack: ["Node.js", "Express.js", "Redis", "MongoDB", "Razorpay", "Cloudinary"],
    highlights: [
      "Implemented JWT-based authentication and role-based access control securing both user and admin endpoints.",
      "Built modular APIs for authentication, chat, document uploads, payments, and admin operations.",
      "Added Redis caching for frequently accessed subscription/user data and integrated Razorpay & Cloudinary.",
    ],
    accent: "green",
  },
  {
    title: "BSEFCL Application Portal",
    date: "Jan 2025",
    summary:
      "High-performance, zero-CLS Next.js portal with SWR request deduplication and adaptive mobile-first data layouts.",
    stack: ["Next.js", "Node.js", "Express.js", "SWR", "Tailwind CSS"],
    highlights: [
      "Drastically reduced API latency by integrating SWR client-side caching for request deduplication.",
      "Engineered zero-CLS UX using React Suspense lazy-loading boundaries paired with custom animated UI skeletons.",
      "Designed a responsive mobile-first interface with dynamic dark mode and adaptive table-to-card transforms.",
    ],
    accent: "green",
    liveUrl: "https://bsefcl.vercel.app/",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "security",
    label: "Security & Testing",
    accent: "red",
    items: ["Burp Suite", "Metasploit", "Postman", "OWASP Top 10", "Web & API Pentesting"],
  },
  {
    id: "backend",
    label: "Backend & Frameworks",
    accent: "green",
    items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "BullMQ"],
  },
  {
    id: "languages",
    label: "Languages",
    accent: "green",
    items: ["C++", "Java", "JavaScript", "TypeScript"],
  },
  {
    id: "databases",
    label: "Databases & Caching",
    accent: "green",
    items: ["MongoDB", "Redis", "PostgreSQL"],
  },
  {
    id: "cloud",
    label: "Cloud & Integrations",
    accent: "red",
    items: ["SAP Commerce Cloud (Hybris)", "Cloudinary", "Razorpay"],
  },
  {
    id: "ai-tools",
    label: "AI & Dev Tools",
    accent: "green",
    items: [
      "Azure AI",
      "Generative AI",
      "Agentic AI",
      "GitHub Copilot",
      "Claude",
      "Git",
      "Jira",
      "Cursor",
      "Claude Code",
      "Antigravity",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science",
  institution: "Amity University Patna",
  period: "Oct 2021 – Jun 2025",
  cgpa: "7.44",
};

export const CERTIFICATIONS = [
  { name: "GitHub Agentic AI Developer", date: "August 2026" },
  { name: "Security Operations Analyst Associate", date: "July 2026" },
  { name: "Cloud and AI Security Engineer Associate", date: "July 2026" },
  { name: "GitHub Copilot", date: "June 2026" },
  { name: "Claude Certified Architect - Foundation", date: "June 2026" },
  { name: "SAP Certified - SAP Generative AI Developer", date: "June 2026" },
];

export const ACHIEVEMENTS = [
  "Reported 200+ valid vulnerabilities to NCIIPC (National Critical Information Infrastructure Protection Centre).",
  "Ranked in the top 4% on TryHackMe, a hands-on cybersecurity learning platform.",
  "Solved 500+ algorithmic problems on LeetCode.",
  "Won First Place in College Hackathon.",
];

export const CURATED_REPO_NAMES = [
  "banglorestreetfood",
  "bunny-eq",
  "wedding-wheels-co",
  "ImaGen",
  "gpt-clone",
  "code-bin",
  "drcc-live",
] as const;

export const INITIAL_GITHUB_REPOS: GitHubRepo[] = [
  {
    name: "banglorestreetfood",
    description:
      "Full-stack Bangalore street food map & discovery platform built with Next.js 16, Supabase, PostgreSQL, and Leaflet.",
    html_url: "https://github.com/devilarch/banglorestreetfood",
    homepage: "https://banglorestreetfood.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-04T21:07:39Z",
    fork: false,
  },
  {
    name: "bunny-eq",
    description:
      "Read and write the 5-band EQ and mic gain on the Tanchjim Bunny Type-C DSP, from a CLI or the browser (WebHID).",
    html_url: "https://github.com/devilarch/bunny-eq",
    homepage: "https://bunny-eq-web.vercel.app",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-11-02T17:26:54Z",
    fork: false,
  },
  {
    name: "wedding-wheels-co",
    description: "TypeScript web application for luxury wedding transport & fleet booking.",
    html_url: "https://github.com/devilarch/wedding-wheels-co",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-11-28T08:53:30Z",
    fork: false,
  },
  {
    name: "ImaGen",
    description: "AI image generation studio built with TypeScript and deployed on Vercel.",
    html_url: "https://github.com/devilarch/ImaGen",
    homepage: "https://ima-gen-pearl.vercel.app",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2025-08-29T00:00:00Z",
    fork: false,
  },
  {
    name: "gpt-clone",
    description: "Full-stack AI chat app built with Next.js, shadcn, Prisma, Clerk, and Neon DB.",
    html_url: "https://github.com/devilarch/gpt-clone",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-07-18T00:00:00Z",
    fork: false,
  },
  {
    name: "code-bin",
    description: "Fast code snippet & paste sharing web app deployed on Vercel.",
    html_url: "https://github.com/devilarch/code-bin",
    homepage: "https://code-bin-nine.vercel.app",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-08-30T07:32:40Z",
    fork: false,
  },
  {
    name: "drcc-live",
    description: "Live DRCC status and tracking web tool.",
    html_url: "https://github.com/devilarch/drcc-live",
    homepage: null,
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: "2026-06-16T09:57:59Z",
    fork: false,
  },
];
