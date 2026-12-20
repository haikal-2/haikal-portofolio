# Dark Cinematic Motion Portfolio — Full In-Place Overhaul Spec (Zero 3D)

- **Project:** `haikal-3d-portfolio` (`C:\Users\m haikal\haikal_3d_portfolio_kit`)
- **Strategy:** **In-Place Refactor** (preserve all authentic data, 5 live projects, CV PDF, bilingual `ID / EN`, modals, and Vitest setup; overhaul 100% of visual theme, sections, typography, CSS tokens, and motion architecture).
- **Current Gate:** **GATE 1 (Plan, Design System & Spec Lock — AWAITING USER APPROVAL)**
- **Zero-3D Mandate:** Complete removal of Three.js / WebGL / `@react-three/fiber` / `@react-three/drei`.

---

## 1. Baseline Metrics (BEFORE Overhaul)

Measured directly from current `dist/assets`:
- **Total `dist/assets`:** `1,992,571 bytes` (**`1,945.9 KB`**)
- **Three.js / 3D chunks to be eliminated:**
  - `vendor-three-Bgx6wEA8.js`: **`823,307 bytes` (`804.0 KB`)**
  - `OrbitalShowcase-LrKdcXMC.js`: **`74,777 bytes` (`73.0 KB`)**
  - **Projected savings:** **~`898 KB` removed** (~46% of total assets, >60% of total JS payload) before adding lightweight 2D Canvas particles + Framer Motion transitions.
- **Other baseline JS/CSS:**
  - `index.js`: `229,958 bytes` (`224.6 KB`)
  - `vendor-scroll.js` (GSAP + Lenis): `135,239 bytes` (`132.1 KB`)
  - `vendor-motion.js` (Framer Motion): `119,624 bytes` (`116.8 KB`)
  - `index.css`: `44,992 bytes` (`43.9 KB`)
- **Unused packages to remove:** `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@fontsource/caveat`, `@fontsource/allison` (replacing script accent with editorial serif `Cormorant Garamond`).
- **Package to activate:** `@fontsource-variable/cormorant-garamond` (already installed in `package.json`, import in `src/main.tsx`).
- **Dead assets to delete after zero-ref check:** `src/assets/haikal_cutout.png`, `src/assets/haikal_editorial_bw.webp`, `src/assets/haikal_editorial_bw-440.webp`, `assets/haikal_cutout.png`.

---

## 2. Design System Tokens (`src/index.css` — Dark Cinematic AAA, Anti-Slop)

Strict anti-slop discipline: **zero neon violet/blue gradients, zero gaudy glassmorphism, zero excessive glows, zero generic SaaS cards, zero placeholder copy.**

| Token | Value | Usage |
| --- | --- | --- |
| `--bg-obsidian` | `#07080A` | Primary page canvas, hero base, navbar scrolled surface (`rgba(7,8,10,0.85)`) |
| `--bg-chamber` | `#0D1015` | Alternating section ground, pillar stage ambient base, footer band |
| `--bg-slate` | `#141820` | Elevated editorial poster cards, modal sheets, form input wells |
| `--ink-bone` | `#F2EFE9` | Primary headings, body emphasis, monogram SVG (`currentColor`) |
| `--ink-muted` | `#A5AAB3` | Secondary prose (tuned for WCAG AA >= 7:1 on `#07080A` and >= 5.6:1 on `#141820`) |
| `--ink-dim` | `#7A818D` | Metadata labels, index numbers (non-critical decorative accents) |
| `--accent-champagne` | `#C8B273` | Fine hairline active rules, status dots, subtle rim-light / active state |
| `--accent-champagne-soft` | `#D6C38E` | Hover highlight text & borders on champagne controls |
| `--hairline` | `rgba(242, 239, 233, 0.14)` | Crisp 1px architectural dividers, ghost button borders, card rims |
| `--hairline-strong` | `rgba(242, 239, 233, 0.28)` | Active/hover card edges, focused input outlines |
| `--danger` | `#E07A7A` | Muted editorial crimson for form validation errors (readable on `#141820`) |

