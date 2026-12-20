import type { StaticImageData } from 'next/image';
import fikihAiImg from '@/assets/projects/asisten-ai-fikih.webp';
import pmiiSaintekImg from '@/assets/projects/pmii-sainskaba.webp';
import spekCerdasImg from '@/assets/projects/spekcerdas-ai.webp';
import rumahButikImg from '@/assets/projects/rumah-butik.webp';
import badalUmrohImg from '@/assets/projects/badal-umroh.webp';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ||
  'https://haikal-portfolio-fawn.vercel.app';

export const CONTACT_FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() || '';

export const PORTFOLIO_LINKS = {
  email: 'adehaikal3@gmail.com',
  phoneDisplay: '+62 852-1554-0291',
  whatsappHref: 'https://wa.me/6285215540291',
  github: 'https://github.com/haikal-2',
  linkedin: 'https://www.linkedin.com/in/muhammad-haikal-fadhil-imani/',
  cvPdf: '/cv/CV_Muhammad_Haikal.pdf',
} as const;

export function isSafeExternalEndpoint(value: string): boolean {
  return /^https:\/\//i.test(value.trim());
}

export const PROFILE = {
  fullName: 'Muhammad Haikal Fadhil Imani',
  shortName: 'Haikal Imani',
  positioning: 'Software Engineer: Full-Stack Web with Applied AI',
  secondaryNote: 'Android Kotlin as a secondary skill',
  headline: 'Building full-stack web apps and grounded AI systems.',
  summary:
    'Informatics Engineering undergraduate at UIN Sunan Gunung Djati Bandung focused on Next.js, TypeScript, PostgreSQL, and Hybrid RAG pipelines, with native Android Kotlin experience.',
  location: 'Bandung & Bogor, Indonesia',
  institution: 'UIN Sunan Gunung Djati Bandung',
  availability:
    'Open to Software Engineer internships and new-grad roles (on-site in Bandung/Jakarta/Bogor, hybrid, or remote).',
  languagesSpoken: 'Indonesian (Native), English (Working Proficiency)',
} as const;

export interface TechDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface ArchitectureNode {
  label: string;
  sublabel: string;
}

export interface AIEvaluationBlock {
  dataset: string;
  metrics: { label: string; value: string }[];
  limitations: string[];
  failureCases: string[];
}

