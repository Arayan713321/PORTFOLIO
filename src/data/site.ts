// All site content lives in this one file. Edit here; pages read from it.
// Anything marked TODO is a placeholder to fill in.
import zyroShot from "@/assets/sites/zyro-life.webp";
import nutriwishShot from "@/assets/sites/nutriwish.webp";
import maxenInShot from "@/assets/sites/maxen-india.webp";
import maxenUsShot from "@/assets/sites/maxen-usa.webp";
import loniqShot from "@/assets/sites/loniq.webp";
import hkpShot from "@/assets/sites/hkp-writes.webp";
import hendrixShot from "@/assets/sites/hendrix.webp";
import p2cShot from "@/assets/sites/p2c.webp";
import txhydShot from "@/assets/sites/txhyd.webp";
import hplcShot from "@/assets/sites/hplc-engineers.webp";
import truthBeautyShot from "@/assets/sites/truth-beauty.webp";
import yeboShot from "@/assets/sites/yebo.webp";
import syntrixShot from "@/assets/sites/syntrix-ai.webp";
import tarsShot from "@/assets/sites/tars-chat.webp";
import flutterShot from "@/assets/sites/flutter-projects.webp";

export const TODO = "TODO";

export const site = {
  name: "Arayan Kumar Shaw",
  firstName: "Arayan",
  restName: "Kumar Shaw",
  roles: ["Web Developer", "Software Developer", "AI Application Developer (in progress)"],
  headline: "Web Developer | Software Developer | AI Application Developer (in progress)",
  tagline: "Shopify and web developer building toward AI applications.",
  email: "arayan713321@gmail.com",
  siteUrl: "https://arayan-kumar-shaw.vercel.app",
  ogImage: "https://arayan-kumar-shaw.vercel.app/og-image.png",
  resumeUrl: "/Arayan_Kumar_Shaw_Resume.pdf",
  resumeFilename: "Arayan_Kumar_Shaw_Resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/arayan-kumar-shaw-4619551a0/",
    github: "https://github.com/Arayan713321",
    previousPortfolio: "https://arayan-kumar-shaw.vercel.app/",
    instagram: "https://www.instagram.com/ix_my_fumes/",
    facebook: "https://www.facebook.com/r.y.n.7526",
    // WhatsApp number 9064508660, with India's +91 country code
    whatsapp: "https://wa.me/919064508660",
  },
  whatsappDisplay: "+91 90645 08660",
} as const;

// A site without a url is listed by name only; `status` says why.
// `thumb` is a picture of the live site, shown as its thumbnail.
export type SiteLink = {
  name: string;
  url: string | null;
  category: string;
  status?: string;
  thumb?: string;
};

export type JourneyIcon = "study" | "mobile" | "freelance" | "store" | "web" | "next";

export type Experience = {
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  note?: string;
  summary: string;
  icon: JourneyIcon;
  sites: SiteLink[];
};