### Typography Pairing
- **Display Condensed (`--font-display`):** `Anton` (monumental `HAIKAL`, `PROYEK PILIHAN`)
- **Editorial Serif (`--font-serif`):** `Cormorant Garamond Variable` (pillar titles, `Kredensial & Proses`, italic editorial contrast)
- **Clean Sans (`--font-sans`):** `Inter Variable` (crisp readable UI copy & descriptions)
- **Technical Mono (`--font-mono`):** `JetBrains Mono Variable` (wide-tracked nav, stack strips, index codes, ghost CTA buttons, metrics)

### Texture & Scrim System
- **Film Grain Overlay:** Ultra-subtle SVG `<feTurbulence>` noise texture fixed at `opacity: 0.032`, `pointer-events: none`, zero scroll jank.
- **Vignette Scrims:** Radial/linear obsidian edge fades (`#07080A` -> `transparent`) blending portrait cutout and atmospheric pillar backdrops seamlessly with no hard rectangular edges.
- **Motion Curve:** Editorial weighted ease `[0.22, 1, 0.36, 1]` and `power3.out` (GSAP); respect `prefers-reduced-motion: reduce` globally.

---

## 3. Exact Vector Brand Mark (`src/components/ui/BrandMark.tsx`)

Traced directly from the attached monogram image (`media_1797765883140_89dc22ba.png`) with **180° rotational symmetry** and verified against the original binary mask (**`95.41%` IoU**):

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <path
    d="M18 10 H22 C31.8 10 37.8 18.8 37.8 29.8 V52 C28 56 21.7 63.8 18 72 Z"
    fill="currentColor"
  />
  <path
    d="M18 110 H22.5 C32 109.6 37.8 100.8 37.8 89.2 C37.8 74.1 42.6 68.4 60 68.4 C88.8 68.4 102.8 53.4 102 21.4 V10 H97.5 C88 10.4 82.2 19.2 82.2 30.8 C82.2 45.9 77.4 51.6 60 51.6 C31.2 51.6 17.2 66.6 18 98.6 Z"
    fill="currentColor"
  />
  <path
    d="M102 110 H98 C88.2 110 82.2 101.2 82.2 90.2 V68 C92 64 98.3 56.2 102 48 Z"
    fill="currentColor"
  />