export interface FeaturedProject {
  slug: string;
  name: string;
  shortTagline: string;
  category: string;
  year: string;
  role: string;
  problem: string;
  roleSummary: string;
  decisions: TechDecision[];
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
  };
  evaluation?: AIEvaluationBlock;
  results: string[];
  highlightMetric: string;
  stack: string[];
  image: StaticImageData;
  imageAlt: string;
  links: {
    live: string;
    github: string;
    repoNote?: string;
  };
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: 'asisten-ai-fikih',
    name: 'Asisten AI Fikih Terbimbing',
    shortTagline:
      'Hybrid RAG literature assistant that cites classical texts and fatwas inline with a human audit queue.',
    category: 'Applied AI',
    year: '2026',
    role: 'Lead AI Developer',
    problem:
      'General-purpose LLMs frequently hallucinate religious rulings or omit exact citations, making them unsafe for looking up Islamic jurisprudence literature across fatwas and classical texts.',
    roleSummary:
      'Designed and implemented the retrieval pipeline, FastAPI streaming service, React source-verification UI, and offline retrieval evaluation harness.',
    decisions: [
      {
        title: 'Hybrid retrieval (BM25 + dense/TF-IDF) with Reciprocal Rank Fusion',
        decision:
          'Combined exact lexical matching (BM25) with semantic vector search (ChromaDB) via RRF over 521 validated corpus chunks.',
        tradeoff:
          'Higher indexing and fusion complexity than pure vector lookup, chosen so exact Arabic/Indonesian legal terms and citations are not missed.',
      },
      {
        title: 'Inline citations + Tabayyun source drawer + HITL queue',
        decision:
          'Structured responses emit inline citation markers linked to original chunk metadata and route flagged queries to a human-in-the-loop audit queue.',
        tradeoff:
          'Adds UI state and editorial review overhead, but reduces unverified answers presented as authoritative.',
      },
      {
        title: 'SSE token streaming and prompt-injection guardrails',
        decision:
          'Streamed responses via Server-Sent Events and added input screening before retrieval and generation.',
        tradeoff: 'Requires handling partial stream cancellation and error recovery on the client.',
      },
    ],
    architecture: {
      caption: 'End-to-end Hybrid RAG retrieval, guardrail, and verification flow.',
      nodes: [
        { label: 'React Client', sublabel: 'SSE + RTL Arabic + Drawer' },
        { label: 'FastAPI Gateway', sublabel: 'Guardrails + Auth' },
        { label: 'Hybrid Retriever', sublabel: 'BM25 + ChromaDB (RRF)' },
        { label: 'LLM Generator', sublabel: 'Grounded Prompts' },
        { label: 'Audit Queue', sublabel: 'Human-in-the-Loop' },
      ],
    },
    evaluation: {
      dataset:
        '521 validated corpus chunks covering Fatwa MUI, DSN-MUI, Safinatun Najah, Fathul Qarib, and Tafsir. TODO(metric): document exact eval query count and annotator protocol.',
      metrics: [
        { label: 'Hit@4', value: '100%' },
        { label: 'MRR', value: '0.9667' },
        { label: 'Corpus size', value: '521 chunks' },
        { label: 'p95 latency', value: 'TODO(metric)' },
      ],
      limitations: [
        'Small curated corpus (521 chunks) does not replace scholarly consultation for nuanced real-world rulings.',
        'Retrieval metrics confirm source ranking only; end-to-end factual faithfulness rate is TODO(metric).',
      ],
      failureCases: [
        'Cross-school (mazhab) questions with sparse terminology can surface one dominant text over minority opinions.',
        'TODO(metric): add 2-3 anonymized concrete error examples from eval_report_final.md.',
      ],
    },
    results: [
      'Achieved Hit@4 of 100% and MRR of 0.9667 on the internal retrieval evaluation corpus (521 validated chunks).',
      'Shipped live web interface with inline citation inspection, RTL Arabic rendering, and human audit workflow.',
      'TODO(metric): add verified active user count, query volume, and p95 end-to-end latency.',
    ],
    highlightMetric: 'Hit@4 100% · MRR 0.9667 · 521 chunks',
    stack: ['Python', 'FastAPI', 'React', 'ChromaDB', 'BM25', 'SSE'],
    image: fikihAiImg,
    imageAlt: 'Screenshot of the Asisten AI Fikih Terbimbing search and chat interface',
    links: {
      live: 'https://asisten-ai-fikih.vercel.app',
      github: 'https://github.com/haikal-2/Asisten-AI-Fikih',
    },
  },
  {
    slug: 'pmii-sainskaba',
    name: 'PMII Sainskaba Platform',
    shortTagline:
      'Official organization site with MAPABA member registration, private document uploads, and Argon2 admin auth.',
    category: 'Full-Stack Web',
    year: '2026',
    role: 'Full-Stack Developer',
    problem:
      'The student organization needed a reliable web portal to publish information and handle MAPABA member onboarding where applicants submit sensitive files (ID photos and student cards) that must never be publicly accessible.',
    roleSummary:
      'Built the full-stack Next.js and PostgreSQL application, designed the private storage abstraction, authentication, schema validation, and isolated database integration tests.',
    decisions: [
      {
        title: 'Dual-driver private document storage with opaque references',
        decision:
          'Implemented a storage interface supporting both Vercel Blob (production) and local disk (development), storing opaque references instead of public file URLs.',
        tradeoff:
          'More boilerplate than public bucket URLs, but enables local offline dev and keeps applicant IDs gated behind authenticated endpoints.',
      },
      {
        title: 'Argon2 admin authentication + Zod schema validation',
        decision:
          'Hashed admin credentials with Argon2 and validated every boundary payload with Zod schemas.',
        tradeoff:
          'Slightly higher CPU cost on password verification and strict schema maintenance, chosen for strong security defaults.',
      },
      {
        title: 'Outbox worker + PGlite integration tests',
        decision:
          'Added a scheduled outbox worker pattern for downstream jobs and isolated end-to-end DB tests using PGlite.',
        tradeoff:
          'Requires extra worker wiring, but avoids flaky external database dependencies in local/CI testing.',
      },
    ],
    architecture: {
      caption: 'Next.js full-stack architecture with private storage abstraction and outbox queue.',
      nodes: [
        { label: 'Next.js UI', sublabel: 'Public + Admin Portal' },
        { label: 'Route Handlers', sublabel: 'Zod + Argon2 Auth' },
        { label: 'PostgreSQL', sublabel: 'Opaque Refs + Outbox' },
        { label: 'Storage Driver', sublabel: 'Vercel Blob / Local' },
        { label: 'Outbox Worker', sublabel: 'Scheduled Tasks' },
      ],
    },
    results: [
      'Deployed production platform with gated private uploads, Zod boundary validation, and Argon2 admin auth.',
      'Verified database integration flows using isolated PGlite test runs.',
      'TODO(metric): add actual MAPABA registration count, automated test count, and uptime/error stats.',
    ],
    highlightMetric: 'Dual-driver private Blob · Argon2 · PGlite tests',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel Blob', 'Zod', 'PGlite'],
    image: pmiiSaintekImg,
    imageAlt: 'Screenshot of the PR PMII Saintek UIN SGD Bandung official web platform',
    links: {
      live: 'https://pmiisainskaba-pi.vercel.app',
      github: 'https://github.com/haikal-2/pmiisainskaba',
    },
  },
  {
    slug: 'spekcerdas-ai',
    name: 'SpekCerdas AI',
    shortTagline:
      'Laptop and smartphone advisor combining Pandas comparisons, RandomForest used-price estimates, and glossary RAG.',
    category: 'Applied AI',
    year: '2026',
    role: 'Full-Stack & AI Developer',
    problem:
      'Students and buyers struggle to compare hardware specs, translate jargon (TDP, IPS vs OLED), and estimate fair used-device prices without juggling spreadsheets and forums.',
    roleSummary:
      'Built the recommendation and comparison engine with Pandas, trained the RandomForest price estimator, wired the FAISS hardware glossary RAG into a LangChain agent, and shipped the React interface.',
    decisions: [
      {
        title: 'Separate deterministic tabular logic from LLM reasoning',
        decision:
          'Handled structured filtering and head-to-head comparisons in Pandas and price estimation in scikit-learn RandomForest, using the LLM only for explanation and tool routing.',
        tradeoff:
          'More moving parts than a single prompt, but prevents arithmetic hallucinations on prices and specs.',
      },
      {
        title: 'FAISS + PyMuPDF local index for hardware glossary RAG',
        decision:
          'Indexed technical PDF references into FAISS for fast local retrieval connected to the LangChain agent.',
        tradeoff:
          'Index rebuilds are required when the glossary PDF updates; ideal for a relatively static curated reference.',
      },
    ],
    architecture: {
      caption: 'Tool-routed advisor separating tabular analytics, ML regression, and glossary RAG.',
      nodes: [
        { label: 'React Chat UI', sublabel: 'Comparisons + Estimator' },
        { label: 'FastAPI Agent', sublabel: 'LangChain Router' },
        { label: 'Pandas Engine', sublabel: 'Curated Catalog' },
        { label: 'RandomForest', sublabel: 'Used-Price ML' },
        { label: 'FAISS RAG', sublabel: 'PDF Hardware Glossary' },
      ],
    },
    evaluation: {
      dataset:
        'Curated hardware catalog (62 devices noted in live UI, 2022-2025) plus reference PDF glossary. TODO(metric): verify training row count and feature schema for the used-price dataset.',
      metrics: [
        { label: 'Regression R2 / RMSE', value: 'TODO(metric)' },
        { label: 'Catalog size', value: '62 devices (UI caption)' },
        { label: 'RAG retrieval score', value: 'TODO(metric)' },
        { label: 'End-to-end latency', value: 'TODO(metric)' },
      ],
      limitations: [
        'Catalog is limited to curated entries; newly released SKUs require manual updates.',
        'Used-price estimates are referential and do not account for physical damage, battery health, or regional volatility.',
      ],
      failureCases: [
        'Ambiguous budget/workload prompts can skew weighted rankings without explicit follow-up filters.',
        'TODO(metric): document concrete prediction outlier examples from validation split.',
      ],
    },
    results: [
      'Shipped live web app combining catalog comparison, ML used-price estimates, and glossary lookup.',
      'TODO(metric): add RandomForest RMSE/R2, cross-validation split, and test coverage stats.',
    ],
    highlightMetric: 'RandomForest ML · FAISS RAG · LangChain',
    stack: ['Python', 'FastAPI', 'React', 'LangChain', 'FAISS', 'scikit-learn'],
    image: spekCerdasImg,
    imageAlt: 'Screenshot of the SpekCerdas AI gadget consultation interface',
    links: {
      live: 'https://spekcerdas-ai.vercel.app',
      github: 'https://github.com/haikal-2/SpekCerdas-AI',
    },
  },
  {
    slug: 'rumah-butik',
    name: 'Rumah Butik',
    shortTagline:
      'E-commerce fashion storefront with catalog filtering, cart-to-checkout flow, user accounts, and Supabase admin.',
    category: 'E-Commerce',
    year: '2026',
    role: 'Full-Stack Developer',
    problem:
      'A fashion boutique needed a dedicated online storefront to present dress, kebaya, and gamis collections and manage orders and catalog updates outside manual chat threads.',
    roleSummary:
      'Built the responsive React storefront, product detail views, cart and checkout workflow, user authentication, and Supabase-backed admin panel.',
    decisions: [
      {
        title: 'Supabase BaaS for auth, Postgres data, and admin CRUD',
        decision: 'Used Supabase instead of building a bespoke REST API server from scratch.',
        tradeoff:
          'Fast delivery and built-in auth, at the cost of tighter coupling to Supabase client conventions and Row Level Security rules.',
      },
      {
        title: 'Strict TypeScript + Tailwind component structure',
        decision:
          'Modeled catalog, cart, and order entities in TypeScript to reduce state bugs across customer and admin views.',
        tradeoff:
          'Upfront typing effort pays off when extending product variants or checkout steps.',
      },
    ],
    architecture: {
      caption: 'React storefront and admin dashboard backed by Supabase Auth and PostgreSQL.',
      nodes: [
        { label: 'React Storefront', sublabel: 'Catalog + Cart + Checkout' },
        { label: 'Admin Panel', sublabel: 'Product & Order CRUD' },
        { label: 'Supabase Auth', sublabel: 'User Sessions' },
        { label: 'Supabase Postgres', sublabel: 'Catalog + Orders' },
      ],
    },
    results: [
      'Delivered end-to-end e-commerce storefront covering browsing, checkout, accounts, and admin management.',
      'TODO(metric): add catalog SKU count, real order/user count, and Lighthouse/load-time metrics from production.',
    ],
    highlightMetric: 'Auth · Cart & checkout · Supabase admin',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image: rumahButikImg,
    imageAlt: 'Screenshot of the Rumah Butik online fashion storefront',
    links: {
      live: 'https://rumah-butik-e-commer-hxph.bolt.host/',
      github: 'https://github.com/haikal-2/rumah-butik',
    },
  },
];

