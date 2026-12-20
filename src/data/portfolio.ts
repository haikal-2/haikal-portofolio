import rumahButikImg from '../assets/projects/rumah-butik.webp';
import spekCerdasImg from '../assets/projects/spekcerdas-ai.webp';
import fikihAiImg from '../assets/projects/asisten-ai-fikih.webp';
import pmiiSaintekImg from '../assets/projects/pmii-sainskaba.webp';
import badalUmrohImg from '../assets/projects/badal-umroh.webp';

export type Locale = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectLinkSet {
  github: string;
  demo: string;
}

const envContactEndpoint =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_CONTACT_FORM_ENDPOINT
    ? String(import.meta.env.VITE_CONTACT_FORM_ENDPOINT).trim()
    : '';

export const PORTFOLIO_LINKS = {
  email: 'adehaikal3@gmail.com',
  phoneDisplay: '+62 852-1554-0291',
  whatsappHref: 'https://wa.me/6285215540291',
  github: 'https://github.com/haikal-2',
  linkedin: 'https://www.linkedin.com/in/muhammad-haikal-fadhil-imani/',
  cvPdf: '/cv/CV_Muhammad_Haikal.pdf',
  contactFormEndpoint: envContactEndpoint,
  projects: {
    rumahButik: {
      github: 'https://github.com/haikal-2/rumah-butik',
      demo: 'https://rumah-butik-e-commer-hxph.bolt.host/',
    },
    spekCerdasAi: {
      github: 'https://github.com/haikal-2/SpekCerdas-AI',
      demo: 'https://spekcerdas-ai.vercel.app',
    },
    fikihRag: {
      github: 'https://github.com/haikal-2/Asisten-AI-Fikih',
      demo: 'https://asisten-ai-fikih.vercel.app',
    },
    pmiiSaintek: {
      github: 'https://github.com/haikal-2/pmiisainskaba',
      demo: 'https://pmiisainskaba-pi.vercel.app',
    },
    badalUmroh: {
      github: 'https://github.com/haikal-2/badal-umroh',
      demo: 'https://badal-umrah-website-y0vt.bolt.host',
    },
  } satisfies Record<string, ProjectLinkSet>,
};

