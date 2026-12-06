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

export interface CertificationItem {
  name: string;
  issuer: string;
  code?: string;
  date: string;
  accent: "green" | "red";
  credentialUrl?: string;
}

export interface AutomationPillar {
  title: string;
  tag: string;
  description: string;
  bullets: string[];
  accent: "green" | "red";
}

export const PROFILE = {
  name: "Fahim Ahmad",
  handle: "devilarch",
  title: "Full-Stack (MERN/MEAN), AppSec & AI Systems Engineer",
  location: "Bangalore, Karnataka",
  phone: "+91 8084643539",
  email: "fahimahmad904@gmail.com",
  github: "https://github.com/devilarch",
  linkedin: "https://linkedin.com/in/fahim-ahmad-b8911621a",
  resumeUrl: "/Fahim_Ahmad_Resume.pdf",
  summary:
    "Backend & Full-Stack Engineer specializing in the MERN/MEAN stack, application security, and AI-assisted engineering. I build production REST APIs, integrate LLM chatbots, and author custom AI skills that automate repetitive engineering workloads and web/API pentesting.",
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
    value: "10",
    label: "Verified Certs",
    sub: "Microsoft, GitHub & Claude",
    accent: "red" as const,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Cognizant Pvt. Ltd.",
    role: "Software Developer (MERN / MEAN & AI Integration)",
    period: "Nov 2025 – Present",
    type: "full-time",
    highlights: [
      "Built and maintained REST API endpoints and CRUD modules in Node.js, Express.js, and MongoDB on assigned sprint tickets, passing senior engineer code reviews.",
      "Assisted in optimizing slow MongoDB search queries on assigned modules by adding indexes and refining filter projections during QA load checks.",
      "Built an internal AI chatbot integration POC and automated API sanity-check scripts with Node.js/Postman to speed up pre-release regression testing.",
    ],
    tags: ["MERN / MEAN", "Node.js", "Express.js", "MongoDB", "Redis", "AI Chatbot", "TypeScript"],
  },
  {
    company: "Hireanything Ltd.",
    role: "QA & Security Tester (Freelance)",
    period: "Jan 2025 – Nov 2025",
    type: "freelance",
    highlights: [
      "Executed end-to-end manual functional, UI, regression, and API testing across core user and admin flows; authored and maintained 200+ structured test cases.",
      "Uncovered and reported 30+ security vulnerabilities via manual API & web pentesting (IDOR, broken access control, auth bypasses), hardening production data handling.",
      "Logged 300+ defects with reproducible PoCs, severity ratings, and expected-vs-actual traces, cutting developer triage time across releases.",
    ],
    tags: ["Manual QA", "API Pentesting", "Burp Suite", "OWASP Top 10", "Postman", "RBAC / IDOR"],
  },
];

