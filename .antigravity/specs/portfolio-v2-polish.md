# Portfolio v2 Polish, Bugfix & Logo Integration Spec

- **Project:** `haikal-3d-portfolio` (`C:\Users\m haikal\haikal_3d_portfolio_kit`)
- **Mode:** `/pipeline full` — Orchestrated Multi-Role Spec
- **Current Gate:** **GATE 1 (Plan & Spec Lock — AWAITING USER APPROVAL)**
- **Palette Lock (Daylight Gallery):** `#FAF7EE` (Warm Cream), `#FFFFFF` (Paper), `#F3F2EC` (Studio), `#000EDB` (Electric Klein Blue), `#111216` (Jet Ink) — zero dark-neon, zero violet.

---

## 0. Verified Audit Findings (Live Codebase Baseline)

| # | Severity | File : Line | Verified Issue |
| --- | --- | --- | --- |
| F-01 | **Critical** | `src/components/three/TechTileRing.tsx:85-100, 116-254` | **3D Tile Slot Collision & Glyph Fallback.** `RING_SLOT_BY_ID` still defines `laravel: 0, mysql: 2` instead of `nextjs` and `postgres`. In `TECH_TILES`, `nextjs` is index `2` and `postgres` is index `5`, so `postgres` falls back to `index = 5` and **collides directly on slot 5 with `ts: 5`**. Both `nextjs` and `postgres` also miss `case` branches in `TileReliefGlyph`, falling through to `default:` (Python glyph). `INK_BODY_TILES` still has `'laravel'` instead of `'nextjs'`. |
| F-02 | **Critical** | `public/og-cover.svg:1-10` & `public/og-cover.png` | **Off-brand OG Assets.** `og-cover.svg` still uses dark-violet/gold (`#06070B`, `#7C3AED`, `#E8A849`). `og-cover.png` still shows the old B&W cutout, `"Laravel & React · Kotlin Android · Hybrid RAG AI"`, and `"6 CV PROJECTS"`. |
| F-03 | **High** | `assets/logo-h-monogram.png` | **Missing Reference Asset.** File does not exist in `assets/` and was not attached in the request. Gate 1 proposes a precision curved-H SVG vector below; user may approve it or attach/save `assets/logo-h-monogram.png` for exact contour tracing before Gate 2. |
| F-04 | **High** | `src/sections/HeroEditorial.tsx:103-214` | **Above-the-Fold Overflow Risk.** Desktop stage uses `min-h-[620px] lg:min-h-[710px]` plus stacked margins and a fixed `h-[255px]` spacer, risking vertical clipping of `DEV`, `FULL STACK`, `2026`, or `Fadhil Imani` at `1366×768` (`704px` usable height below 64px navbar). |
| F-05 | **High** | `index.html:9`, `HeroEditorial.tsx:18,29`, `portfolio.ts:75-76,180,229,310` | **Narrative & Domain ID Drift.** Hero bio, meta description, and `PROFILE.bio` still lead with `Laravel` while the 5 live projects center on **Next.js, React/TypeScript, FastAPI/Python Hybrid RAG, Supabase/PostgreSQL** (with Kotlin Android as supporting capability). `DomainId` still uses `'laravel-api'`. |
| F-06 | **Medium** | `src/components/layout/SmoothScroll.tsx:62` | **Incomplete Hook Dependencies.** `useEffect` dependency array is `[reducedMotion]`, omitting `isCoarsePointer`. |
| F-07 | **Medium** | `src/components/ui/EditorialCrest.tsx:8` | **Hardcoded SVG IDs.** Uses static `crest-ring-sm` / `crest-ring-lg` instead of React `useId()`, causing duplicate `<path id>` when rendered multiple times at the same size. |
| F-08 | **Medium** | `src/components/ui/ProjectModal.tsx`, `src/components/ui/RecruiterQuickModal.tsx` | **Missing Focus Trap.** Escape closes the dialogs and focus restores on unmount, but `Tab` / `Shift+Tab` are not trapped inside the active dialog. |
| F-09 | **Low** | `package.json`, `assets/`, `src/assets/` | **Unused Dependencies & Dead Assets.** Zero references to `@fontsource-variable/cormorant-garamond`, `@fontsource/caveat`, `src/assets/haikal_cutout.png`, `assets/haikal_cutout.png`, and `src/assets/haikal_editorial_bw*.webp`. |
| F-10 | **Low** | `vercel.json` (missing), `index.html` | **Missing Deployment & Security Headers.** No `vercel.json` security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), no `<link rel="canonical">`, and `PORTFOLIO_LINKS.contactFormEndpoint` does not read `import.meta.env.VITE_CONTACT_FORM_ENDPOINT`. |
| F-11 | **Verified OK** | `SelectedWorksIvory.tsx`, `ProjectModal.tsx`, `RecruiterQuickModal.tsx`, `FooterConnect.tsx` | All 10 `target="_blank"` anchors already include `rel="noopener noreferrer"`. |