// Newest first. Site names, categories and links come from the "My Work" document.
export const experience: Experience[] = [
  {
    company: "Freelance, YEBO Group",
    role: "Website Developer",
    // TODO: confirm exact YEBO Group project dates before final launch
    period: TODO,
    icon: "freelance",
    summary:
      "30+ page website built from a client-provided design (implementation only, not the visual design), including HubSpot-based details capture.",
    sites: [
      {
        name: "YEBO Group",
        url: "https://yebogroup.com",
        category: "Freelance build",
        thumb: yeboShot,
      },
    ],
  },
  {
    company: "UC Brand Labs",
    companyUrl: "https://ucbrandlabs.com",
    role: "Web Developer",
    period: "Jun 2026 to present",
    note: "Remote",
    icon: "web",
    summary:
      "Shopify and Liquid customisation, WordPress, custom sections, responsive pages, technical SEO and performance, blog/CMS work, client coordination, AI-assisted development.",
    sites: [
      {
        name: "Zyro Life",
        url: "https://getzyrolife.com",
        category: "Shopify · Liquid · HTML · CSS · JavaScript",
        thumb: zyroShot,
      },
      {
        name: "Nutriwish",
        url: "https://nutriwish.com",
        category: "Shopify",
        thumb: nutriwishShot,
      },
      {
        name: "Maxen India",
        url: "https://beamaxen.in",
        category: "Shopify · JavaScript",
        thumb: maxenInShot,
      },
      {
        name: "Maxen USA",
        url: "https://beamaxen.com",
        category: "Shopify · JavaScript",
        thumb: maxenUsShot,
      },
      {
        name: "Loniq",
        url: "https://loniqlife.com",
        category: "Shopify · JavaScript",
        thumb: loniqShot,
      },
      { name: "HKP Writes", url: "https://hkpwrites.com", category: "WordPress", thumb: hkpShot },
      {
        name: "Beyond Drama",
        url: null,
        category: "WordPress · Custom coding",
        status: "Link to be added",
      },
      {
        name: "Hendrix Pharmaceuticals",
        url: "https://hendrixpharma.com",
        category: "WordPress · Custom coding",
        thumb: hendrixShot,
      },
      {
        name: "P2C Constructions",
        url: "https://p2cconstruction.com",
        category: "WordPress · Custom coding",
        thumb: p2cShot,
      },
      {
        name: "TXHYD",
        url: "https://txhydllc.com",
        category: "WordPress · Custom coding",
        thumb: txhydShot,
      },
      {
        name: "HPLC Engineers",
        url: "https://hplcengineers.com",
        category: "WordPress · Custom coding",
        thumb: hplcShot,
      },
      // aurejewellery.com currently shows a "taking a pause" page (HTTP 503).
      {
        name: "Auré Jewellery",
        url: "https://aurejewellery.com",
        category: "WordPress · Custom",
        status: "Paused right now",
      },
      // lyve-india.myshopify.com currently shows a Shopify "Store unavailable" page.
      {
        name: "Lyve",
        url: "https://lyve-india.myshopify.com",
        category: "Shopify · JavaScript",
        status: "Store unavailable",
      },
    ],
  },
  {
    company: "Pure Cosmeceuticals",
    role: "Web Developer",
    period: "Oct 2025 to May 2026",
    icon: "store",
    summary:
      "Shopify 2.0 themes, Liquid, responsive storefronts, image optimisation and lazy loading.",
    sites: [
      {
        name: "Truth & Beauty",
        url: "https://www.trytruthandbeauty.com",
        category: "Shopify",
        thumb: truthBeautyShot,
      },
      // www.trylab91.com currently fails DNS resolution (ERR_NAME_NOT_RESOLVED).
      {
        name: "Lab91",
        url: "https://www.trylab91.com",
        category: "Shopify",
        status: "Currently offline",
      },
      // us.trytruthandbeauty.com currently shows a Shopify "Store unavailable" page.
      {
        name: "Truth & Beauty US",
        url: "https://us.trytruthandbeauty.com",
        category: "Shopify",
        status: "Store unavailable",
      },
    ],
  },
  {
    company: "Celebal Technologies (CSI)",
    role: "Mobile App Developer Intern",
    period: "May to Jul 2025",
    icon: "mobile",
    summary: "Flutter and React Native exposure, Firebase Auth, Firestore, Cloud Messaging.",
    sites: [],
  },
  {
    company: "Tamizhan Skills",
    role: "Flutter Developer Intern",
    period: "Jun 2025",
    icon: "mobile",
    summary: "Flutter apps, image-loading optimisation, async loading, cleaner architecture.",
    sites: [],
  },
];

export type ClientSite = {
  name: string;
  url: string | null;
  domain: string;
  via: string;
  category: string;
  thumb: string | null;
  status: string | null;
};

const domainOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const isFreelance = (job: Experience) => job.company.startsWith("Freelance");

// Employer sites first, freelance builds last.
export const clientSites: ClientSite[] = [
  ...experience.filter((job) => !isFreelance(job)),
  ...experience.filter(isFreelance),
].flatMap((job) =>
  job.sites.map((s) => ({
    name: s.name,
    url: s.url,
    domain: s.url ? domainOf(s.url) : (s.status ?? "Link to be added"),
    via: job.company,
    category: s.category,
    thumb: s.thumb ?? null,
    status: s.status ?? (s.url ? null : "Link to be added"),
  })),
);

