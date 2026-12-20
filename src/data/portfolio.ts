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
  shortName: 'Haikal Imani',
  role: {
    id: 'Full-Stack Web & Applied AI Developer',
    en: 'Full-Stack Web & Applied AI Developer',
  },
  location: 'Bandung & Bogor, Indonesia',
  institution: 'UIN Sunan Gunung Djati Bandung',
  degree: {
    id: 'S1 Teknik Informatika (Semester 5)',
    en: 'B.Sc. in Informatics Engineering (5th Semester)',
  },
  languages: {
    id: 'Bahasa Indonesia (Native), Inggris (Working)',
    en: 'Indonesian (Native), English (Working)',
  },
  heroSummary: {
    id: 'Mahasiswa Teknik Informatika semester 5 di UIN Sunan Gunung Djati Bandung. Membangun aplikasi web dengan Next.js, React, dan Laravel, serta asisten AI berbasis RAG.',
    en: '5th-semester Informatics Engineering student at UIN Sunan Gunung Djati Bandung. I build web apps with Next.js, React, and Laravel, plus RAG-based AI assistants.',
  },
  aboutParagraphs: {
    id: [
      'Saya terbiasa mengerjakan produk web dari awal sampai tayang: merancang struktur database PostgreSQL atau MySQL, menyusun API dengan Next.js atau FastAPI, sampai merapikan tampilan responsif di browser.',
      'Belakangan saya banyak fokus di sistem Retrieval-Augmented Generation (RAG) supaya jawaban AI bisa dirujuk langsung ke sumber dokumen, bukan asal menebak. Di luar web, saya juga mengerjakan aplikasi Android native dengan Kotlin dan Jetpack Compose.',
    ],
    en: [
      'I build web applications end-to-end: modeling PostgreSQL or MySQL schemas, writing APIs with Next.js or FastAPI, and finishing clean responsive interfaces.',
      'Recently most of my focus has been on Retrieval-Augmented Generation (RAG) so AI answers trace back to real source documents instead of guessing. Outside web work, I also build native Android apps with Kotlin and Jetpack Compose.',
    ],
  },
  availability: {
    id: 'Terbuka untuk magang, posisi junior, atau full-time di Bandung, Bogor, hybrid, maupun remote.',
    en: 'Open to internships, junior roles, or full-time positions in Bandung, Bogor, hybrid, or remote.',
  },
} as const;

export interface EducationEntry {
  institution: string;
  program: LocalizedText;
  period: LocalizedText;
  location: string;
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
    location: 'Bandung',
    focus: {
      id: 'Software Engineering, Full-Stack Web, Mobile Android, dan Applied AI.',
      en: 'Software Engineering, Full-Stack Web, Mobile Android, and Applied AI.',
    },
  },
  {
    institution: 'SMA Tahfizh Al Basyir',
    program: { id: 'Jurusan IPA', en: 'Natural Sciences Track (IPA)' },
    period: { id: '2021 - 2024', en: '2021 - 2024' },
    location: 'Bogor',
  },
];

export interface ExperienceEntry {
  organization: string;
  role: LocalizedText;
  period: string;
  location: string;
  summary: LocalizedText;
}

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    organization: 'PMII Rayon Sains dan Teknologi, UIN SGD Cab. Kab. Bandung',
    role: { id: 'Sekretaris Umum', en: 'Secretary General' },
    period: 'Sep 2026 - Sekarang',
    location: 'Bandung',
    summary: {
      id: 'Mengelola administrasi kesekretariatan pengurus rayon serta koordinasi dokumen dan jadwal kegiatan sebagai Sekretaris Pelaksana Pelantikan Pengurus.',
      en: 'Handles secretariat administration for the rayon board and coordinates documents and schedules as Executive Secretary for the board inauguration.',
    },
  },
  {
    organization: 'Sulbiee Hijab',
    role: { id: 'Web Developer', en: 'Web Developer' },
    period: 'Jan 2019 - Agu 2024',
    location: 'Indonesia',
    summary: {
      id: 'Membangun dan merawat website Sulbiee Hijab untuk menampilkan produk dan menjaga kehadiran digital brand.',
      en: 'Built and maintained the Sulbiee Hijab website for product presentation and online brand presence.',
    },
  },
  {
    organization: 'ISPPA',
    role: { id: 'Sekretaris Umum', en: 'Secretary General' },
    period: 'Sep 2022 - Sep 2023',
    location: 'Bogor',
    summary: {
      id: 'Menyusun administrasi dan proposal kegiatan, membuat materi visual dengan Photoshop dan Illustrator, serta ikut menyunting video dokumentasi.',
      en: 'Prepared administration and event proposals, designed visual assets in Photoshop and Illustrator, and edited event documentation videos.',
    },
  },
  {
    organization: 'WA Tarbiatul Adab',
    role: { id: "Koordinator Ta'lim & Teaching Assistant", en: "Ta'lim Coordinator & Teaching Assistant" },
    period: 'Des 2021 - Des 2022',
    location: 'Bogor',
    summary: {
      id: 'Mengatur jadwal akademik dan operasional harian asrama, menjaga kedisiplinan, dan mendampingi siswa.',
      en: 'Coordinated daily academic and boarding schedules, maintained discipline standards, and mentored students.',
    },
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

export interface SkillCategory {
  title: LocalizedText;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: { id: 'Frontend', en: 'Frontend' },
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  },
  {
    title: { id: 'Backend & Database', en: 'Backend & Database' },
    skills: ['PHP (Laravel 10/13, Sanctum)', 'FastAPI', 'Java (Spring Boot)', 'PostgreSQL', 'Supabase', 'MySQL', 'SQLite', 'Zod'],
  },
  {
    title: { id: 'AI & Data', en: 'AI & Data' },
    skills: ['Python', 'LangChain', 'RAG', 'ChromaDB', 'FAISS', 'Pandas', 'Data Processing', 'scikit-learn', 'XGBoost'],
  },
  {
    title: { id: 'Mobile & Tools', en: 'Mobile & Tools' },
    skills: ['Kotlin', 'Jetpack Compose', 'Room', 'Google ML Kit', 'Git', 'Docker', 'Figma', 'Photoshop'],
  },
];