</svg>
```

**Integration Points:**
1. **`src/components/ui/BrandMark.tsx`**: Reusable vector component (`size`, `className`, `aria-hidden`), `fill="currentColor"`.
2. **`Navbar.tsx`**: Left anchor monogram in `#F2EFE9` with subtle hover luminance (`hover:text-[#D6C38E]`).
3. **`FooterConnect.tsx`**: Brand signature block monogram (`44px`).
4. **Preloader (`Preloader.tsx`)**: Ultra-fast, subtle reveal (`<= 750ms`, skipped immediately under `prefers-reduced-motion` and session-gated so repeat visits don't stall).
5. **`public/favicon.svg`**: `#F2EFE9` monogram centered inside `#07080A` rounded square (`rx="16"`) with crisp hairline border `rgba(242,239,233,0.16)`.
6. **`public/og-cover.svg` & `public/og-cover.png`**: Dark cinematic `1200×630` card on `#07080A` with `<BrandMark />`, monumental `HAIKAL`, subtitle `Next.js · React/TypeScript · FastAPI Hybrid RAG · Supabase/PostgreSQL`, and champagne hairline frame.

---

## 4. 5-Band Cinematic Architecture & Component Map

### Persistent Chrome
- **`src/components/layout/Navbar.tsx`**
  - Left: `<BrandMark />` (scrolls to `#hero`).
  - Center: Wide-tracked uppercase nav (`PROFIL`, `KEAHLIAN`, `PROYEK`, `KREDENSIAL`, `KONTAK`) with Framer Motion `layoutId="nav-active-rule"` champagne hairline underline.
  - Right: `ID | EN` toggle, compact GitHub/LinkedIn icon links (`rel="noopener noreferrer"`), and crisp hairline ghost CTA `CV RINGKAS`.
  - Scroll behavior: Transparent at top -> `bg-[#07080A]/85 backdrop-blur-md border-b border-[var(--hairline)]` after `24px`.
  - Mobile (`<1024px`): Accessible slide-down drawer + Escape close.

- **`src/components/ui/Preloader.tsx`** (minimal, non-blocking)
  - Centered `<BrandMark />` fade/draw + hairline progress rule fading out smoothly in `~650ms` (instant bypass under `prefers-reduced-motion`).

### Band 1 — Full-Bleed Cinematic Hero (`src/sections/HeroCinematic.tsx`)
*(Adapts Reference Hero)*
- Height: exact `h-[100svh] min-h-[580px]` — **100% above the fold** on `375×812`, `768×1024`, `1366×768`, and `1440×900`.
- Background layers (zero WebGL):
  1. Obsidian radial vignette + atmospheric tonal light shaft from top-center.
  2. Faint oversized architectural silhouette / masked texture behind title.
  3. **`src/components/motion/AmbientParticles.tsx`**: Pure **Canvas 2D** ultra-fine dust/ember drift (max ~55 particles desktop, ~25 mobile, DPR capped at `1.5`, paused automatically via `IntersectionObserver` when off-screen and fully stopped when `prefers-reduced-motion: reduce`).
  4. Subtle film grain overlay.
- Centerpiece stack:
  - Monumental **`HAIKAL`** (`Anton`, `clamp(4.8rem, 15.5vw, 12.5rem)`, staggered `clip-path` upward reveal).
  - Wide-tracked subtitle **`MUHAMMAD HAIKAL FADHIL IMANI`** (`JetBrains Mono`, tracking `0.28em`).
  - Sharp 1-line descriptor: `Full-Stack Web · Native Android · Applied AI / Hybrid RAG`.
  - Ghost editorial CTAs with left-to-right champagne fill sweep: `[ UNDUH CV ]` (primary hairline border filled subtly) and `[ JELAJAHI PROYEK ]` (quiet ghost).
- Bottom Hero Bar (`border-t` ultra-subtle):
  - Left: `UIN SGD BANDUNG`
  - Center: `NEXT.JS · REACT · FASTAPI · KOTLIN · SUPABASE`
  - Right: `TERBUKA: MAGANG · JUNIOR · FULL-TIME 2026` (subtle champagne dot).

### Band 2 — Interactive Engineering Pillar Stage (`src/sections/PillarShowcase.tsx`)
*(Adapts Reference "Ethan Winters" Stage — Full 3D Replacement)*
- **5 Interactive Pillars** in `src/data/portfolio.ts` (`ENGINEERING_PILLARS`):
  1. `full-stack`: **Full-Stack Web** (`Next.js · React · TypeScript · Supabase · PostgreSQL`) — warm ivory/bone rim light
  2. `applied-ai`: **Applied AI & RAG** (`Python · FastAPI · LangChain · ChromaDB · FAISS`) — muted champagne-amber rim light
  3. `android`: **Android Native** (`Kotlin · Jetpack Compose · Room SQLite`) — cool silver-slate rim light
  4. `ui-motion`: **UI/UX & Motion** (`Figma · Tailwind CSS · GSAP · Framer Motion`) — soft alabaster rim light
  5. `leadership`: **Leadership & Admin** (`PMII Sainskaba · ISPPA · Technical Lead`) — warm bronze-gold rim light
- Layout:
  - Left column: Large **Cormorant Garamond** serif pillar title (`clamp(2.4rem, 4.4vw, 3.8rem)`), crisp narrative, 2–3 compact *micro-metrics*, ghost button `[ BUKA DETAIL / CV ]`.
  - Center stage: Haikal's **full-color cutout portrait** (`haikal_editorial_color.webp`) seamlessly blended into `#0D1015` via bottom gradient mask (`mask-image: linear-gradient(...)`) + subtle color-temperature rim-light aura shifting smoothly with the active pillar + pointer-driven micro-parallax (disabled on coarse pointers & reduced motion).
  - Right column: Vertical rail of 5 pillar index thumbnails/monograms + concise bottom-right technical focus note.
  - Bottom-center: **5 Circular Medallion Selectors** with active champagne ring, keyboard `ArrowLeft`/`ArrowRight` support, and `AnimatePresence` crossfade transitions.

### Band 3 — Selected Works Poster Showcase (`src/sections/WorksShowcase.tsx`)
*(Adapts Reference "EDICIONES" Showcase)*
- Centered monumental condensed heading **`PROYEK PILIHAN`** + compact subtitle + filter buttons (`Semua (5)`, `Web & Full-Stack (3)`, `AI & RAG (2)`) with Framer Motion `layoutId` active pill.
- Atmospheric dark poster grid (`md:grid-cols-2 lg:grid-cols-3`, all **5 live projects**: `Rumah Butik`, `SpekCerdas AI`, `Asisten AI Fikih Terbimbing`, `PMII Sainskaba`, `Badal Umroh`):
  - **16:10 Poster Header with dark bottom scrim:** Unique bespoke editorial cover artwork/composition per project (clean geometric architectural motifs + index watermark + live UI accent palette kept muted within obsidian/champagne/bone harmony; optionally replaced with real Playwright screenshots if live sites render cleanly during Gate 3). **Zero empty placeholders.**
  - Title + role/category mono label.
  - Concise technical scope bullets (`2–3` tight bullets from verified repo data).
  - Impact chip/highlight + bottom metadata bar: stack tags bottom-left, ghost button `[ BUKA STUDI KASUS ]` + quick `GitHub` / `Live` icon links (`rel="noopener noreferrer"`).
  - Motion: GSAP ScrollTrigger staggered entrance + ultra-subtle CSS pointer tilt & hairline sheen on hover + smooth Framer Motion `layout` filter reordering.

### Band 4 — Credentials & Journey Interactive Carousel (`src/sections/CredentialsCarousel.tsx`)
*(Adapts Reference "Locaciones Jugables" Carousel)*
- Asymmetric 2-column spread:
  - Left column: Large **Cormorant Garamond** serif heading (`Kredensial & Proses`), concise summary, 3 tab filters (`Rekam Jejak`, `Matriks Skill`, `Cara Kerja 01–05`), and crisp hairline carousel controls `[ ← ] [ → ]` + progress index (`01 / 07`).
  - Right column: **Horizontal Interactive Card Slider** (pointer drag/swipe + snap scroll + button navigation + keyboard arrows) with atmospheric vertical dark poster cards (`aspect-[3/4]` or `min-h-[340px]`):
    - **Rekam Jejak (7 cards):** UIN Sunan Gunung Djati Bandung, SMA Tahfizh Al Basyir, Cisco Networking Academy, Oracle Academy, Dicoding Indonesia, PMII Rayon Sains & Teknologi, ISPPA.
    - **Matriks Skill (5 cards):** Frontend & Web, Backend & Database, Mobile Development, AI & Data Science, UI/UX & DevOps.
    - **Cara Kerja (5 cards):** `01` Discover -> `02` Architecture -> `03` Interface & Motion -> `04` Build & Optimize -> `05` Deliver & Iterate.

### Band 5 — Cinematic Footer & Direct Contact (`src/sections/FooterConnect.tsx`)
- Banded dark obsidian `#0D1015` surface with hairline top rule:
  - Left: Editorial serif availability headline, `PROFILE.availability`, email/phone copy action, `Unduh CV (PDF)` & `CV Ringkas` buttons.
  - Right: Minimal dark paper contact form (`#141820` surface, hairline inputs, `import.meta.env.VITE_CONTACT_FORM_ENDPOINT`, hidden honeypot `website` field, `maxLength` caps, inline validation, 10s `AbortController` timeout, graceful `mailto:` + copy-draft fallback).
- Bottom Identity Bar: `<BrandMark />` monogram "H" in `#F2EFE9`, full name & location, directory nav links, socials (Email, WhatsApp, GitHub, LinkedIn — all `rel="noopener noreferrer"`), copyright `© 2026`, and smooth `Back to Top`.

### Dark Cinematic Modals & Focus Trap
- **`src/hooks/useFocusTrap.ts`**: Traps `Tab` / `Shift+Tab` inside active dialog, restores focus on close, closes on `Escape`.
- **`src/components/ui/ProjectModal.tsx`** & **`src/components/ui/RecruiterQuickModal.tsx`**: Restyled to `#0D1015` / `#141820` with `#F2EFE9` bone ink, `#C8B273` champagne accents, crisp hairline borders, full focus trap, and print-friendly white override on `@media print`.
- **`src/components/ui/Toast.tsx`**: Restyled to match dark obsidian surface with subtle champagne/crimson status rule.

---

## 5. `@pm` — Copy & Data Alignment Plan (`src/data/portfolio.ts`)
- Update `PROFILE.tagline`, `PROFILE.academicFocus`, `PROFILE.bio` (both `id` & `en`) to lead cleanly with **Next.js, React/TypeScript, FastAPI/Python Hybrid RAG, Supabase/PostgreSQL** and **Native Android Kotlin** as supporting capability (no longer claiming Laravel as headline stack; keep `Laravel 10` truthfully inside `SKILL_CATEGORIES`).
- Add `ENGINEERING_PILLARS: EngineeringPillar[]` (5 items replacing `TECH_TILES` and `CRAFT_DOMAINS`).
- Add `impactLabel: LocalizedText` (verified concise metrics: `Hit@4 100% · MRR 0.9667`, `RandomForest + FAISS RAG`, `Dual-Driver Blob · Argon2`, etc.) and `visualTheme` key to each of the 5 `PROJECTS`.
- Update `NAV_ITEMS` order to match the 5 cinematic bands: `PROFIL`, `KEAHLIAN`, `PROYEK`, `KREDENSIAL`, `KONTAK`.
- Read `contactFormEndpoint` from `import.meta.env.VITE_CONTACT_FORM_ENDPOINT`.

---

## 6. `@architect` — Motion Graphics & Scroll Architecture
- **Delete:** `src/components/three/ObsidianCore.tsx`, `OrbitalShowcase.tsx`, `TechTileRing.tsx`, `src/sections/Craft3DSection.tsx`, `src/components/ui/EditorialCrest.tsx`, `src/components/ui/EditorialSlashStrip.tsx`, `src/sections/HeroEditorial.tsx`, `src/sections/SelectedWorksIvory.tsx`, `src/sections/ProcessBento.tsx`.
- **Keep & Fix:** `src/components/layout/SmoothScroll.tsx` — fix missing `isCoarsePointer` dependency in `useEffect` (`[reducedMotion, isCoarsePointer]`).
- **Remove from `vite.config.ts`:** `vendor-three` manual chunk rule.
- **2D Motion Stack:**
  1. `AmbientParticles.tsx` (Canvas 2D, off-screen & reduced-motion pause).
  2. `GSAP + ScrollTrigger` (staggered band reveals, scroll progress rule).
  3. `Framer Motion` (`AnimatePresence` pillar crossfade, `layoutId` nav & filter indicators, modal enter/exit, carousel snap/spring feedback).
  4. `Lenis` (desktop smooth scroll synced with `ScrollTrigger.update`, paused when modals open).

---

## 7. `@security-engineer` & `@devops-engineer`
- Create `.env.example` with `VITE_CONTACT_FORM_ENDPOINT=`.
- Create `vercel.json` with SPA rewrite and security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`).
- Enforce `https://` endpoint check + honeypot + `maxLength` + `AbortController` timeout on contact form.
- Verify `rel="noopener noreferrer"` on all `target="_blank"` anchors; zero `dangerouslySetInnerHTML`.
- Update `index.html`: `<meta name="theme-color" content="#07080A" />`, aligned SEO description, `<link rel="canonical" ...>`, updated JSON-LD `Person` schema.

---

## 8. `@qa-engineer` — Gate 3 Verification Matrix
1. Update `src/data/portfolio.test.ts` for `ENGINEERING_PILLARS` (5 pillars), 5 `PROJECTS` with verified URLs, `NAV_ITEMS`, zero em dashes/lorem ipsum.
2. Run `npm run typecheck`, `npm run test`, `npm run build` (0 errors; report **before vs after** `dist/assets` bundle breakdown).
3. Run Playwright visual & functional audit at `375×812`, `768×1024`, `1366×768`, and `1440×900` against `vite preview`:
   - Hero 100% above the fold.
   - Click all 5 pillar medallions + keyboard arrows.
   - Filter 5 projects (`Semua (5)` / `Web & Full-Stack (3)` / `AI & RAG (2)`).
   - Open/close `ProjectModal` & `RecruiterQuickModal` (verify focus trap + Escape).
   - Drag/click `CredentialsCarousel` tabs & arrows.
   - Test contact form validation + honeypot.
   - Zero console errors; save evidence screenshots.

---

## Gate 1 Confirmation
Silakan tinjau spec di atas dan konfirmasi untuk lanjut ke **Gate 2 (Full In-Place Implementation)**:
1. **Setujui** dokumen arsitektur & design tokens dark cinematic (zero 3D) ini?
2. **Logo monogram "H"**: Versi vector SVG yang di-trace (`95.41%` IoU) di atas sudah sesuai?
3. **Domain canonical** `index.html`: gunakan placeholder `https://haikal-portfolio.vercel.app/` atau ada URL domain kustom?