export function isPlaceholderLink(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function isSafeExternalEndpoint(value: string): boolean {
  return /^https:\/\//i.test(value.trim());
}

export const PROFILE = {
  fullName: 'Muhammad Haikal Fadhil Imani',
  brandName: 'HAIKAL',
  tagline: 'Full-Stack Web · Native Android · Applied AI / Hybrid RAG',
  headline: 'Precision in code, presence in design.',
  location: 'Bandung & Bogor, Jawa Barat',
  institution: 'UIN Sunan Gunung Djati Bandung',
  institutionShort: 'UIN SGD BANDUNG',
  degree: {
    id: 'S1 Teknik Informatika',
    en: 'B.Sc. Informatics Engineering',
  },
  academicFocus: {
    id: 'Fokus: Next.js, React/TypeScript, FastAPI Hybrid RAG, Supabase/PostgreSQL & Android Kotlin',
    en: 'Focus: Next.js, React/TypeScript, FastAPI Hybrid RAG, Supabase/PostgreSQL & Android Kotlin',
  },
  availability: {
    id: 'Terbuka untuk magang, junior, dan full-time (Full-Stack, Frontend, Backend, Android, AI). Bandung, Bogor, hybrid, atau remote.',
    en: 'Open to internship, junior, and full-time roles (Full-Stack, Frontend, Backend, Android, AI). Bandung, Bogor, hybrid, or remote.',
  },
  openRoles: {
    id: 'Magang, junior, dan full-time',
    en: 'Internship, junior, and full-time',
  },
  bio: {
    id: 'Mahasiswa S1 Teknik Informatika UIN Sunan Gunung Djati Bandung. Membangun aplikasi web full-stack (Next.js, React/TypeScript, Supabase/PostgreSQL), sistem Applied AI & Hybrid RAG (Python, FastAPI, LangChain), serta Android native (Kotlin, Jetpack Compose) sebagai kapabilitas pendukung.',
    en: 'Informatics Engineering student at UIN Sunan Gunung Djati Bandung. Building full-stack web apps (Next.js, React/TypeScript, Supabase/PostgreSQL), Applied AI & Hybrid RAG systems (Python, FastAPI, LangChain), and native Android apps (Kotlin, Jetpack Compose) as a supporting capability.',
  },
} as const;

export type PillarId = 'full-stack' | 'applied-ai' | 'android' | 'ui-motion' | 'leadership';

export interface EngineeringPillar {
  id: PillarId;
  index: '01' | '02' | '03' | '04' | '05';
  shortLabel: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  focusNote: LocalizedText;
  stackTags: string[];
  metrics: LocalizedText[];
  rimHex: string;
  auraHex: string;
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: 'full-stack',
    index: '01',
    shortLabel: 'WEB',
    title: { id: 'Full-Stack Web', en: 'Full-Stack Web' },
    subtitle: {
      id: 'Next.js · React · Supabase · PostgreSQL',
      en: 'Next.js · React · Supabase · PostgreSQL',
    },
    summary: {
      id: 'Merancang aplikasi web produksi end-to-end mulai dari skema basis data relasional, penyimpanan berkas privat, autentikasi aman, hingga antarmuka responsif yang cepat dan terstruktur.',
      en: 'Engineering production web apps end-to-end from relational schemas, private file storage, and secure authentication to crisp, responsive user interfaces.',
    },
    focusNote: {
      id: 'Terbukti di platform PMII Sainskaba (Next.js + Neon PostgreSQL + Argon2) dan e-commerce Rumah Butik (React + Supabase).',
      en: 'Proven in the PMII Sainskaba platform (Next.js + Neon PostgreSQL + Argon2) and Rumah Butik e-commerce (React + Supabase).',
    },
    stackTags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase'],
    metrics: [
      { id: '3 Web Live', en: '3 Live Web Apps' },
      { id: 'Dual-Driver Blob', en: 'Dual-Driver Blob' },
      { id: 'PGlite Tested', en: 'PGlite Tested' },
    ],
    rimHex: 'rgba(242, 239, 233, 0.24)',
    auraHex: 'rgba(200, 178, 115, 0.14)',
  },
  {
    id: 'applied-ai',
    index: '02',
    shortLabel: 'AI',
    title: { id: 'Applied AI & RAG', en: 'Applied AI & RAG' },
    subtitle: {
      id: 'Python · FastAPI · LangChain · ChromaDB',
      en: 'Python · FastAPI · LangChain · ChromaDB',
    },
    summary: {
      id: 'Membangun sistem AI yang dapat diverifikasi: hybrid retrieval (vector + BM25 + RRF), sitasi sumber inline, guardrails anti-halusinasi, serta estimasi harga berbasis Machine Learning.',
      en: 'Building verifiable AI systems: hybrid retrieval (vector + BM25 + RRF), inline source citations, anti-hallucination guardrails, and ML-backed price estimation.',
    },
    focusNote: {
      id: 'Diimplementasikan pada Asisten AI Fikih (521 chunks, Hit@4 100%, MRR 0.9667) dan SpekCerdas AI (LangChain Agent + FAISS + RandomForest).',
      en: 'Shipped in Fikih AI Assistant (521 chunks, 100% Hit@4, 0.9667 MRR) and SpekCerdas AI (LangChain Agent + FAISS + RandomForest).',
    },
    stackTags: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'FAISS'],
    metrics: [
      { id: 'Hit@4 100%', en: '100% Hit@4' },
      { id: 'MRR 0.9667', en: 'MRR 0.9667' },
      { id: '521 Chunks', en: '521 Chunks' },
    ],
    rimHex: 'rgba(200, 178, 115, 0.36)',
    auraHex: 'rgba(182, 146, 78, 0.18)',
  },
  {
    id: 'android',
    index: '03',
    shortLabel: 'KT',
    title: { id: 'Android Native', en: 'Native Android' },
    subtitle: {
      id: 'Kotlin · Jetpack Compose · Room SQLite',
      en: 'Kotlin · Jetpack Compose · Room SQLite',
    },
    summary: {
      id: 'Kapabilitas pendukung di pengembangan mobile Android native dengan Jetpack Compose, arsitektur state bersih, serta persistensi luring berbasis Room SQLite.',
      en: 'Supporting capability in native Android mobile development using Jetpack Compose, clean state architecture, and offline-first Room SQLite storage.',
    },
    focusNote: {
      id: 'Mendukung kebutuhan aplikasi mobile pendamping di luar ekosistem web dengan performa UI native yang ringan.',
      en: 'Ready to complement web products with lightweight, native-performing Android experiences.',
    },
    stackTags: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Room SQLite'],
    metrics: [
      { id: 'Native UI', en: 'Native UI' },
      { id: 'Offline-First', en: 'Offline-First' },
    ],
    rimHex: 'rgba(176, 190, 206, 0.28)',
    auraHex: 'rgba(120, 138, 160, 0.16)',
  },
  {
    id: 'ui-motion',
    index: '04',
    shortLabel: 'UI',
    title: { id: 'UI/UX & Motion', en: 'UI/UX & Motion' },
    subtitle: {
      id: 'Figma · Tailwind · GSAP · Framer Motion',
      en: 'Figma · Tailwind · GSAP · Framer Motion',
    },
    summary: {
      id: 'Menerjemahkan konsep editorial dan desain Figma menjadi antarmuka kontras tinggi yang aksesibel, responsif di semua layar, serta koreografi motion 2D 60fps tanpa gimmick.',
      en: 'Translating editorial concepts and Figma systems into high-contrast, accessible interfaces with 60fps 2D motion choreography and zero gimmick.',
    },
    focusNote: {
      id: 'Menekankan tipografi kuat, kontras WCAG AA, navigasi keyboard penuh, dan dukungan otomatis prefers-reduced-motion.',
      en: 'Grounded in disciplined typography, WCAG AA contrast, full keyboard navigation, and automatic prefers-reduced-motion support.',
    },
    stackTags: ['Figma', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Photoshop'],
    metrics: [
      { id: 'Zero 3D Bloat', en: 'Zero 3D Bloat' },
      { id: 'WCAG AA', en: 'WCAG AA' },
      { id: '60fps 2D', en: '60fps 2D' },
    ],
    rimHex: 'rgba(228, 224, 214, 0.3)',
    auraHex: 'rgba(165, 162, 152, 0.14)',
  },
  {
    id: 'leadership',
    index: '05',
    shortLabel: 'ORG',
    title: { id: 'Leadership', en: 'Leadership' },
    subtitle: {
      id: 'Technical Lead · Sekretaris Umum · Kolaborasi',
      en: 'Technical Lead · Secretary General · Teamwork',
    },
    summary: {
      id: 'Terbiasa memimpin implementasi teknis dalam proyek tim akademik, mengelola dokumentasi terstruktur, dan menjaga ritme komunikasi lintas peran dari perencanaan hingga rilis.',
      en: 'Experienced in leading technical implementation on academic team projects, maintaining crisp documentation, and aligning cross-role execution from spec to launch.',
    },
    focusNote: {
      id: 'Menjabat Sekretaris Umum PMII Rayon Sains & Teknologi UIN SGD Bandung (2026-2027) dan sebelumnya Sekretaris ISPPA (2022-2023).',
      en: 'Serving as Secretary General of PMII Rayon Sains & Teknologi UIN SGD Bandung (2026-2027) and previously Secretary of ISPPA (2022-2023).',
    },
    stackTags: ['Technical Lead', 'Documentation', 'Git Flow', 'Code Review'],
    metrics: [
      { id: '2 Organisasi', en: '2 Organizations' },
      { id: 'Lead AI Dev', en: 'Lead AI Dev' },
    ],
    rimHex: 'rgba(214, 195, 142, 0.32)',
    auraHex: 'rgba(168, 138, 84, 0.16)',
  },
];