export type ProjectId =
  | 'fikihRag'
  | 'rumahButik'
  | 'spekCerdasAi'
  | 'pmiiSaintek'
  | 'badalUmroh';

export type ProjectFilterGroup = 'all' | 'web' | 'ai';

export interface ProjectItem {
  id: ProjectId;
  featured?: boolean;
  name: string;
  role: string;
  year: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  highlight?: LocalizedText;
  stack: string[];
  summary: LocalizedText;
  scope: { id: string[]; en: string[] };
  image: { src: string; alt: string };
  links: ProjectLinkSet;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fikihRag',
    featured: true,
    name: 'Asisten AI Fikih Terbimbing',
    role: 'Lead AI Developer',
    year: '2026',
    category: 'Applied AI',
    filterGroup: 'ai',
    highlight: {
      id: 'Hit@4 100%, MRR 0.9667, 521 chunk korpus',
      en: '100% Hit@4, 0.9667 MRR, 521 corpus chunks',
    },
    stack: ['Python', 'FastAPI', 'React', 'ChromaDB', 'BM25'],
    summary: {
      id: 'Asisten penelusuran literatur fikih dengan arsitektur Hybrid RAG yang selalu menyertakan sitasi ke sumber asli (Fatwa MUI dan kitab kuning), dilengkapi panel verifikasi Tabayyun dan antrean audit manusia.',
      en: 'Fiqh literature search assistant using a Hybrid RAG pipeline that cites original sources inline (MUI rulings and classical texts), with a verification drawer and human review queue.',
    },
    scope: {
      id: [
        'Pencarian hibrida (ChromaDB/TF-IDF dan BM25) dengan Reciprocal Rank Fusion pada 521 chunk tervalidasi.',
        'Kartu kesimpulan hukum, sitasi inline ke panel Tabayyun, teks Arab RTL, dan perbandingan mazhab.',
        'Guardrails anti-injeksi, token streaming SSE, dan halaman audit Human-in-the-Loop.',
      ],
      en: [
        'Hybrid retrieval (ChromaDB/TF-IDF and BM25) with Reciprocal Rank Fusion over 521 validated chunks.',
        'Structured summary cards, inline citations opening the source drawer, RTL Arabic text, and school comparison.',
        'Prompt-injection guardrails, SSE token streaming, and a Human-in-the-Loop review queue.',
      ],
    },
    image: {
      src: fikihAiImg,
      alt: 'Antarmuka Asisten AI Fikih Terbimbing',
    },
    links: PORTFOLIO_LINKS.projects.fikihRag,
  },
  {
    id: 'rumahButik',
    name: 'Rumah Butik',
    role: 'Full-Stack Developer',
    year: '2026',
    category: 'E-Commerce',
    filterGroup: 'web',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    summary: {
      id: 'Toko fashion online dengan katalog dress, kebaya, dan gamis, alur keranjang sampai checkout, akun pengguna, dan panel admin berbasis Supabase.',
      en: 'Online fashion storefront for dress, kebaya, and gamis collections with cart, checkout, user accounts, and a Supabase admin panel.',
    },
    scope: {
      id: [
        'Katalog koleksi, detail produk, keranjang belanja, dan alur checkout.',
        'Autentikasi akun pengguna (login dan registrasi) serta panel admin.',
        'Penyimpanan data dan backend menggunakan Supabase.',
      ],
      en: [
        'Collection catalog, product detail pages, shopping cart, and checkout flow.',
        'User authentication (login and registration) and admin panel.',
        'Backend and database powered by Supabase.',
      ],
    },
    image: {
      src: rumahButikImg,
      alt: 'Antarmuka toko online Rumah Butik',
    },
    links: PORTFOLIO_LINKS.projects.rumahButik,
  },
  {
    id: 'spekCerdasAi',
    name: 'SpekCerdas AI',
    role: 'Full-Stack & AI Developer',
    year: '2026',
    category: 'Applied AI',
    filterGroup: 'ai',
    stack: ['Python', 'FastAPI', 'React', 'LangChain', 'FAISS'],
    summary: {
      id: 'Aplikasi konsultasi laptop dan smartphone untuk membandingkan spesifikasi, menaksir harga bekas dengan model RandomForest, dan membaca glosarium hardware.',
      en: 'Laptop and smartphone advisor for head-to-head comparisons, used-price estimates via RandomForest regression, and hardware glossary lookup.',
    },
    scope: {
      id: [
        'Rekomendasi perangkat dan perbandingan head-to-head dengan Pandas.',
        'Estimasi harga bekas memakai model RandomForest (scikit-learn).',
        'RAG glosarium hardware (FAISS dan PyMuPDF) terhubung ke LangChain Agent.',
      ],
      en: [
        'Weighted recommendations and side-by-side comparisons with Pandas.',
        'Used-price estimation powered by a scikit-learn RandomForest model.',
        'Hardware glossary RAG (FAISS and PyMuPDF) wired to a LangChain Agent.',
      ],
    },
    image: {
      src: spekCerdasImg,
      alt: 'Antarmuka SpekCerdas AI',
    },
    links: PORTFOLIO_LINKS.projects.spekCerdasAi,
  },
  {
    id: 'pmiiSaintek',
    name: 'PMII Sainskaba',
    role: 'Full-Stack Developer',
    year: '2026',
    category: 'Full-Stack Web',
    filterGroup: 'web',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel Blob'],
    summary: {
      id: 'Website resmi PR PMII Sains dan Teknologi UIN SGD Bandung dengan pendaftaran MAPABA, unggah dokumen privat, dan autentikasi admin Argon2.',
      en: 'Official site for PR PMII Sains dan Teknologi UIN SGD Bandung featuring MAPABA registration, private document uploads, and Argon2 admin auth.',
    },
    scope: {
      id: [
        'Penyimpanan berkas privat (pas foto dan KTM) dua driver (Vercel Blob dan lokal) dengan referensi opaque.',
        'Alur pendaftaran MAPABA, worker outbox terjadwal, dan validasi skema Zod.',
        'Pengujian integrasi basis data dan alur end-to-end dengan PGlite.',
      ],
      en: [
        'Private document storage (ID photo and student card) using dual drivers (Vercel Blob and local).',
        'MAPABA registration workflow, scheduled outbox worker, and Zod schema validation.',
        'Isolated database and end-to-end integration tests with PGlite.',
      ],
    },
    image: {
      src: pmiiSaintekImg,
      alt: 'Antarmuka website PR PMII Saintek UIN SGD Bandung',
    },
    links: PORTFOLIO_LINKS.projects.pmiiSaintek,
  },
  {
    id: 'badalUmroh',
    name: 'Badal Umroh',
    role: 'Web Developer',
    year: '2025',
    category: 'Web Platform',
    filterGroup: 'web',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    summary: {
      id: 'Website layanan badal umroh dan badal haji dengan penjelasan paket, alur pelaksanaan amil, laporan dokumentasi harian, dan sertifikat digital.',
      en: 'Service website for badal umrah and badal hajj detailing packages, execution workflow, daily media documentation, and digital certificates.',
    },
    scope: {
      id: [
        'Halaman informasi paket layanan badal umroh dan badal haji.',
        'Penjelasan alur pelaksanaan, dokumentasi foto/video harian, dan sertifikat digital.',
        'Tampilan responsif untuk perangkat mobile maupun desktop.',
      ],
      en: [
        'Clear service pages covering badal umrah and badal hajj packages.',
        'Overview of execution steps, daily photo/video reports, and digital certificates.',
        'Responsive layout built for both mobile and desktop visitors.',
      ],
    },
    image: {
      src: badalUmrohImg,
      alt: 'Antarmuka website Badal Umroh & Haji',
    },
    links: PORTFOLIO_LINKS.projects.badalUmroh,
  },
];