export interface SecondaryProject {
  name: string;
  year: string;
  summary: string;
  stack: string[];
  live: string;
  github: string;
  note?: string;
  image: StaticImageData;
  imageAlt: string;
}

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    name: 'Badal Umroh & Haji',
    year: '2025',
    summary:
      'Responsive service website explaining badal umrah/hajj packages, execution workflow, daily media reporting, and verifiable digital certificates.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    live: 'https://badal-umrah-website-y0vt.bolt.host',
    github: 'https://github.com/haikal-2/badal-umroh',
    note: 'GitHub repository may be private (returned 404 publicly during audit).',
    image: badalUmrohImg,
    imageAlt: 'Screenshot of the Badal Umroh and Haji service website',
  },
];

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    organization: 'PMII Rayon Sains dan Teknologi, UIN SGD Cab. Kab. Bandung',
    role: 'Secretary General',
    period: 'Sep 2026 - Present',
    location: 'Bandung',
    bullets: [
      'Manage secretariat documentation, correspondence, and board schedules for the Science & Technology rayon.',
      'Serve as Executive Secretary for the board inauguration committee; TODO(metric): add committee/member headcount.',
    ],
  },
  {
    organization: 'Sulbiee Hijab',
    role: 'Web Developer',
    period: 'Jan 2019 - Aug 2024',
    location: 'Indonesia',
    bullets: [
      'Built and maintained the brand website to showcase products and sustain an online catalog presence over 5+ years.',
      'TODO(metric): add stack details, traffic impact, or catalog size maintained.',
    ],
  },
  {
    organization: 'ISPPA',
    role: 'Secretary General',
    period: 'Sep 2022 - Sep 2023',
    location: 'Bogor',
    bullets: [
      'Authored administrative records and event proposals supporting student organization activities.',
      'Produced visual materials using Adobe Photoshop and Illustrator and edited event documentation videos.',
    ],
  },
  {
    organization: 'WA Tarbiatul Adab',
    role: "Ta'lim Coordinator & Teaching Assistant",
    period: 'Dec 2021 - Dec 2022',
    location: 'Bogor',
    bullets: [
      'Coordinated daily academic and boarding schedules and mentored students across routine study sessions.',
      'TODO(metric): add number of students mentored or sessions coordinated per week.',
    ],
  },
];

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  location: string;
  details: string;
}

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    institution: 'UIN Sunan Gunung Djati Bandung',
    program: 'B.Sc. in Informatics Engineering (5th Semester)',
    period: '2024 - Present',
    location: 'Bandung',
    details:
      'Focus: Software Engineering, Full-Stack Web, Mobile Android, and Applied AI. TODO(metric): add expected graduation month/year and optional GPA.',
  },
  {
    institution: 'SMA Tahfizh Al Basyir',
    program: 'Natural Sciences Track (IPA)',
    period: '2021 - 2024',
    location: 'Bogor',
    details: 'High school diploma, science track.',
  },
];