---

## 1. `@pm` — Scope & Copy Alignment

### Unified Stack Narrative
- **Primary narrative:** Full-Stack Web & Applied AI — **Next.js, React/TypeScript, FastAPI/Python Hybrid RAG, Supabase/PostgreSQL**.
- **Supporting capability:** Native Android (**Kotlin, Jetpack Compose**) + UI/UX prototyping (Figma).
- **Files to align:**
  - `index.html` (`<meta name="description">`, `<title>`, OG tags)
  - `src/sections/HeroEditorial.tsx` (`microBio` ID & EN)
  - `src/data/portfolio.ts` (`PROFILE.tagline`, `PROFILE.academicFocus`, `PROFILE.bio`, `CRAFT_DOMAINS`, `TECH_TILES`)
  - `src/sections/Craft3DSection.tsx` (already close; verify wording consistency)
- **Preserve truthful CV history:** Keep `Laravel 10` inside `SKILL_CATEGORIES` (secondary backend skill list) so factual CV skills are not erased, while removing Laravel from primary headline/bio lead copy.

### Project Impact Chips (Compact Metadata Badges)
Add optional `impact?: LocalizedText[]` (or `impactChips: string[]`) to `ProjectItem` in `portfolio.ts` and render them cleanly in `SelectedWorksIvory.tsx` and `ProjectModal.tsx` without cluttering card height:

| Project | Impact Chips (Verified Facts Only) |
| --- | --- |
| `01` Rumah Butik | `E-Commerce Flow`, `Supabase Auth & DB`, `Admin Panel` |
| `02` SpekCerdas AI | `LangChain + Gemini`, `RandomForest ML`, `FAISS PDF RAG` |
| `03` Asisten AI Fikih Terbimbing | `Hit@4 100% · MRR 0.9667`, `521 Verified Chunks`, `HITL Audit Queue` |
| `04` PMII Sainskaba | `Dual-Driver Private Blob`, `Argon2 + Zod`, `PGlite E2E Tested` |
| `05` Badal Umroh | `Responsive Landing`, `Daily Media Report`, `Digital Certificate` |

---

## 2. `@designer` — Brand Identity, Logo & Hero Layout Spec

### 2.1 New Curved "H" Monogram (`BrandMark.tsx`)
Because `assets/logo-h-monogram.png` is not yet present on disk, below is the **proposed geometric curved-H SVG** (`viewBox="0 0 64 64"`, `fill="currentColor"` / `stroke="none"`, Swiss-editorial minimal curves, balanced stroke weight `~7.5px` optical width). If you attach or save `assets/logo-h-monogram.png` before approving Gate 1, we will trace your exact curves instead.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <!-- Left curved stem sweeping softly inward -->
  <path
    d="M15 11C15 11 22.5 11 22.5 18V27.5C22.5 29.2 23.8 30.2 25.5 30.2H38.5C40.2 30.2 41.5 29.2 41.5 27.5V18C41.5 11 49 11 49 11V46C49 53 41.5 53 41.5 53V39.5C41.5 37.8 40.2 36.8 38.5 36.8H25.5C23.8 36.8 22.5 37.8 22.5 39.5V53C22.5 53 15 53 15 46V11Z"
    fill="currentColor"
  />
  <!-- Subtle architectural crossbar bridge curve accent -->