export interface EducationEntry {
  institution: string;
  program: LocalizedText;
  period: LocalizedText;
  focus?: LocalizedText;
}

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    institution: 'UIN Sunan Gunung Djati Bandung',
    program: {
      id: 'S1 Teknik Informatika (Semester 5)',
      en: 'B.Sc. in Informatics Engineering (5th Semester)',
    },
    period: { id: '2024 - Sekarang', en: '2024 - Present' },
    focus: {
      id: 'Software Engineering, Full-Stack Web, Mobile Android & Applied AI',
      en: 'Software Engineering, Full-Stack Web, Mobile Android & Applied AI',
    },
  },
  {
    institution: 'SMA Tahfizh Al Basyir',
    program: { id: 'Jurusan IPA', en: 'Natural Sciences Track (IPA)' },
    period: { id: '2021 - 2024', en: '2021 - 2024' },
  },
];

export interface CertificationEntry {
  issuer: string;
  items: string[];
}

export const CERTIFICATIONS: CertificationEntry[] = [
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
      'Cloud / Web Development',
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

export interface OrganizationEntry {
  organization: string;
  role: LocalizedText;
  period: string;
  summary: LocalizedText;
}

export const ORGANIZATIONS: OrganizationEntry[] = [
  {
    organization: 'PMII Rayon Sains dan Teknologi, UIN SGD Cab. Kab. Bandung',
    role: { id: 'Sekretaris Umum', en: 'Secretary General' },
    period: 'Sep 2026 - Present',
    summary: {
      id: 'Mengelola administrasi kesekretariatan pengurus rayon serta mengoordinasikan dokumen dan jadwal sebagai Sekretaris Pelaksana Pelantikan Pengurus (Sep 2026).',
      en: 'Manages secretariat administration for the rayon board and coordinates documents and schedules as Executive Secretary of the board inauguration (Sep 2026).',
    },
  },
  {
    organization: 'Sulbiee Hijab',
    role: { id: 'Web Developer', en: 'Web Developer' },
    period: 'Jan 2019 - Aug 2024',
    summary: {
      id: 'Mengembangkan dan mengelola website Sulbiee Hijab untuk kebutuhan informasi produk dan kehadiran digital brand.',
      en: 'Developed and maintained the Sulbiee Hijab website to support product presentation and brand digital presence.',
    },
  },
  {
    organization: 'ISPPA',
    role: { id: 'Sekretaris Umum', en: 'Secretary General' },
    period: 'Sep 2022 - Sep 2023',
    summary: {
      id: 'Menyusun dan mengelola administrasi serta proposal organisasi, membuat materi visual dengan Adobe Photoshop & Illustrator, serta berkolaborasi memproduksi dan menyunting video dokumentasi kegiatan.',
      en: 'Managed organizational administration and proposals, created event visuals with Adobe Photoshop and Illustrator, and collaborated on producing and editing event documentation videos.',
    },
  },
  {
    organization: 'WA Tarbiatul Adab',
    role: { id: "Koordinator Ta'lim · Teaching Assistant", en: "Ta'lim Coordinator · Teaching Assistant" },
    period: 'Dec 2021 - Dec 2022',
    summary: {
      id: 'Mengelola jadwal dan kelancaran agenda sekolah serta operasional pondok, menerapkan standar kedisiplinan, dan memberikan pembinaan kepada siswa secara persuasif.',
      en: 'Managed daily academic schedules and boarding school operations, maintaining discipline standards and mentoring students persuasively.',
    },
  },
];

export interface SkillCategory {
  title: LocalizedText;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: { id: 'Frontend & Web', en: 'Frontend & Web' },
    skills: ['Next.js', 'React', 'TypeScript (TSX)', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Tailwind CSS', 'Bootstrap', 'Vite', 'ESLint', 'GSAP'],
  },
  {
    title: { id: 'Backend & Database', en: 'Backend & Database' },
    skills: ['PHP (Laravel 10/13, Sanctum)', 'FastAPI', 'Java (Spring Boot)', 'RESTful API', 'PostgreSQL (Neon)', 'Supabase', 'MySQL', 'PL/pgSQL', 'SQLite', 'PHPUnit', 'Zod'],
  },
  {
    title: { id: 'AI & Data Science', en: 'AI & Data Science' },
    skills: ['Python', 'LangChain', 'Retrieval-Augmented Generation (RAG)', 'ChromaDB', 'FAISS', 'Pandas', 'Data Processing', 'Streamlit', 'Google Gemini API', 'scikit-learn (RF/XGBoost)'],
  },
  {
    title: { id: 'Mobile Development', en: 'Mobile Development' },
    skills: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room (SQLite)', 'Google ML Kit', 'Android Studio'],
  },
  {
    title: { id: 'UI/UX & DevOps', en: 'UI/UX & DevOps' },
    skills: ['Figma', 'Adobe Photoshop', 'Illustrator', 'Git / GitHub', 'Vercel', 'Vercel Blob', 'Docker'],
  },
];

export type ProjectId =
  | 'rumahButik'
  | 'spekCerdasAi'
  | 'fikihRag'
  | 'pmiiSaintek'
  | 'badalUmroh';

export type ProjectFilterGroup = 'all' | 'fullstack' | 'ai';

export interface ProjectItem {
  id: ProjectId;
  index: '01' | '02' | '03' | '04' | '05';
  name: string;
  role: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  visualTheme: 'editorial-silk' | 'hardware-grid' | 'citation-arch' | 'civic-monolith' | 'sacred-horizon';
  impactLabel: LocalizedText;
  stack: string[];
  summary: LocalizedText;
  scope: { id: string[]; en: string[] };
  image?: { src: string; alt: string };
  links: ProjectLinkSet & { demoLabel: LocalizedText };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rumahButik',
    index: '01',
    name: 'Rumah Butik',
    role: 'Full-Stack Developer',
    category: 'E-Commerce',
    filterGroup: 'fullstack',
    visualTheme: 'editorial-silk',
    impactLabel: {
      id: 'E-Commerce + Supabase Admin',
      en: 'E-Commerce + Supabase Admin',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vite'],
    summary: {
      id: 'Toko fashion online dengan koleksi dress, kebaya, dan gamis. Dilengkapi katalog produk, halaman detail, keranjang belanja, checkout, akun pengguna, dan panel admin Supabase.',
      en: 'Online fashion storefront with dress, kebaya, and gamis collections. Includes product catalog, detail pages, cart, checkout, user accounts, and a Supabase admin panel.',
    },
    scope: {
      id: [
        'Katalog koleksi, detail produk, keranjang belanja, dan alur checkout.',
        'Halaman akun pengguna (login dan registrasi) serta panel admin.',
        'Integrasi backend dan basis data menggunakan Supabase.',
      ],
      en: [
        'Collection catalog, product details, shopping cart, and checkout flow.',
        'User account pages (login and registration) plus an admin panel.',
        'Backend and database integration powered by Supabase.',
      ],
    },
    image: {
      src: rumahButikImg,
      alt: 'Tampilan antarmuka e-commerce Rumah Butik',
    },
    links: { ...PORTFOLIO_LINKS.projects.rumahButik, demoLabel: { id: 'Live Demo', en: 'Live Demo' } },
  },
  {
    id: 'spekCerdasAi',
    index: '02',
    name: 'SpekCerdas AI',
    role: 'Full-Stack & AI Developer',
    category: 'Applied AI',
    filterGroup: 'ai',
    visualTheme: 'hardware-grid',
    impactLabel: {
      id: 'RandomForest ML + FAISS RAG',
      en: 'RandomForest ML + FAISS RAG',
    },
    stack: ['Python', 'FastAPI', 'React', 'LangChain', 'FAISS'],
    summary: {
      id: 'Aplikasi web konsultasi gadget (laptop dan smartphone) berbasis FastAPI, React, LangChain Agent (Gemini), regresi RandomForest untuk estimasi harga bekas, dan RAG glosarium hardware.',
      en: 'Gadget consultation web app (laptops and smartphones) built with FastAPI, React, LangChain Agent (Gemini), RandomForest used-price estimation, and hardware glossary RAG.',
    },
    scope: {
      id: [
        'Rekomendasi perangkat berbobot dan perbandingan head-to-head berbasis Pandas.',
        'Estimasi harga wajar gadget bekas dengan model RandomForest (scikit-learn).',
        'RAG glosarium hardware (FAISS + PyMuPDF) terhubung ke LangChain Agent.',
      ],
      en: [
        'Weighted device recommendations and head-to-head comparisons using Pandas.',
        'Fair used-price estimation powered by a scikit-learn RandomForest model.',
        'Hardware glossary RAG (FAISS + PyMuPDF) wired to a LangChain Agent.',
      ],
    },
    image: {
      src: spekCerdasImg,
      alt: 'Tampilan antarmuka chatbot SpekCerdas AI',
    },
    links: { ...PORTFOLIO_LINKS.projects.spekCerdasAi, demoLabel: { id: 'Live Demo', en: 'Live Demo' } },
  },
  {
    id: 'fikihRag',
    index: '03',
    name: 'Asisten AI Fikih Terbimbing',
    role: 'Lead AI Developer',
    category: 'Applied AI',
    filterGroup: 'ai',
    visualTheme: 'citation-arch',
    impactLabel: {
      id: 'Hit@4 100% · MRR 0.9667',
      en: 'Hit@4 100% · MRR 0.9667',
    },
    stack: ['Python', 'FastAPI', 'React', 'Hybrid RAG', 'ChromaDB'],
    summary: {
      id: 'Asisten AI fikih citation-first berbasis 3-Tier Agentic Hybrid RAG (ChromaDB/BM25 + RRF) atas 521 chunk korpus tervalidasi, dilengkapi panel Tabayyun, teks Arab RTL, dan antrean HITL.',
      en: 'Citation-first Fiqh AI assistant powered by 3-Tier Agentic Hybrid RAG (ChromaDB/BM25 + RRF) over 521 validated chunks, with a Tabayyun drawer, RTL Arabic cards, and HITL queue.',
    },
    scope: {
      id: [
        'Retrieval hibrida (ChromaDB/TF-IDF + BM25) dengan RRF dan hasil evaluasi Hit@4 100.0% serta MRR 0.9667.',
        'Kartu Khulashah, sitasi inline ke panel Tabayyun, dan tab perbandingan mazhab.',
        'Guardrails anti-injeksi, token streaming SSE, dan audit Human-in-the-Loop (/admin/hitl).',
      ],
      en: [
        'Hybrid retrieval (ChromaDB/TF-IDF + BM25) with RRF achieving 100.0% Hit@4 and 0.9667 MRR.',
        'Khulashah ruling cards, inline citations opening the Tabayyun drawer, and school comparison.',
        'Prompt-injection guardrails, SSE streaming, and a Human-in-the-Loop queue (/admin/hitl).',
      ],
    },
    image: {
      src: fikihAiImg,
      alt: 'Tampilan antarmuka Asisten AI Fikih Terbimbing',
    },
    links: { ...PORTFOLIO_LINKS.projects.fikihRag, demoLabel: { id: 'Live Demo', en: 'Live Demo' } },
  },
  {
    id: 'pmiiSaintek',
    index: '04',
    name: 'PMII Sainskaba',
    role: 'Full-Stack Developer',
    category: 'Full-Stack Web',
    filterGroup: 'fullstack',
    visualTheme: 'civic-monolith',
    impactLabel: {
      id: 'Dual-Driver Blob · Argon2',
      en: 'Dual-Driver Blob · Argon2',
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel Blob', 'Zod'],
    summary: {
      id: 'Platform web PR PMII Sains dan Teknologi UIN SGD Bandung berbasis Next.js App Router dan PostgreSQL (Neon), dengan alur pendaftaran MAPABA, penyimpanan berkas privat, dan admin Argon2.',
      en: 'Web platform for PR PMII Sains dan Teknologi UIN SGD Bandung using Next.js App Router and PostgreSQL (Neon), with MAPABA registration, private uploads, and Argon2 admin auth.',
    },
    scope: {
      id: [
        'Penyimpanan dokumen privat (pas foto & KTM) dua driver (Vercel Blob & lokal) dengan referensi opaque.',
        'Alur pendaftaran MAPABA, cron outbox worker terjadwal, dan validasi skema Zod.',
        'Pengujian integrasi basis data dan alur end-to-end terisolasi menggunakan PGlite.',
      ],
      en: [
        'Private document storage (ID photo & student card) with dual drivers (Vercel Blob & local) and opaque refs.',
        'MAPABA registration flow, scheduled outbox worker, and Zod schema validation.',
        'Isolated database and end-to-end integration tests powered by PGlite.',
      ],
    },
    image: {
      src: pmiiSaintekImg,
      alt: 'Tampilan antarmuka website PR PMII Saintek UIN SGD Bandung',
    },
    links: { ...PORTFOLIO_LINKS.projects.pmiiSaintek, demoLabel: { id: 'Live Demo', en: 'Live Demo' } },
  },
  {
    id: 'badalUmroh',
    index: '05',
    name: 'Badal Umroh',
    role: 'Web Developer',
    category: 'Web Platform',
    filterGroup: 'fullstack',
    visualTheme: 'sacred-horizon',
    impactLabel: {
      id: 'Laporan Harian · Sertifikat',
      en: 'Daily Reports · Certificates',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    summary: {
      id: 'Website layanan badal umroh dan badal haji bagi yang telah wafat, sakit, atau lanjut usia, menampilkan pelaksanaan oleh amil berpengalaman, dokumentasi harian, dan sertifikat digital.',
      en: 'Service website for badal umrah and badal hajj for the deceased, ill, or elderly, highlighting execution by experienced amil, daily documentation, and digital certificates.',
    },
    scope: {
      id: [
        'Struktur informasi layanan badal umroh dan badal haji yang jelas dan ringkas.',
        'Menampilkan alur pelaksanaan oleh amil, laporan foto/video harian, dan sertifikat digital.',
        'Antarmuka web responsif yang nyaman diakses dari mobile maupun desktop.',
      ],
      en: [
        'Clear, structured service pages for badal umrah and badal hajj.',
        'Highlights execution by amil, daily photo/video reports, and digital certificates.',
        'Responsive web interface built for mobile and desktop visitors.',
      ],
    },
    image: {
      src: badalUmrohImg,
      alt: 'Tampilan antarmuka website Badal Umroh & Haji',
    },
    links: { ...PORTFOLIO_LINKS.projects.badalUmroh, demoLabel: { id: 'Live Demo', en: 'Live Demo' } },
  },
];

export interface ProcessStep {
  number: '01' | '02' | '03' | '04' | '05';
  title: LocalizedText;
  description: LocalizedText;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { id: 'Memahami kebutuhan', en: 'Discover & Define' },
    description: {
      id: 'Membedah kebutuhan pengguna, tujuan produk, dan batasan teknis secara terukur.',
      en: 'Unpacking user requirements, product goals, and technical constraints.',
    },
  },
  {
    number: '02',
    title: { id: 'Arsitektur sistem', en: 'System Architecture' },
    description: {
      id: 'Merancang struktur basis data, kontrak API, dan alur state agar mudah dikembangkan.',
      en: 'Designing database structure, API contracts, and state flow so the system stays easy to extend.',
    },
  },
  {
    number: '03',
    title: { id: 'Antarmuka editorial & motion', en: 'Editorial UI & Motion' },
    description: {
      id: 'Membangun identitas visual tenang, kontras tajam, dan koreografi motion 2D 60fps yang fungsional.',
      en: 'Building a calm visual identity, crisp contrast, and purposeful 60fps 2D motion choreography.',
    },
  },
  {
    number: '04',
    title: { id: 'Bangun dan optimalkan', en: 'Build & Optimize' },
    description: {
      id: 'Implementasi kode bersih TypeScript/Python, optimasi ukuran bundle, dan uji lintas layar.',
      en: 'Clean TypeScript/Python implementation, bundle optimization, and cross-screen verification.',
    },
  },
  {
    number: '05',
    title: { id: 'Rilis dan iterasi', en: 'Deliver & Iterate' },
    description: {
      id: 'Deployment siap produksi di Vercel, header keamanan rapi, dan iterasi berbasis umpan balik nyata.',
      en: 'Production-ready deployment on Vercel, hardened security headers, and real-feedback iteration.',
    },
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: { id: 'Profil', en: 'Profile' } },
  { id: 'pillars', label: { id: 'Keahlian', en: 'Pillars' } },
  { id: 'works', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'credentials', label: { id: 'Kredensial', en: 'Credentials' } },
  { id: 'connect', label: { id: 'Kontak', en: 'Contact' } },
] as const;