export type ProjectIcon = "ai" | "chat" | "prototype" | "mobile";

export type Project = {
  slug: string;
  name: string;
  label?: string;
  kind: string;
  summary: string;
  features: string[];
  problem: string;
  myRole: string;
  stack: string[];
  links: { label: string; url: string }[];
  screenshots: string[];
  // Picture of the live project; projects without one show their icon instead.
  thumb?: string;
  icon: ProjectIcon;
  tone: "lime" | "peach" | "gold" | "ink";
};

export const projects: Project[] = [
  {
    slug: "syntrix-ai",
    name: "Syntrix AI",
    kind: "AI career copilot",
    summary: "AI career copilot.",
    features: [
      "Resume vs job-description matching",
      "Skill-gap checklists",
      "RAG career advisor",
      "Interview prep",
    ],
    problem:
      "Job seekers often get generic resume advice that ignores the target job description and missing skill signals.",
    myRole:
      "Built the Next.js and React frontend, Express API integration, Google OAuth sign-in, and RAG career advisor pipeline with OpenAI API and ChromaDB.",
    stack: ["Next.js", "React", "Express", "OpenAI API", "Google OAuth", "ChromaDB"],
    links: [
      { label: "Live site", url: "https://syntrix-ai-nu.vercel.app/" },
      { label: "Repository", url: "https://github.com/Arayan713321/Syntrix-AI" },
    ],
    screenshots: [syntrixShot],
    thumb: syntrixShot,
    icon: "ai",
    tone: "lime",
  },
  {
    slug: "tars-chat",
    name: "TARS Chat",
    kind: "Web chat app",
    summary: "Web chat app.",
    features: [],
    // TODO: verify — GitHub CHAT-APPLICATION repo description lists Next.js, TypeScript, Convex, and Clerk
    problem:
      "Browser messaging workflows need instant message updates and clean thread state instead of manual page reloads.",
    myRole:
      "Developed the React chat interface and Node.js backend integration and deployed the app on Vercel.",
    stack: ["React", "Node.js", "Vercel"],
    links: [
      { label: "Live site", url: "https://chat-application-rho-jet.vercel.app/" },
      { label: "Repository", url: "https://github.com/Arayan713321/CHAT-APPLICATION" },
    ],
    screenshots: [tarsShot],
    thumb: tarsShot,
    icon: "chat",
    tone: "peach",
  },
  {
    slug: "promptlens",
    name: "PromptLens",
    label: "Prototype",
    kind: "AI SaaS prototype",
    summary: "AI SaaS prototype.",
    features: [],
    problem:
      "Comparing prompt revisions manually makes it difficult to inspect changes across iterations systematically.",
    myRole:
      "Built an early SaaS prototype using Next.js, Prisma, Neon PostgreSQL, and Clerk to test prompt evaluation workflows.",
    stack: ["Next.js", "Prisma", "Neon PostgreSQL", "Clerk"],
    links: [],
    screenshots: [],
    icon: "prototype",
    tone: "gold",
  },
  {
    slug: "flutter-apps",
    name: "Flutter apps",
    kind: "Mobile projects",
    summary: "Album Manager and Task Manager (mobile projects).",
    features: ["Album Manager", "Task Manager"],
    problem:
      "Utility mobile apps become hard to maintain when UI widgets, async media loading, and local state are tightly coupled.",
    myRole:
      "Built the Album Manager and Task Manager apps in Flutter and Dart with clean separation of UI and data responsibilities.",
    stack: ["Flutter", "Dart"],
    links: [{ label: "Repository", url: "https://github.com/Arayan713321/Flutter-Projects" }],
    screenshots: [flutterShot],
    thumb: flutterShot,
    icon: "mobile",
    tone: "ink",
  },
  {
    slug: "harry-potter-app",
    name: "Harry Potter App",
    kind: "React Native app",
    summary: "React Native mobile app.",
    features: [],
    problem:
      "Exploring cross-platform mobile UI patterns, navigation, and API-driven lists outside Flutter.",
    myRole: "Built and published the React Native mobile application repository.",
    stack: ["React Native"],
    links: [{ label: "Repository", url: "https://github.com/Arayan713321/React-Native" }],
    screenshots: [],
    icon: "mobile",
    tone: "lime",
  },
];