</svg>
```
**Integration points:**
- `src/components/ui/BrandMark.tsx`: reusable component accepting `className`, `size`, and inheriting `currentColor`.
- `src/components/ui/EditorialCrest.tsx`:
  - Replace hardcoded `ringId` with React `useId()` (sanitized for safe SVG `url(#...)`/`href="#..."` references).
  - Replace blocky H path with `<BrandMark />` centered inside the circular seal (`fill="#FAF7EE"` by default, smooth `transition-colors duration-200 group-hover:text-[#000EDB]` on the H monogram or outer ring accent).
- `public/favicon.svg`: `#111216` circle badge on `#FAF7EE` rounded square, curved-H monogram in `#FAF7EE`, signature `#000EDB` accent dot at top-right (`cx="51" cy="13" r="5"`).
- `public/og-cover.svg` & `public/og-cover.png` (`1200×630`):
  - Full Daylight Gallery redesign: `#FAF7EE` warm cream canvas, `#000EDB` Electric Klein Blue top/bottom framing bands, new color cutout portrait (`haikal_editorial_color.webp`), new curved-H crest, headline `HAIKAL / FULL-STACK & AI`, subtitle `Next.js · React/TypeScript · FastAPI Hybrid RAG · Supabase/PostgreSQL`, footer bar `5 SELECTED PROJECTS · BANDUNG & BOGOR · OPEN FOR ROLES`.
  - Render `public/og-cover.png` from `public/og-cover.svg` / HTML canvas via headless browser or Pillow/Cairo so PNG and SVG match 100%.

### 2.2 Hero Above-the-Fold Viewport Fit (`HeroEditorial.tsx`)
- Desktop stage (`md+`):
  - Container height: `h-[clamp(560px,calc(100svh-4rem),760px)]` (fits 100% below the `64px` navbar on `1366×768` = `704px` and `1440×900` = `760px`).
  - Portrait variable: `--portrait-w: clamp(255px, min(33vw, 47svh), 455px)` so vertical headroom keeps `PORTFOLIO`, `HAIKAL`, and bio cleanly above hair level on short laptops.
  - Lower knockout typography container: `h-[clamp(200px,36svh,320px)]` with `DEV` / `FULL STACK` scaled smoothly via `clamp(3.6rem, min(9.2vw, 15svh), 8.4rem)`.
  - Ensure `2026` vertical stamp, bottom hairline rule, and `Fadhil Imani` signature stay comfortably inside the frame with zero clipping (`overflow-hidden` checks at both `1366×768` and `1440×900`).
- **CTA Hierarchy:**
  - Navbar `CV Ringkas` -> switch to quiet outlined secondary button (`border-[#111216]/30 text-[#111216] hover:border-[#000EDB] hover:text-[#000EDB]`) so it does NOT compete with the Hero's solid Electric Klein Blue / high-contrast primary `Unduh CV` CTA.
  - Hero primary CTA -> `Unduh CV` (solid `#000EDB` fill, `#FAF7EE` ink, sharp editorial border) paired with quiet underlined text link `Lihat 5 Proyek ↗`.

### 2.3 Project Visual Thumbnails (`SelectedWorksIvory.tsx` & `ProjectModal.tsx`)
- Add optional `image?: { src: string; alt: string }` previews using `aspect-[16/10]` frame (`rounded-[6px] border border-[#111216]/12 overflow-hidden bg-[#F3F2EC]`).
- Capture live `16:10` screenshots via Playwright during Gate 2/3 into `src/assets/projects/` (WebP) for the 5 live sites **if accessible**; gracefully fall back to a clean Swiss-editorial typographic preview card (`01`..`05` index + domain tag + subtle hairline grid, `#FAF7EE`/`#000EDB`/`#111216`) if any live host is unreachable or slow.

---

## 3. `@architect` — 3D Fixes, Refactor & Contact Architecture

### 3.1 `TechTileRing.tsx` Unique Slot Map & Custom 3D Relief Glyphs
Sync 1:1 with `TECH_TILES` (`ts`, `react`, `nextjs`, `genai`, `threejs`, `postgres`, `kotlin`, `python`):

```ts
const RING_SLOT_BY_ID: Record<TechTileId, number> = {
  nextjs: 0,
  genai: 1,
  postgres: 2,
  kotlin: 3,
  python: 4,
  ts: 5,
  react: 6,
  threejs: 7,
};

const KLEIN_BODY_TILES = new Set<string>(['genai', 'ts', 'react']);
const INK_BODY_TILES = new Set<string>(['nextjs', 'kotlin']);
```
- **Zero collision check:** Every ID maps to a unique integer in `0..7` (`{0,1,2,3,4,5,6,7}`).
- **Custom 3D relief glyphs (`TileReliefGlyph`):**
  - `case 'nextjs'`: Architectural `"N"` monogram (two vertical `RoundedBox` stems + diagonal rotated ribbon connecting top-left to bottom-right).
  - `case 'postgres'`: Stacked 3-tier database cylinder discs (`cylinderGeometry` with rounded bevel rings / subtle horizontal dividers) so it is unmistakably a relational database icon.
  - Remove obsolete `case 'laravel'` and `case 'mysql'`.
  - Keep `case 'python'` explicit (not just implicit `default:`).

### 3.2 Refactor `DomainId`: `'laravel-api'` -> `'nextjs-web'`
- Update `DomainId` union in `src/data/portfolio.ts`: `'react-3d' | 'nextjs-web' | 'python-ai' | 'kotlin-sql'`.
- Update matching `domainId` in `TECH_TILES` (`nextjs`) and `id` in `CRAFT_DOMAINS` (`Next.js / Web`).
- Verify zero remaining `'laravel-api'` references across repo.

### 3.3 Contact Form Architecture (`FooterConnect.tsx` + `portfolio.ts`)
- Read endpoint from env: `contactFormEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '').trim()`.
- Add lightweight **honeypot field** (`website`, visually hidden via `sr-only`, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`). If populated on submit, silently abort without calling `fetch` or opening `mailto:`.
- Validate client-side with `validateContactForm`, add maxLength caps (`name: 100`, `email: 150`, `message: 2000`), and preserve graceful `mailto:` + copy-draft fallback when `VITE_CONTACT_FORM_ENDPOINT` is empty.
- Add `.env.example` documenting `VITE_CONTACT_FORM_ENDPOINT=` (empty default).

---

## 4. `@web-engineer` — Implementation Checklist (Gate 2)
- [ ] Create `src/components/ui/BrandMark.tsx` (`currentColor` curved-H SVG).
- [ ] Update `src/components/ui/EditorialCrest.tsx` (`useId()` + `<BrandMark />` + hover accent).
- [ ] Update `public/favicon.svg`, `public/og-cover.svg`, and regenerate `public/og-cover.png`.
- [ ] Update `src/components/three/TechTileRing.tsx` (unique slots `0..7`, `nextjs` & `postgres` body/glyphs, typed `TechTileId`).
- [ ] Refactor `laravel-api` -> `nextjs-web` and align copy + `impactChips` in `src/data/portfolio.ts`.
- [ ] Redesign desktop hero viewport fit & CTA hierarchy in `src/sections/HeroEditorial.tsx` and `src/components/layout/Navbar.tsx`.
- [ ] Add `16:10` preview slots + impact chips in `src/sections/SelectedWorksIvory.tsx` and `src/components/ui/ProjectModal.tsx`.
- [ ] Fix `SmoothScroll.tsx` `useEffect` dependency array to `[reducedMotion, isCoarsePointer]`.
- [ ] Add reusable keyboard focus trap hook (`src/hooks/useFocusTrap.ts`) and wire into `ProjectModal.tsx` and `RecruiterQuickModal.tsx`.
- [ ] Add `VITE_CONTACT_FORM_ENDPOINT` env support + honeypot + input length caps in `FooterConnect.tsx` and `.env.example`.
- [ ] Remove unused deps (`@fontsource-variable/cormorant-garamond`, `@fontsource/caveat`) from `package.json`.
- [ ] Remove dead assets after zero-ref check: `src/assets/haikal_cutout.png`, `src/assets/haikal_editorial_bw.webp`, `src/assets/haikal_editorial_bw-440.webp`, `assets/haikal_cutout.png`.

---

## 5. `@security-engineer` — Security Controls & `vercel.json`
- Verify `rel="noopener noreferrer"` on every external link (`target="_blank"`).
- Verify no `dangerouslySetInnerHTML`, unsanitized URLs, or unescaped user input rendering.
- Validate `VITE_CONTACT_FORM_ENDPOINT` starts with `https://` (or empty) before calling `fetch`.
- Enforce honeypot + `maxLength` + `AbortController` timeout (10s) on form submission.
- Create `vercel.json` with production security headers:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 6. `@qa-engineer` — Testing & Playwright Visual Verification (Gate 3)
- Extend `src/data/portfolio.test.ts`:
  - Assert `RING_SLOT_BY_ID` (exported from a shared constant or `TechTileRing`) contains every `TECH_TILES[i].id` with **unique** values `0..7` (zero collision).
  - Assert every `TECH_TILES[i].domainId` exists in `CRAFT_DOMAINS`.
  - Assert every `CRAFT_DOMAINS[i].focusTileIndex` is in bounds `0..TECH_TILES.length - 1`.
  - Assert zero `'laravel-api'` references and zero em dashes / lorem ipsum.
- Run `npm run typecheck`, `npm run test`, and `npm run build` (0 errors).
- Run Playwright visual audit against `vite preview` across **4 viewports**: `375×812`, `768×1024`, `1366×768`, `1440×900`:
  - Verify `HeroEditorial` (`PORTFOLIO`, `HAIKAL`, bio, CTAs, portrait, `DEV`, `FULL STACK`, `2026`, `Fadhil Imani`) is 100% above the fold on `1366×768` and `1440×900`.
  - Verify new curved-H `BrandMark` in Navbar, Footer, and Favicon.
  - Click all 8 3D tiles and 4 domain tabs; assert zero console errors / WebGL errors.
  - Capture before/after evidence screenshots.

*(Note: Local `playwright` package was not found in `node_modules` during Gate 1 discovery; Gate 3 can run via `npx playwright` / Chrome subagent if remote debugging is enabled.)*

---

## 7. `@tech-lead` & `@devops-engineer` — SEO & Bundle Review
- Complete SEO in `index.html`:
  - `<link rel="canonical" href="https://haikal-portfolio.vercel.app/" />` (or env-documented placeholder URL to swap once custom domain is attached).
  - Updated `og:description`, `twitter:description`, and Daylight Gallery `og-cover.png`.
  - Clean JSON-LD `Person` schema matching the updated tagline.
- Inspect `dist/assets` chunk sizes and verify font bundle shrinks after removing unused `@fontsource` packages.
- Confirm `vercel.json` is valid JSON ready for Vercel deployment.

---

## Gate 1 Decision Needed
1. **Approve this spec** to proceed to **Gate 2 (Implementation)**?
2. **Logo monogram "H"**: `assets/logo-h-monogram.png` was not found in the workspace or attached. Should we proceed with the proposed minimalist curved-H SVG above, or will you drop/attach `assets/logo-h-monogram.png` so we trace your exact design?
3. **Canonical domain** for `index.html` (`<link rel="canonical">` + JSON-LD): keep a clean placeholder (`https://haikal.vercel.app/` or omit until deployed), or do you have a preferred production URL?