export interface CertificationGroup {
  issuer: string;
  items: string[];
}

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    issuer: 'Google',
    items: ['Gemini Certified University Student'],
  },
  {
    issuer: 'Dicoding Indonesia',
    items: [
      'Memulai Pemrograman dengan Python',
      'Prompt Engineering untuk Software Developer',
      'Belajar Dasar AI',
      'Cloud & Web Development',
      'Front-End Development with JavaScript (Asah 2026)',
    ],
  },
  {
    issuer: 'Oracle Academy',
    items: ['Database Design', 'Database Programming with SQL'],
  },
  {
    issuer: 'Cisco Networking Academy',
    items: [
      'CCNA: Introduction to Networks',
      'Packet Tracer Networking',
      'Operating Systems Fundamentals',
    ],
  },
  {
    issuer: 'Virtual Experience',
    items: ['Interview Tips Virtual Experience'],
  },
];

export interface SkillGroup {
  group: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'Java', 'Kotlin', 'SQL'],
  },
  {
    group: 'Frontend',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Vite', 'Bootstrap', 'Jetpack Compose'],
  },
  {
    group: 'Backend',
    items: [
      'FastAPI',
      'Laravel (10/13, Sanctum)',
      'Spring Boot',
      'PostgreSQL',
      'Supabase',
      'MySQL',
      'SQLite',
      'Room',
      'Zod',
    ],
  },
  {
    group: 'AI & Data',
    items: [
      'Hybrid RAG',
      'LangChain',
      'ChromaDB',
      'FAISS',
      'BM25',
      'Pandas',
      'scikit-learn',
      'XGBoost',
      'Google ML Kit',
    ],
  },
  {
    group: 'Tools',
    items: ['Git', 'Docker', 'Vercel Blob', 'PGlite', 'Figma', 'Photoshop', 'Illustrator'],
  },
];