export const education = {
  degree: "B.Tech Computer Science and Engineering",
  school: "University of Engineering and Management (UEM), Jaipur",
  period: "2022 to 2026",
  grade: "CGPA 7.5/10",
};

export type SkillIcon = "store" | "frontend" | "backend" | "mobile" | "ai" | "tools";

export const skillGroups: { icon: SkillIcon; title: string; items: string[] }[] = [
  {
    icon: "store",
    title: "Storefronts and CMS",
    items: ["Shopify", "Liquid", "WordPress", "Elementor"],
  },
  {
    icon: "frontend",
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    icon: "backend",
    title: "APIs and data",
    items: ["Node.js", "Express", "REST APIs", "Firebase", "PostgreSQL", "MongoDB"],
  },
  { icon: "mobile", title: "Mobile", items: ["Flutter", "React Native"] },
  { icon: "ai", title: "AI", items: ["OpenAI and Gemini APIs", "RAG"] },
  { icon: "tools", title: "Tools", items: ["Git", "GitHub", "Vercel"] },
];

export const skills = skillGroups.flatMap((g) => g.items);

export const certifications = [
  { name: "Google AI Essentials", date: "Jan 2025" },
  { name: "Anthropic AI Fluency Framework & Foundations", date: "Mar 2026" },
  { name: "AI Fluency for Students", date: "Mar 2026" },
  { name: "Intro to Agent Skills", date: "Mar 2026" },
];

// These are virtual job simulations, not certifications.
export const jobSimulations = ["Deloitte Australia", "AWS APAC"];

export const leadership = [
  "Lead Choreographer at Atrang Cultural Club (led 10+ people)",
  "Operations Coordinator at Speech Society",
  "Sports fest coordinator",
  "Table tennis winner",
  "Acehack 1.0, 2.0 and 3.0 participant",
];

// Drafted only from the facts above. TODO: replace with your own words.
export const story = [
  "I'm Arayan Kumar Shaw, a web developer. My day-to-day is Shopify and Liquid customisation, WordPress, custom sections and responsive pages for client storefronts.",
  "Before that I worked on mobile apps as an intern, with Flutter, React Native and Firebase. On the side I build AI applications such as Syntrix AI, an AI career copilot.",
  "I'm building toward AI applications, one shipped project at a time.",
];

export type SocialKey = "linkedin" | "github" | "instagram" | "facebook" | "whatsapp";

export const socials: { key: SocialKey; label: string; handle: string; url: string }[] = [
  { key: "linkedin", label: "LinkedIn", handle: "arayan-kumar-shaw", url: site.links.linkedin },
  { key: "github", label: "GitHub", handle: "Arayan713321", url: site.links.github },
  { key: "instagram", label: "Instagram", handle: "@ix_my_fumes", url: site.links.instagram },
  { key: "facebook", label: "Facebook", handle: "r.y.n.7526", url: site.links.facebook },
  { key: "whatsapp", label: "WhatsApp", handle: site.whatsappDisplay, url: site.links.whatsapp },
];

export type JourneyStep = {
  icon: JourneyIcon;
  period: string;
  title: string;
  companyUrl?: string | undefined;
  subtitle: string;
  text: string;
  sites: SiteLink[];
};

// The scroll story on the home page: professional work only, oldest first.
// Education has its own section.
export const journey: JourneyStep[] = [...experience].reverse().map((job) => ({
  icon: job.icon,
  period: job.period,
  title: job.company,
  companyUrl: job.companyUrl,
  subtitle: job.role,
  text: job.summary,
  sites: job.sites,
}));
