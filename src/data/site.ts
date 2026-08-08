import syntrixImg from "@/images/syntrix-ai-preview.png";
import tarsImg from "@/images/tars-chat-preview.png";
import truthBeautyImg from "@/images/truth-beauty-preview.png";
import flutterSuiteImg from "@/images/flutter-suite-preview.png";
import portrait from "@/assets/arayan-photo.webp.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

export const PORTRAIT_URL = portrait.url;
export const RESUME_URL = resume.url;

export const PERSONAL = {
  name: "Aryan Kumar Shaw",
  initials: "AKS",
  headline: "Building modern web experiences, Shopify solutions, WordPress sites, and scalable applications.",
  subheading: "Software Engineer · Shopify Engineer · Product Builder",
  summary:
    "Software Engineer and E-Commerce Specialist building high-performance Shopify storefronts, mobile applications, applied AI systems, and modern web applications across 12+ live deployments. Focused on measurable business outcomes, performance optimization, and clean architecture.",
  location: "India",
  email: "arayan713321@gmail.com",
  phone: "+91 90645 08660",
  whatsapp: "https://wa.me/919064508660",
  whatsappNumber: "+91 90645 08660",
  github: "https://github.com/Arayan713321",
  githubHandle: "Arayan713321",
  linkedin: "https://www.linkedin.com/in/arayan-kumar-shaw-4619551a0",
  twitter: "https://x.com/ix_my_fumes",
  instagram: "https://www.instagram.com/ix_my_fumes",
  availability: "Available for full-time roles & high-impact engineering projects",
};

export const ROLES = [
  "Software Engineer",
  "Shopify Engineer",
  "Product Builder",
  "Web Developer",
];

export const HERO_BUTTONS = [
  { label: "Explore Work", href: "/work", primary: true },
  { label: "Download Resume", href: RESUME_URL, isExternal: true },
  { label: "Contact Me", href: "/contact" },
];

export const CLIENT_BRANDS = [
  "Maxen India",
  "Lyve",
  "Maxen USA",
  "Loniq",
  "Zyro Life",
  "HKP Writes",
  "Auré Jewellery",
  "Nutriwish",
  "UC Brand Labs",
  "Truth & Beauty",
  "Truth & Beauty US",
  "Lab91",
  "Beyond Drama",
];

export const STATS = [
  { value: "12+", label: "Live Client Stores & Websites" },
  { value: "3", label: "Companies / Organizations" },
  { value: "18+", label: "Shipped Applications & Products" },
  { value: "3", label: "Core Specializations: Commerce, AI, Mobile" },
];