export interface FocusArea {
  id: 'fullstack' | 'ai' | 'android' | 'ui' | 'leadership';
  index: string;
  label: string;
  title: string;
  description: string;
  note: string;
  stackLine: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'fullstack',
    index: '01',
    label: 'Full-Stack Web',
    title: 'Full-Stack Web',
    description:
      'Building end-to-end web applications from PostgreSQL or MySQL schemas, authentication, and APIs through responsive interfaces. Demonstrated in PMII Sainskaba, Rumah Butik, and Badal Umroh.',
    note: 'Focused on clean schema validation, Argon2 auth, and gated private file storage.',
    stackLine: 'Next.js · React · TypeScript · Laravel · PostgreSQL · Supabase',
  },
  {
    id: 'ai',
    index: '02',
    label: 'Applied AI & RAG',
    title: 'Applied AI & RAG',
    description:
      'Designing retrieval-augmented assistants grounded in real documents via Hybrid RAG (BM25 + dense vectors) with inline citations and human review queues, built in Asisten AI Fikih and SpekCerdas AI.',
    note: 'Internal retrieval evaluation recorded 100% Hit@4 and 0.9667 MRR on 521 validated chunks.',
    stackLine: 'Python · FastAPI · LangChain · ChromaDB · FAISS · scikit-learn',
  },
  {
    id: 'android',
    index: '03',
    label: 'Android Kotlin',
    title: 'Native Android (Secondary)',
    description:
      'Developing native Android applications with Kotlin, Jetpack Compose, Room local persistence, and Google ML Kit features alongside primary full-stack web work.',
    note: 'Enables shipping connected experiences across web and native mobile clients.',
    stackLine: 'Kotlin · Jetpack Compose · Room · Google ML Kit',
  },
  {
    id: 'ui',
    index: '04',
    label: 'UI & Accessibility',
    title: 'UI & Accessibility',
    description:
      'Focusing on clear visual hierarchy, WCAG 2.2 AA contrast in light and dark modes, full keyboard navigation, and responsive layouts from 360px phones to wide desktops.',
    note: 'Verified with automated axe-core audits, keyboard-only traversal, and JS-disabled rendering.',
    stackLine: 'Tailwind CSS · Next.js · Figma · Playwright · axe-core',
  },
  {
    id: 'leadership',
    index: '05',
    label: 'Organizations',
    title: 'Leadership & Collaboration',
    description:
      'Serving as Secretary General at PMII Rayon Sains dan Teknologi (UIN SGD Bandung), with prior leadership roles at ISPPA and WA Tarbiatul Adab coordinating schedules, records, and teams.',
    note: 'Supports structured communication and documentation across engineering projects.',
    stackLine: 'PMII Saintek · Sulbiee Hijab · ISPPA · WA Tarbiatul Adab',
  },
];

export const NAV_ITEMS = [
  { href: '/#profile', label: 'Profile' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#writing', label: 'Writing' },
  { href: '/#contact', label: 'Contact' },
] as const;