export const AUTOMATION_PILLARS: AutomationPillar[] = [
  {
    title: "Custom Agentic Skills & AI Engineering",
    tag: "AI WORKFLOWS",
    accent: "green",
    description:
      "I don't just prompt AI tools—I build reusable, deterministic skills across Claude Code, Codex, Antigravity, and Cursor to automate multi-step engineering workloads.",
    bullets: [
      "Authored custom agent skills that scaffold, test, and verify full-stack features and API contracts with consistent engineering standards.",
      "Hands-on across Claude Code, OpenAI Codex, Antigravity, Cursor, Opencode, and GitHub Copilot (certified GH-300 & GH-500).",
    ],
  },
  {
    title: "Automated Pentesting & PoC Generation",
    tag: "OFFENSIVE SECURITY",
    accent: "red",
    description:
      "Built custom security-automation skills that combine manual pentesting intuition with agentic recon to surface real bugs with minimal false negatives.",
    bullets: [
      "Automates endpoint enumeration, auth/IDOR fuzzing, and payload verification to produce submission-ready reports with verified PoCs.",
      "Grounded in real-world triage: 200+ valid vulnerabilities reported to NCIIPC and 30+ API security flaws patched in production.",
    ],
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
    id: "mern-mean",
    label: "MERN / MEAN Stack",
    accent: "green",
    items: ["MongoDB", "Express.js", "React", "Next.js", "Angular", "Node.js", "TypeScript", "REST APIs"],
  },
  {
    id: "security",
    label: "Security & Pentesting",
    accent: "red",
    items: [
      "Burp Suite",
      "Metasploit",
      "OWASP Top 10",
      "Web & API Pentesting",
      "IDOR / RBAC Audits",
      "Automated PoC Skills",
    ],
  },
  {
    id: "ai-tools",
    label: "AI Coding & Agents",
    accent: "green",
    items: [
      "Claude Code",
      "OpenAI Codex",
      "Antigravity",
      "Cursor",
      "Opencode",
      "GitHub Copilot",
      "Custom Agent Skills",
      "Azure AI & Chatbots",
    ],
  },
  {
    id: "qa-testing",
    label: "Manual & Automated QA",
    accent: "red",
    items: ["Manual UI & API Testing", "Test Case Design", "Regression Testing", "Postman", "Vitest", "Jira"],
  },
  {
    id: "databases",
    label: "Databases & Caching",
    accent: "green",
    items: ["MongoDB", "PostgreSQL", "Supabase", "Redis", "BullMQ"],
  },
  {
    id: "languages",
    label: "Languages & Cloud",
    accent: "green",
    items: ["JavaScript", "TypeScript", "C++", "Java", "Azure", "Git", "Razorpay", "Cloudinary"],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science",
  institution: "Amity University Patna",
  period: "Oct 2021 – Jun 2025",
  cgpa: "7.44",
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Microsoft Certified: Identity and Access Administrator Associate",
    issuer: "Microsoft",
    date: "Aug 28, 2026",
    accent: "red",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/identity-and-access-administrator?tab=credentials-tab",
  },
  {
    name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    date: "Aug 14, 2026",
    accent: "green",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/azure-ai-apps-and-agents-developer-associate?tab=credentials-tab",
  },
  {
    name: "GitHub Certified: Agentic AI Developer",
    issuer: "GitHub",
    code: "GH-500",
    date: "Aug 9, 2026",
    accent: "green",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/agentic-ai-developer?tab=credentials-tab",
  },
  {
    name: "Microsoft Certified: Security Operations Analyst Associate",
    issuer: "Microsoft",
    date: "Jul 31, 2026",
    accent: "red",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/security-operations-analyst?tab=credentials-tab",
  },
  {
    name: "Microsoft Certified: Cloud and AI Security Engineer Associate",
    issuer: "Microsoft",
    date: "Jul 27, 2026",
    accent: "red",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/cloud-and-ai-security-engineer-associate?tab=credentials-tab",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "Jul 4, 2026",
    accent: "green",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/azure-fundamentals?tab=credentials-tab",
  },
  {
    name: "GitHub Copilot",
    issuer: "GitHub",
    code: "GH-300",
    date: "Jun 18, 2026",
    accent: "green",
    credentialUrl:
      "https://learn.microsoft.com/en-us/users/ahmadfahimcognizant-7170/credentials/certification/github-copilot?tab=credentials-tab",
  },
  {
    name: "Claude Certified Developer Associate",
    issuer: "Anthropic",
    code: "CCDA",
    date: "Jun 2026",
    accent: "green",
  },
  {
    name: "Claude Certified Architect — Foundation",
    issuer: "Anthropic",
    code: "CCFA",
    date: "Jun 2026",
    accent: "green",
    credentialUrl: "https://verify.skilljar.com/c/atks42c7d9f5",
  },
  {
    name: "SAP Certified — SAP Generative AI Developer",
    issuer: "SAP",
    date: "Jun 2026",
    accent: "green",
    credentialUrl:
      "https://www.credly.com/badges/4389b687-b50c-4fca-aeab-df6bea862d74/public_url",
  },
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