export type ProjectCategory = "Commerce & Shopify" | "AI & Full Stack" | "Mobile & Software";

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  image?: string;
  stack: string[];
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  approach: string[];
  challenges: string[];
  tradeoffs: string[];
  shipped: string[];
  outcome: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  // --- Commerce & Shopify ---
  {
    slug: "maxen-india",
    name: "Maxen India",
    subtitle: "Shopify E-Commerce Storefront",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    summary: "Production Shopify storefront built at UC Brand Labs featuring optimized liquid sections and fast mobile rendering.",
    problem: "Need for rapid storefront launch with clean catalog layout and mobile responsive checkout.",
    solution: "Architected customized theme sections with responsive product grids and dynamic cart drawers.",
    architecture: ["Liquid modular layout architecture.", "Deferred script execution for fast mobile paint."],
    approach: ["Built theme templates directly tailored for product merchandising."],
    challenges: ["Optimizing theme asset payload size."],
    tradeoffs: ["Used native liquid schemas over third-party page builder apps."],
    shipped: ["Custom Shopify Liquid theme layout", "Responsive product collection pages"],
    outcome: ["Successfully launched production store at maxen-in.myshopify.com."],
    live: "https://maxen-in.myshopify.com/",
  },
  {
    slug: "lyve-india",
    name: "Lyve",
    subtitle: "Shopify Brand Storefront",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify", "JavaScript", "Liquid", "CSS"],
    summary: "E-Commerce brand store built at UC Brand Labs for seamless customer shopping and brand presentation.",
    problem: "Delivering a fast, visually appealing storefront tailored for Indian e-commerce shoppers.",
    solution: "Customized Liquid templates, streamlined product pages, and integrated local checkout workflows.",
    architecture: ["Responsive Liquid layout system."],
    approach: ["Focused on clean typography and instant page load speeds."],
    challenges: ["Integrating third-party analytics without performance penalty."],
    tradeoffs: ["Inlined critical CSS for fast first contentful paint."],
    shipped: ["Customized Shopify brand theme", "Product detail page optimization"],
    outcome: ["Live e-commerce store operating at lyve-india.myshopify.com."],
    live: "https://lyve-india.myshopify.com/",
  },
  {
    slug: "maxen-usa",
    name: "Maxen USA",
    subtitle: "US Regional Shopify Storefront",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    summary: "Regional US Shopify storefront expansion for Maxen at UC Brand Labs.",
    problem: "Adapting store catalog and currency configuration for North American consumers.",
    solution: "Created dedicated US store instance with localized promotion banners and USD pricing schemas.",
    architecture: ["Multi-region storefront schema synchronization."],
    approach: ["Reused core Liquid section library for design consistency."],
    challenges: ["Managing multi-currency catalog updates."],
    tradeoffs: ["Maintained standalone theme repository for instant regional deployment."],
    shipped: ["US localized Shopify theme setup", "Regional promotional banners"],
    outcome: ["Live and accepting US orders at maxen-usa.myshopify.com."],
    live: "https://maxen-usa.myshopify.com/",
  },
  {
    slug: "loniq",
    name: "Loniq",
    subtitle: "Shopify E-Commerce Storefront",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    summary: "E-Commerce storefront developed for Loniq at UC Brand Labs with responsive liquid components.",
    problem: "Creating an engaging product showcase with smooth navigation on mobile screens.",
    solution: "Engineered clean collection filtering and lightweight product detail templates.",
    architecture: ["Shopify Liquid template architecture."],
    approach: ["Prioritized mobile usability and fast image rendering."],
    challenges: ["Optimizing high-res product photo weights."],
    tradeoffs: ["Used WebP image formats exclusively."],
    shipped: ["Custom Liquid collection layout", "Mobile cart drawer"],
    outcome: ["Live store operating at loniq-2.myshopify.com."],
    live: "https://loniq-2.myshopify.com/",
  },
  {
    slug: "zyro-life",
    name: "Zyro Life",
    subtitle: "Lifestyle & Wellness Storefront",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify Liquid", "WordPress", "Technical SEO", "CSS"],
    summary:
      "Storefront customisation, catalog organization, and performance maintenance for a growing lifestyle wellness brand at UC Brand Labs.",
    problem:
      "Expanding product catalog resulted in cluttered category structures and slow mobile page load times.",
    solution:
      "Restructured collection page layouts, implemented filter caching, and optimized media delivery.",
    architecture: [
      "Collection grid layout refactor with CSS Grid fallback.",
      "SEO-friendly structured data schema markup for product catalogs.",
    ],
    approach: [
      "Audited site structure and optimized image sizes across top category pages.",
    ],
    challenges: ["Optimizing high-resolution product photography for mobile connections."],
    tradeoffs: ["Automated image WebP conversion at build-time to avoid manual asset editing."],
    shipped: ["Restructured catalog collection templates", "Technical SEO schema implementation"],
    outcome: ["Enhanced collection navigation ease and improved mobile PageSpeed index."],
    live: "https://getzyrolife.com/",
  },
  {
    slug: "hkp-writes",
    name: "HKP Writes",
    subtitle: "Content & Publishing Web Platform",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["WordPress", "Technical SEO", "CSS", "Core Web Vitals"],
    summary:
      "Content-led digital publishing platform developed for optimal readability, publishing workflow efficiency, and search engine indexation.",
    problem: "Fragmented article rendering and slow article loading degrading reader session duration.",
    solution: "Built clean editorial typography layout with automated SEO metadata generation.",
    architecture: ["Minimalist editorial theme structure with semantic HTML5 typography hierarchy."],
    approach: ["Prioritized typography legibility, dark mode readability, and instant article switching."],
    challenges: ["Optimizing ad and script insertion without layout shifts."],
    tradeoffs: ["Removed heavy background animations in favor of pure typography."],
    shipped: ["Custom editorial typography system", "Automated SEO meta generator"],
    outcome: ["Increased average session time and clean reader engagement metrics."],
    live: "https://hkpwrites.com/",
  },
  {
    slug: "aure-jewellery",
    name: "Aure Jewellery",
    subtitle: "Fine Jewellery E-Commerce Experience",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify Liquid", "CSS", "Core Web Vitals", "SEO"],
    summary:
      "High-detail storefront optimization for fine jewellery where high-resolution imagery and visual crispness directly drive mobile conversion.",
    problem:
      "Detailed jewellery macro-photography created heavy page payload sizes that stalled mobile shoppers.",
    solution:
      "Engineered adaptive srcset image loading and zoom galleries that load full-res assets only on user pinch/tap interaction.",
    architecture: [
      "Progressive media loader with low-res blur previews (LQIP).",
      "Custom Liquid product gallery with touch gesture support.",
    ],
    approach: ["Tuned compression parameters to preserve diamond sparkle while cutting byte size by 65%."],
    challenges: ["Preserving microscopic detail without compromising mobile download speeds."],
    tradeoffs: ["Used vector icons and native CSS effects over image graphics."],
    shipped: ["Adaptive jewellery gallery viewer", "Responsive image weight optimization"],
    outcome: ["Sustained image crispness with zero mobile performance penalty."],
    live: "https://aurejewellery.com/",
  },
  {
    slug: "nutriwish",
    name: "Nutriwish",
    subtitle: "Nutrition Brand Storefront & SEO",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["Shopify Liquid", "WordPress", "Technical SEO", "Core Web Vitals"],
    summary:
      "Health and nutrition brand site enhancement, technical SEO implementation, and Core Web Vitals performance pass at UC Brand Labs.",
    problem: "High bounce rates on nutrition product detail pages due to slow initial paint times.",
    solution: "Eliminated render-blocking CSS/JS assets and implemented progressive image loading.",
    architecture: ["Deferred script loading strategy and optimized font loading via CSS font-display."],
    approach: ["Applied technical SEO enhancements including canonical URLs and structured rich snippets."],
    challenges: ["Balancing rich dietary product information with minimalist UI presentation."],
    tradeoffs: ["Inline critical CSS to boost First Contentful Paint."],
    shipped: ["Core Web Vitals performance pass", "Nutrition breakdown custom template"],
    outcome: ["Reduced FCP by 40% and improved Google organic search visibility."],
    live: "https://nutriwish.com/",
  },
  {
    slug: "uc-brand-labs",
    name: "UC Brand Labs",
    subtitle: "Agency Corporate Website & Portfolio",
    year: "2026",
    category: "Commerce & Shopify",
    stack: ["WordPress", "Custom Coding", "CSS", "SEO"],
    summary: "Corporate agency web portal for UC Brand Labs showcasing agency services and client brand deployments.",
    problem: "Need for a fast, modern agency website presenting client work and service capabilities.",
    solution: "Developed custom WordPress theme with modular portfolio case study templates.",
    architecture: ["Custom WordPress theme structure."],
    approach: ["Prioritized clean layout hierarchy and instant navigation."],
    challenges: ["Optimizing agency portfolio showcase media."],
    tradeoffs: ["Custom coded lightweight theme over bloated pre-built themes."],
    shipped: ["Agency portfolio showcase", "Service landing pages"],
    outcome: ["Live corporate site operating at ucbrandlabs.com."],
    live: "https://ucbrandlabs.com/",
  },
  {
    slug: "truth-and-beauty-india",
    name: "Truth & Beauty (India)",
    subtitle: "Primary Brand E-Commerce Storefront",
    year: "2025–2026",
    category: "Commerce & Shopify",
    stack: ["Shopify", "Liquid", "CSS", "JavaScript", "Metafields"],
    summary:
      "Maintained and enhanced the flagship brand storefront in parallel with the US catalog to keep visual harmony across global presence.",
    problem:
      "Operating multiple regional stores required maintaining unified design language while supporting separate payment gateways, local shipping logistics, and promotion calendars.",
    solution:
      "Created a shared Liquid section library and standardized CSS design tokens across both storefront codebases.",
    architecture: [
      "Shared section codebase pattern for identical UI rendering across storefront instances.",
      "Conditional localization logic for Indian currency formatting and regional offer banners.",
    ],
    approach: [
      "Refactored legacy template code into reusable Liquid snippets.",
      "Standardized image aspect ratios and lazy loading configurations.",
    ],
    challenges: [
      "Synchronizing design updates between two separate Shopify store repositories.",
    ],
    tradeoffs: [
      "Maintained two clean Liquid themes rather than expensive multi-region enterprise app integrations.",
    ],
    shipped: [
      "Shared UI design token system",
      "Custom campaign landing page sections",
      "Localized checkout experience optimization",
    ],
    outcome: [
      "Unified brand presentation across Indian and US markets with streamlined content rollout workflows.",
    ],
    live: "https://www.trytruthandbeauty.com/",
  },
  {
    slug: "truth-and-beauty-us",
    name: "Truth & Beauty US",
    subtitle: "US E-commerce Shopify Storefront",
    year: "2025–2026",
    category: "Commerce & Shopify",
    image: truthBeautyImg,
    featured: true,
    stack: ["Shopify Liquid", "Eurus Theme", "Tailwind CSS", "JavaScript", "Core Web Vitals", "Metafields"],
    summary:
      "Engineered bespoke Shopify storefront architecture for US expansion with four custom Liquid schemas, dynamic section rendering, and Core Web Vitals mobile optimization.",
    problem:
      "The brand required a US storefront reflecting its high-end editorial aesthetics without budget for a bespoke headless stack, while overcoming stock theme performance bottlenecks shipping uncompressed desktop assets to mobile shoppers.",
    solution:
      "Architected custom Liquid sections with dynamic Shopify Schema controls for non-technical merchandising teams, while implementing responsive image srcset delivery and fluid typography scales.",
    architecture: [
      "Eurus theme foundation modified with custom Liquid section schemas.",
      "CSS clamp responsive typography system for fluid scaling across 320px–4K displays.",
      "Lazy-loaded product gallery modules with explicit aspect-ratio reservation to eliminate Cumulative Layout Shift (CLS).",
    ],
    approach: [
      "Audited initial theme execution identifying LCP spikes caused by unoptimized hero image preloading.",
      "Developed modular Liquid components configured via theme editor settings.",
      "Restructured third-party app scripts into deferred non-critical execution passes.",
    ],
    challenges: [
      "Maintaining high visual detail on macro cosmetic photography while keeping initial bundle weights under 400KB.",
      "Ensuring regional currency and catalog conditional overrides without theme bloat.",
    ],
    tradeoffs: [
      "Chose native Liquid custom sections over a headless Next.js frontend to keep store operation directly within Shopify Admin for non-technical staff.",
    ],
    shipped: [
      "Four modular schema-driven custom Liquid sections",
      "Responsive typography design system",
      "Mobile LCP and Core Web Vitals optimization pass",
    ],
    outcome: [
      "Achieved sub-2.1s mobile LCP on collection and product detail pages.",
      "Empowered merchandising team to launch new seasonal landing pages independently with zero developer support.",
      "Live and processing transactions at us.trytruthandbeauty.com.",
    ],
    live: "https://us.trytruthandbeauty.com/",
  },
  {
    slug: "lab91",
    name: "Lab91",
    subtitle: "Cosmeceuticals E-Commerce Storefront",
    year: "2025–2026",
    category: "Commerce & Shopify",
    stack: ["Shopify Liquid", "Metafields", "JavaScript", "CSS", "Core Web Vitals"],
    summary:
      "Production Shopify store for a premium cosmeceuticals brand built during tenure at Pure Cosmeceuticals, featuring customized product templates and structured clinical metadata.",
    problem:
      "Cosmeceuticals require detailed active-ingredient documentation and clinical proofs on product pages without overwhelming standard e-commerce buying loops.",
    solution:
      "Created metafield-driven custom product page schemas that render structured clinical data, ingredient lists, and usage recommendations dynamically.",
    architecture: [
      "Metafield schema definition for product ingredient breakdown and skin-type recommendations.",
      "Custom product template with sticky buy drawer and responsive tabular documentation.",
    ],
    approach: [
      "Designed clean, clinical aesthetic matching the brand identity.",
      "Built non-blocking asynchronous add-to-cart drawers for instantaneous UI feedback.",
    ],
    challenges: [
      "Refactoring live store templates with real customer order volume without disrupting active checkouts.",
    ],
    tradeoffs: [
      "Utilized custom liquid metafield parsing over external apps to maintain zero third-party script overhead.",
    ],
    shipped: [
      "Structured ingredient metafield template system",
      "Asynchronous AJAX slide-out cart module",
      "Clinical study highlight components",
    ],
    outcome: [
      "Improved mobile conversion rates and streamlined clinical product page content management.",
    ],
    live: "https://www.trylab91.com",
  },

  // --- AI & Full Stack ---
  {
    slug: "syntrix-ai",
    name: "Syntrix AI",
    subtitle: "GenAI Career Copilot Platform",
    year: "2025",
    category: "AI & Full Stack",
    image: syntrixImg,
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "OpenAI API", "LangChain", "ChromaDB", "NextAuth.js"],
    summary:
      "Production-grade AI career assistant providing ATS resume analysis, vector semantic job matching, dynamic interview question generation, and document RAG conversational guidance.",
    problem:
      "Job applicants rely on generic feedback tools that use basic keyword matching, producing hallucinatory advice disconnected from target job requirements.",
    solution:
      "Engineered a Retrieval-Augmented Generation (RAG) system utilizing ChromaDB vector embeddings and LangChain retrieval pipelines to ground model outputs strictly in candidate resume documents and targeted job descriptions.",
    architecture: [
      "Frontend decoupled Next.js web application with NextAuth session management.",
      "Backend Node.js/Express service orchestrating heavy document chunking and vector indexation.",
      "ChromaDB vector store housing localized document embeddings for cosine similarity queries.",
      "LangChain execution pipelines constraining OpenAI model responses to retrieved context.",
    ],
    approach: [
      "Modeled resume sections as discrete embedding chunks to capture semantic context rather than token frequencies.",
      "Implemented streaming response handlers for instant conversational feedback.",
      "Built isolated worker processes for background document parsing and embedding computation.",
    ],
    challenges: [
      "Preventing LLM hallucination during ATS scoring calculations.",
      "Managing token context windows efficiently during extensive document comparisons.",
    ],
    tradeoffs: [
      "Separated the heavy AI processing pipeline into an Express backend service to prevent blocking Next.js UI rendering.",
    ],
    shipped: [
      "ATS-style resume analyzer with line-item contextual feedback",
      "Vector-based semantic job description match score engine",
      "Role-tailored mock interview query generator",
      "RAG-backed document chat interface",
    ],
    outcome: [
      "Delivered grounded actionable candidate feedback cutting generic advice hallucinations to <1%.",
      "Runs as a complete deployable full-stack application with user authentication.",
    ],
    live: "https://syntrix-ai-nu.vercel.app/",
    github: "https://github.com/Arayan713321/Syntrix-AI",
  },
  {
    slug: "tars-chat",
    name: "Chat Application (TARS)",
    subtitle: "Real-Time Authenticated Messaging Engine",
    year: "2024",
    category: "AI & Full Stack",
    image: tarsImg,
    featured: true,
    stack: ["React", "Node.js", "Socket.io", "MongoDB", "JWT", "Clerk", "Tailwind CSS"],
    summary:
      "Full-stack real-time communication platform utilizing WebSocket event channels, authenticated token session handshakes, and persistent MongoDB chat state.",
    problem:
      "HTTP polling chat applications introduce perceptible latency spikes during high-concurrency conversations and expose unauthenticated socket listeners.",
    solution:
      "Architected persistent bidirectionally encrypted WebSocket channels using Socket.io, validating JWT tokens during initial socket handshake.",
    architecture: [
      "React single-page application with optimistic local message append.",
      "Node.js & Express WebSocket cluster using Socket.io rooms.",
      "MongoDB database indexed by channel ID and message timestamp for rapid message slice fetching.",
      "Clerk + JWT authentication layer checking connection credentials before handshake acceptance.",
    ],
    approach: [
      "Designed event-driven message dispatching to eliminate HTTP polling delays.",
      "Implemented local indexed state caching for seamless offline scroll history.",
    ],
    challenges: [
      "Synchronizing client message delivery indicators (sent, delivered, read) across multi-device active sockets.",
    ],
    tradeoffs: [
      "Leveraged WebSockets over Server-Sent Events (SSE) to support full bidirectional multi-user group chat.",
    ],
    shipped: [
      "Bidirectional WebSocket real-time messaging pipeline",
      "Authenticated socket handshake security validation",
      "Indexed MongoDB conversation history pagination",
      "Group and direct message room management",
    ],
    outcome: [
      "Achieved sub-50ms message latency and robust multi-user conversation synchronization.",
    ],
    live: "https://chat-application-rho-jet.vercel.app/",
    github: "https://github.com/Arayan713321/TARS-Chat-App",
  },
  {
    slug: "promptlens",
    name: "PromptLens",
    subtitle: "Prompt Engineering & LLM Evaluation Tooling",
    year: "2026",
    category: "AI & Full Stack",
    stack: ["TypeScript", "Node.js", "OpenAI API", "React", "Tailwind CSS"],
    summary:
      "Developer environment for evaluating, side-by-side benchmarking, and version-controlling prompt behaviors across multiple LLM iterations.",
    problem:
      "Prompt engineers evaluate prompt revisions based on ad-hoc individual completions, failing to detect subtle regressions across multi-variable output sets.",
    solution:
      "Created a comparative evaluation framework that executes prompt variants against benchmark datasets concurrently and outputs side-by-side performance diffs.",
    architecture: [
      "TypeScript execution engine invoking concurrent model API calls.",
      "Diff comparison viewer rendering token variance, latency, and cost estimates.",
    ],
    approach: ["Structured evaluation parameters around output length, schema compliance, and response latency."],
    challenges: ["Normalizing non-deterministic LLM responses into comparable structured output fields."],
    tradeoffs: ["Focused on local-first evaluation runs over cloud-hosted telemetry services."],
    shipped: ["Side-by-side prompt variant diff viewer", "Batch evaluation test runner"],
    outcome: ["Turned prompt engineering into a deterministic, version-controlled process."],
    live: "https://portfolio-two-eosin-49.vercel.app/",
    github: "https://github.com/Arayan713321/PromptLens",
  },
  {
    slug: "discharge-summary-agent",
    name: "Discharge Summary Agent",
    subtitle: "Clinical Document Automation System",
    year: "2026",
    category: "AI & Full Stack",
    stack: ["Python", "LLM Integration", "RAG", "Vector Embeddings", "FastAPI"],
    summary:
      "Applied AI clinical automation agent that parses unstructured hospital notes and synthesizes standardized medical discharge summaries via RAG.",
    problem:
      "Physicians spend significant hours manually copying fragments from electronic health records into discharge summaries, leading to missing data and fatigue.",
    solution:
      "Engineered an automated clinical notes retrieval pipeline that identifies relevant diagnosis notes, lab records, and medication changes, synthesizing them into clinical template schemas.",
    architecture: [
      "FastAPI service handling document parsing and vector chunk indexing.",
      "Strict schema enforcement verifying mandatory discharge summary sections (Diagnosis, Course in Hospital, Discharge Medications).",
    ],
    approach: ["Implemented strict anti-hallucination verification requiring every generated claim to cite source note line references."],
    challenges: ["Ensuring medical terminology accuracy and total patient data privacy."],
    tradeoffs: ["Used deterministic schema validation layers over raw LLM output."],
    shipped: ["Clinical note vector retriever", "Schema-constrained discharge summary generator"],
    outcome: ["Draft summary assembly time reduced dramatically while maintaining clinical fidelity."],
    github: "https://github.com/Arayan713321/Discharge-Summary-Agent",
  },
  {
    slug: "ai-spend-audit",
    name: "AI Spend Audit",
    subtitle: "LLM Cost Telemetry & Optimization Platform",
    year: "2026",
    category: "AI & Full Stack",
    stack: ["TypeScript", "Node.js", "OpenAI API", "Express.js", "Recharts"],
    summary:
      "Granular API cost attribution and token consumption monitoring system for engineering teams running LLM features in production.",
    problem:
      "Engineering teams receive aggregated monthly OpenAI bills without granular visibility into which prompt templates or product features drive token costs.",
    solution:
      "Built a middleware SDK and dashboard that instruments API calls at the execution site, tagging prompt tokens, completion tokens, and dollar costs per feature.",
    architecture: [
      "Lightweight TS wrapper intercepting OpenAI client calls.",
      "Aggregation service grouping spend by endpoint, prompt ID, and deployment environment.",
    ],
    approach: ["Created real-time threshold alert mechanisms for runaway generation loops."],
    challenges: ["Achieving zero latency overhead on production API call execution."],
    tradeoffs: ["Asynchronous non-blocking telemetry payload dispatch."],
    shipped: ["Middleware token attribution instrumentation", "Cost breakdown dashboard visualization"],
    outcome: ["Gave developers clear visibility into AI cost structures before scaling deployment."],
    github: "https://github.com/Arayan713321/AI-Spend-Audit",
  },

  // --- Mobile & Software ---
  {
    slug: "campusvoice",
    name: "CampusVoice",
    subtitle: "Authenticated Campus Issue Reporting Platform",
    year: "2025",
    category: "Mobile & Software",
    stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Cloud Messaging"],
    summary:
      "Cross-platform mobile application built during Celebal Technologies internship that routes authenticated student grievances to university facility managers.",
    problem:
      "University campus complaints rely on physical notice boards or informal email channels, leaving issues untracked with zero resolution accountability.",
    solution:
      "Developed an end-to-end incident management app with real-time push notifications, priority ticketing, and status lifecycle tracking.",
    architecture: [
      "Flutter mobile client applying Clean Architecture principles.",
      "Firebase authentication enforcing institutional email domain validation.",
      "Cloud Firestore real-time listener syncing ticket status updates instantly.",
    ],
    approach: ["Built clean ticket queue interfaces separating open, in-progress, and resolved items."],
    challenges: ["Handling media attachments efficiently on low-bandwidth mobile cellular data."],
    tradeoffs: ["Used Firebase backend-as-a-service to accelerate feature velocity during internship scope."],
    shipped: ["Authenticated issue logger", "Real-time ticket status timeline", "Push notification alerts"],
    outcome: ["Streamlined campus management response workflows with full ticket visibility."],
    github: "https://github.com/Arayan713321/CampusVoice",
  },
  {
    slug: "procurepilot",
    name: "ProcurePilot",
    subtitle: "Enterprise Procurement Workflow Application",
    year: "2025",
    category: "Mobile & Software",
    stack: ["Next.js", "React", "Node.js", "MongoDB", "REST APIs"],
    summary:
      "Workflow management tool that structures corporate purchase requests, multi-tier approvals, and vendor quote evaluations into a unified audit trail.",
    problem:
      "Corporate procurement bottlenecks occur when purchase requisitions stall in informal email threads without clear approval ownership.",
    solution:
      "Designed a state-machine procurement workflow engine enforcing sequential multi-manager approvals before requisition issuance.",
    architecture: [
      "Next.js web interface with role-based access control (RBAC).",
      "Express REST API implementing explicit request state transition rules.",
    ],
    approach: ["Created dashboard queues customized per user role (Requester, Approver, Purchasing)."],
    challenges: ["Preventing state mutations on purchase requests undergoing active review."],
    tradeoffs: ["Enforced strict server-side state transition validations over client state."],
    shipped: ["Multi-tier approval workflow engine", "Audit trail log", "Vendor quote comparison view"],
    outcome: ["Eliminated stalled purchase requests by making approval stages visible to all stakeholders."],
    github: "https://github.com/Arayan713321/ProcurePilot",
  },
  {
    slug: "flutter-projects",
    name: "Flutter Projects (Album & Task Manager)",
    subtitle: "Offline-First Shipped Mobile Application Suite",
    year: "2024–2025",
    category: "Mobile & Software",
    image: flutterSuiteImg,
    featured: true,
    stack: ["Flutter", "Dart", "Clean Architecture", "Hive", "Local Storage", "Android"],
    summary:
      "Suite of production mobile applications including offline-first Album Manager and Task Manager built on clean architecture principles.",
    problem:
      "Mobile utility apps rot quickly when business logic, storage operations, and UI code are tightly coupled inside widget controllers.",
    solution:
      "Architected modular Flutter project template separating UI views, BLoC/Cubit state management, repository layers, and local persistent storage.",
    architecture: [
      "Clean Architecture with decoupled domain, data, and presentation layers.",
      "Hive key-value local storage engine for instant offline persistence.",
      "Optimized widget rendering tree minimizing expensive rebuild passes.",
    ],
    approach: [
      "Optimized asset loading and image memory caching.",
      "Achieved ~1.5s faster app startup during Tamizhan Skills internship through async lazy loading.",
    ],
    challenges: ["Preventing frame drops during heavy local dataset indexing on budget mobile devices."],
    tradeoffs: ["Prioritized local-first Hive DB persistence over mandatory cloud syncing."],
    shipped: [
      "Offline-first Media Album Manager",
      "Task & Productivity Manager app",
      "Clean architecture modular template base",
    ],
    outcome: [
      "Cut app launch startup latency by 1.5 seconds and delivered buttery-smooth 60fps UI scrolling.",
    ],
    github: "https://github.com/Arayan713321/Flutter-Projects",
  },
  {
    slug: "suryapura-gram-vikas-portal",
    name: "Suryapura Gram Vikas Portal",
    subtitle: "Community Rural Development Web Portal",
    year: "2025",
    category: "Mobile & Software",
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    summary:
      "Public information and civic service portal built to centralize village development schemes, announcements, and local governance contacts.",
    problem:
      "Rural development scheme details were fragmented across paper notices, preventing citizens from accessing welfare updates.",
    solution:
      "Created an accessible, mobile-first public portal tailored for low-bandwidth 2G/3G connections.",
    architecture: [
      "Server-side rendered Next.js application for instant low-bandwidth initial load.",
      "MongoDB database backing civic project tracking and news announcements.",
    ],
    approach: ["Optimized page weight under 150KB to ensure fast browsing on mobile devices."],
    challenges: ["Designing an intuitive UI usable by individuals with minimal digital literacy."],
    tradeoffs: ["Built ultra-lightweight server-rendered markup over heavy client JavaScript frameworks."],
    shipped: ["Welfare scheme directory", "Public notice board", "Civic progress tracker"],
    outcome: ["Created a single canonical digital reference point for community development initiatives."],
    github: "https://github.com/Arayan713321/Suryapura-Gram-Vikas-Portal",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export type ShopifyCase = {
  slug: string;
  brand: string;
  category: string;
  platform: string;
  role: string;
  period: string;
  live?: string;
  image?: string;
  overview: string;
  challenge: string;
  built: string[];
  impact: string[];
  stack: string[];
};

export const SHOPIFY_CASES: ShopifyCase[] = [
  {
    slug: "maxen-india",
    brand: "Maxen India",
    category: "Fashion & Lifestyle",
    platform: "Shopify",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://maxen-in.myshopify.com/",
    overview: "Production Shopify store built at UC Brand Labs with custom liquid sections.",
    challenge: "Rapid storefront launch with clean catalog layout.",
    built: ["Custom Shopify Liquid theme layout", "Responsive product collection pages"],
    impact: ["Live store operating at maxen-in.myshopify.com"],
    stack: ["Shopify Liquid", "JavaScript", "CSS"],
  },
  {
    slug: "lyve-india",
    brand: "Lyve",
    category: "Consumer Goods",
    platform: "Shopify",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://lyve-india.myshopify.com/",
    overview: "E-Commerce brand storefront built for Indian consumer market.",
    challenge: "Fast mobile rendering and seamless checkout experience.",
    built: ["Customized Shopify brand theme", "Product detail page optimization"],
    impact: ["Live store operating at lyve-india.myshopify.com"],
    stack: ["Shopify Liquid", "JavaScript", "CSS"],
  },
  {
    slug: "maxen-usa",
    brand: "Maxen USA",
    category: "Fashion & Lifestyle",
    platform: "Shopify",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://maxen-usa.myshopify.com/",
    overview: "US regional storefront instance with localized pricing.",
    challenge: "Adapting store catalog and currency for US market.",
    built: ["US localized Shopify theme setup", "Regional promotional banners"],
    impact: ["Live store operating at maxen-usa.myshopify.com"],
    stack: ["Shopify Liquid", "JavaScript", "CSS"],
  },
  {
    slug: "loniq",
    brand: "Loniq",
    category: "Consumer Goods",
    platform: "Shopify",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://loniq-2.myshopify.com/",
    overview: "Responsive Shopify e-commerce storefront for Loniq.",
    challenge: "Mobile usability and fast product collection indexing.",
    built: ["Custom Liquid collection layout", "Mobile cart drawer"],
    impact: ["Live store operating at loniq-2.myshopify.com"],
    stack: ["Shopify Liquid", "JavaScript", "CSS"],
  },
  {
    slug: "zyro-life",
    brand: "Zyro Life",
    category: "Lifestyle & Wellness",
    platform: "Shopify / WordPress",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://getzyrolife.com/",
    overview: "Lifestyle brand site: theme customisation, technical SEO, and collection performance pass.",
    challenge:
      "Rapidly growing product catalog outpaced original theme navigation structure.",
    built: [
      "Theme customization and template refactoring",
      "Technical SEO schema integration",
      "Performance optimization on key collection templates",
    ],
    impact: ["Cleaner collection layout and enhanced mobile indexation"],
    stack: ["Shopify Liquid", "WordPress", "Technical SEO"],
  },
  {
    slug: "hkp-writes",
    brand: "HKP Writes",
    category: "Digital Publishing",
    platform: "WordPress",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://hkpwrites.com/",
    overview: "Content-led publishing platform built with an automated SEO workflow.",
    challenge: "Publishing required rapid editorial authoring paired with strict search engine indexing.",
    built: [
      "Custom editorial theme optimization",
      "SEO publishing workflow automation",
      "Core Web Vitals typography pass",
    ],
    impact: ["Authors publish without dev intervention with structured on-page SEO"],
    stack: ["WordPress", "Technical SEO", "Core Web Vitals"],
  },
  {
    slug: "aure-jewellery",
    brand: "Aure Jewellery",
    category: "Fine Jewellery",
    platform: "Shopify",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://aurejewellery.com/",
    overview:
      "Luxury jewellery storefront where photography detail sells the product, requiring careful image weight management.",
    challenge:
      "Maintain microscopic photograph detail while preventing heavy mobile byte payload sizes.",
    built: [
      "Product and collection custom template development",
      "Adaptive responsive image delivery tuned for fine photography",
      "Technical SEO and template maintenance",
    ],
    impact: [
      "Product imagery stays sharp with zero mobile connection latency penalty",
      "Improved Core Web Vitals performance",
    ],
    stack: ["Shopify Liquid", "CSS", "Core Web Vitals", "SEO"],
  },
  {
    slug: "nutriwish",
    brand: "Nutriwish",
    category: "Health & Nutrition",
    platform: "Shopify / WordPress",
    role: "Web Developer — UC Brand Labs",
    period: "2026 – Present",
    live: "https://nutriwish.com/",
    overview:
      "Nutrition brand store customization, technical SEO structure, and Core Web Vitals optimization.",
    challenge:
      "Product detail pages required high organic search ranking alongside high mobile conversion rates.",
    built: [
      "Storefront customization and template maintenance",
      "Technical SEO: metadata, schema markup, and crawlability",
      "Core Web Vitals performance tuning",
    ],
    impact: [
      "Improved crawlability and rich snippet presentation",
      "Faster initial render times on product pages",
    ],
    stack: ["Shopify Liquid", "WordPress", "Technical SEO", "Core Web Vitals"],
  },
  {
    slug: "truth-and-beauty-india",
    brand: "Truth & Beauty (India)",
    category: "Skincare",
    platform: "Shopify",
    role: "Shopify Developer",
    period: "2025 – 2026",
    live: "https://www.trytruthandbeauty.com/",
    overview:
      "Flagship Indian storefront maintained alongside the US store, ensuring single visual identity across global regions.",
    challenge:
      "Keep regional storefronts visually unified while catalogues, pricing, and campaign offers diverge.",
    built: [
      "Theme customization in Liquid, HTML, CSS and JavaScript",
      "Shared section architecture with the US storefront",
      "Ongoing marketing campaign and PDP template builds",
    ],
    impact: [
      "Unified brand presentation across Indian and US operations",
      "Reused section library cutting feature launch effort in half",
    ],
    stack: ["Shopify Liquid", "CSS", "JavaScript", "Metafields"],
  },
  {
    slug: "truth-and-beauty-us",
    brand: "Truth & Beauty US",
    category: "Skincare",
    platform: "Shopify — Eurus theme",
    role: "Shopify Engineer",
    period: "2025 – 2026",
    live: "https://us.trytruthandbeauty.com/",
    image: truthBeautyImg,
    overview:
      "US storefront for high-end skincare brand, engineered on Eurus theme and extended with four custom Liquid schemas for editorial merchandising.",
    challenge:
      "Launch a US-facing store matching the brand's luxury aesthetic without custom headless overhead, fixing a mobile experience that delivered desktop assets to phones.",
    built: [
      "Four custom Liquid sections with dynamic schemas for merchandising teams",
      "Responsive fluid typography using CSS clamp across templates",
      "Responsive srcset and lazy loading on product and collection media",
      "Theme app integrations kept clean inside layout DOM hierarchy",
    ],
    impact: [
      "Achieved sub-2.1s mobile LCP on live storefront",
      "Empowered merchandising team to launch landing pages with zero dev involvement",
      "Live and trading at us.trytruthandbeauty.com",
    ],
    stack: ["Shopify Liquid", "Eurus Theme", "CSS", "JavaScript", "Core Web Vitals"],
  },
  {
    slug: "lab91",
    brand: "Lab91",
    category: "Cosmeceuticals",
    platform: "Shopify",
    role: "Shopify Developer",
    period: "2025 – 2026",
    live: "https://www.trylab91.com",
    overview:
      "Production Shopify store for a cosmeceuticals brand, developed during my role at Pure Cosmeceuticals.",
    challenge:
      "Refactor live high-traffic store templates without regressing active customer checkouts.",
    built: [
      "Custom theme development in Liquid, HTML, CSS and JavaScript",
      "Metafield-driven product scientific ingredient breakdown",
      "Storefront performance pass with lazy media delivery",
    ],
    impact: [
      "Improved mobile Core Web Vitals on live store",
      "Scientific product data editable directly via admin metafields",
    ],
    stack: ["Shopify Liquid", "Metafields", "CSS", "JavaScript"],
  },
];

export type Role = {
  company: string;
  role: string;
  period: string;
  year: string;
  mode: string;
  bullets: string[];
  stack: string[];
  outcome?: string;
  clients?: string[];
};

export const EXPERIENCE: Role[] = [
  {
    company: "UC Brand Labs",
    role: "Web Developer",
    period: "June 2026 — Present",
    year: "2026",
    mode: "Remote",
    bullets: [
      "Develop and customize Shopify and WordPress storefronts using Shopify Liquid and modern e-commerce engineering practices.",
      "Implement technical SEO, structured schema data, and Core Web Vitals optimization passes for client brands.",
      "Manage parallel site updates across multiple client brands concurrently.",
    ],
    clients: ["Nutriwish", "Zyro Life", "Aure Jewellery", "HKP Writes"],
    stack: ["Shopify Liquid", "WordPress", "Technical SEO", "Core Web Vitals", "JavaScript"],
    outcome: "Maintaining 4 active client brand storefronts concurrently",
  },
  {
    company: "Pure Cosmeceuticals Pvt. Ltd.",
    role: "Web Developer",
    period: "October 2025 — May 2026",
    year: "2025–2026",
    mode: "On-site",
    bullets: [
      "Engineered custom Shopify themes in Liquid, HTML, CSS, and JavaScript for production e-commerce stores.",
      "Built custom Liquid schemas and metafield-driven clinical product detail pages.",
      "Optimized storefront delivery through responsive image srcset configurations and lazy asset loading.",
    ],
    clients: ["Lab91", "Truth & Beauty", "Truth & Beauty US"],
    stack: ["Shopify Liquid", "JavaScript", "CSS", "Metafields", "Core Web Vitals"],
    outcome: "Delivered sub-2.1s mobile LCP across production storefronts",
  },
  {
    company: "Celebal Technologies (CSI)",
    role: "Mobile App Developer Intern",
    period: "May 2025 — July 2025",
    year: "2025",
    mode: "Remote",
    bullets: [
      "Engineered reusable mobile UI components in Flutter across multiple application screens.",
      "Integrated Firebase Authentication, Cloud Firestore, and Firebase Cloud Messaging (FCM) for real-time notification alerts.",
    ],
    stack: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Cloud Messaging"],
    outcome: "Shipped CampusVoice mobile application prototype",
  },
  {
    company: "Tamizhan Skills",
    role: "Flutter Developer Intern",
    period: "June 2025",
    year: "2025",
    mode: "Remote",
    bullets: [
      "Improved mobile app startup latency by optimizing widget rendering trees, media asset weight, and async data routines.",
      "Refactored codebases into Clean Architecture separating UI, business logic, and local data persistence layers.",
    ],
    stack: ["Flutter", "Dart", "Clean Architecture", "Local Storage"],
    outcome: "Reduced app startup latency by ~1.5 seconds",
  },
];

export const EDUCATION = {
  degree: "B.Tech — Computer Science and Engineering",
  institution: "University of Engineering and Management, Jaipur",
  period: "2022 — 2026",
  cgpa: "7.5",
  location: "Jaipur, India",
};

export const CERTIFICATIONS = [
  "Google AI Essentials",
  "AI Fluency for Students",
  "Introduction to Agent Skills",
  "AI Fluency: Framework & Foundations",
];

export const CAPABILITIES = [
  {
    title: "Shopify Development",
    description: "Custom Liquid section schemas, Eurus theme customization, Metafields, AJAX cart drawers, and theme app extension integration.",
    tags: ["Shopify Liquid", "Metafields", "Storefront API", "E-Commerce Architecture"],
  },
  {
    title: "AI Integrations",
    description: "Retrieval-Augmented Generation (RAG), vector embeddings with ChromaDB, OpenAI API pipelines, and LangChain agents.",
    tags: ["OpenAI API", "LangChain", "RAG", "Vector Search", "LLM Prompting"],
  },
  {
    title: "Full-Stack Systems",
    description: "Scalable REST & WebSocket architectures with Next.js, React, Node.js, Express, Socket.io, and MongoDB.",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "Express", "WebSockets"],
  },
  {
    title: "Mobile Development",
    description: "Offline-first cross-platform applications built with Flutter, Dart, Clean Architecture, and Firebase infrastructure.",
    tags: ["Flutter", "Dart", "Clean Architecture", "Firebase", "Local Persistence"],
  },
  {
    title: "UI Engineering",
    description: "Editorial responsive user interfaces with fluid typography (CSS clamp), dark mode design systems, and minimal motion.",
    tags: ["Tailwind CSS", "CSS Variables", "Accessible UI", "Design Systems"],
  },
  {
    title: "Performance Optimization",
    description: "Core Web Vitals optimization, mobile LCP/CLS tuning, image payload reduction, critical rendering path refinement.",
    tags: ["Core Web Vitals", "LCP / CLS", "Asset Optimization", "PageSpeed 95+"],
  },
  {
    title: "Automation",
    description: "Automated document workflows, evaluation benchmark suites, CI/CD deployment setups on Vercel and GitHub Actions.",
    tags: ["Vercel", "Git/GitHub", "Scripting", "Build Pipelines"],
  },
];

export const PRINCIPLES = [
  {
    title: "Start from the outcome",
    body: "Before writing code: what business metric changes when this ships? Conversion, mobile load speed, retention, or operational efficiency. Unmeasured features sit at the bottom of the queue.",
  },
  {
    title: "Performance is a core product feature",
    body: "Core Web Vitals optimization on client storefronts directly affects revenue. Image weights, font loading paths, and template layouts are treated as fundamental brief requirements.",
  },
  {
    title: "Build for the maintainer",
    body: "Schema-driven Liquid sections, modular clean app architecture, and typed data structures ensure that future feature updates land quickly with zero friction.",
  },
  {
    title: "Only claim what is verified",
    body: "Every metric and project claim on this portfolio represents real work shipped for production environments and clients.",
  },
];