export interface FocusArea {
  id: 'fullstack' | 'ai' | 'android' | 'ui' | 'leadership';
  index: string;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  note: LocalizedText;
  stackLine: string;
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'fullstack',
    index: '01',
    label: { id: 'Full-Stack Web', en: 'Full-Stack Web' },
    title: { id: 'Full-Stack Web', en: 'Full-Stack Web' },
    description: {
      id: 'Merancang dan membangun aplikasi web lengkap dari struktur database PostgreSQL atau MySQL, autentikasi, API, sampai antarmuka siap pakai. Dipraktikkan di Rumah Butik, PMII Sainskaba, dan Badal Umroh.',
      en: 'Designing and shipping end-to-end web apps from PostgreSQL or MySQL schemas, auth, and APIs through responsive interfaces. Applied in Rumah Butik, PMII Sainskaba, and Badal Umroh.',
    },
    note: {
      id: 'Fokus pada struktur kode yang rapi, validasi skema data, dan penyimpanan dokumen privat.',
      en: 'Focused on maintainable structure, schema validation, and private file storage.',
    },
    stackLine: 'Next.js · React · TypeScript · Laravel · PostgreSQL · Supabase',
  },
  {
    id: 'ai',
    index: '02',
    label: { id: 'Applied AI & RAG', en: 'Applied AI & RAG' },
    title: { id: 'Applied AI & RAG', en: 'Applied AI & RAG' },
    description: {
      id: 'Membangun asisten AI yang merujuk dokumen asli lewat Hybrid RAG (BM25 + vektor) agar jawaban bisa diverifikasi, lengkap dengan sitasi inline dan antrean audit manusia pada Asisten AI Fikih.',
      en: 'Building AI assistants grounded in source documents via Hybrid RAG (BM25 + vectors) with inline citations and human review queues, demonstrated in Asisten AI Fikih.',
    },
    note: {
      id: 'Tercatat evaluasi retrieval Hit@4 100% dan MRR 0.9667 pada korpus 521 chunk.',
      en: 'Evaluated at 100% Hit@4 and 0.9667 MRR across a 521-chunk corpus.',
    },
    stackLine: 'Python · FastAPI · LangChain · ChromaDB · FAISS · scikit-learn',
  },
  {
    id: 'android',
    index: '03',
    label: { id: 'Android Native', en: 'Native Android' },
    title: { id: 'Android Native', en: 'Native Android' },
    description: {
      id: 'Mengembangkan aplikasi Android native dengan Kotlin dan Jetpack Compose, penyimpanan lokal Room, serta integrasi fitur cerdas berbasis Google ML Kit.',
      en: 'Developing native Android apps with Kotlin and Jetpack Compose, local Room persistence, and on-device capabilities powered by Google ML Kit.',
    },
    note: {
      id: 'Melengkapi kemampuan web sehingga produk bisa menjangkau perangkat mobile secara langsung.',
      en: 'Complements web engineering so products can ship directly on Android devices.',
    },
    stackLine: 'Kotlin · Jetpack Compose · Room · Google ML Kit',
  },
  {
    id: 'ui',
    index: '04',
    label: { id: 'UI & Responsif', en: 'UI & Responsive' },
    title: { id: 'Antarmuka & Responsif', en: 'UI & Responsive Craft' },
    description: {
      id: 'Menjaga keterbacaan tipografi, kontras warna yang nyaman, navigasi keyboard, dan layout yang tetap proporsional dari layar 320px hingga desktop lebar.',
      en: 'Prioritizing typography legibility, accessible contrast, keyboard navigation, and layouts that stay balanced from 320px phones to wide desktops.',
    },
    note: {
      id: 'Diuji langsung lintas ukuran layar agar setiap interaksi terasa natural.',
      en: 'Tested across viewports so every interaction stays natural and reliable.',
    },
    stackLine: 'Tailwind CSS · Vite · Framer Motion · Figma',
  },
  {
    id: 'leadership',
    index: '05',
    label: { id: 'Organisasi', en: 'Leadership' },
    title: { id: 'Organisasi & Kolaborasi', en: 'Leadership & Collaboration' },
    description: {
      id: 'Aktif sebagai Sekretaris Umum di PMII Rayon Sains dan Teknologi serta pernah menjabat di ISPPA dan Teaching Assistant di WA Tarbiatul Adab, terbiasa mengoordinasikan jadwal, dokumen, dan tim.',
      en: 'Active as Secretary General at PMII Rayon Sains dan Teknologi, with prior roles at ISPPA and WA Tarbiatul Adab coordinating schedules, documentation, and teams.',
    },
    note: {
      id: 'Membantu komunikasi yang jelas saat mengerjakan proyek bersama tim lintas peran.',
      en: 'Supports clear communication when shipping projects with cross-functional teams.',
    },
    stackLine: 'Sulbiee Hijab · PMII Saintek · ISPPA · WA Tarbiatul Adab',
  },
];

export const NAV_ITEMS = [
  { id: 'focus', label: { id: 'Fokus', en: 'Focus' } },
  { id: 'projects', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'experience', label: { id: 'Kredensial', en: 'Credentials' } },
  { id: 'contact', label: { id: 'Kontak', en: 'Contact' } },
] as const;
