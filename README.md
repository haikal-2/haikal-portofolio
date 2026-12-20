# Muhammad Haikal Fadhil Imani — Portfolio

Personal software engineering portfolio built with **Next.js 15 (App Router, SSG)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Positioned for **Software Engineer (Full-Stack Web with Applied AI)** intern and new-grad roles, with native Android (Kotlin) as a secondary skill.

Live site: [https://haikal-portfolio-fawn.vercel.app](https://haikal-portfolio-fawn.vercel.app)

## Stack

- **Framework:** Next.js 15 App Router (static generation / Server Components)
- **UI & Styling:** React 19, TypeScript (strict), Tailwind CSS v4, `lucide-react`
- **Fonts & Media:** `next/font/google` (`Plus Jakarta Sans`), `next/image` (AVIF/WebP responsive sizing)
- **SEO:** Route-level `metadata`, dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `Person` JSON-LD
- **Quality & CI:** ESLint, Prettier, Vitest, Playwright + `@axe-core/playwright`, GitHub Actions, Lighthouse CI

## Architecture

```text
src/
├── app/
│   ├── layout.tsx              # Root layout, theme init script, Person JSON-LD, Navbar/Footer
│   ├── globals.css             # Light/dark CSS tokens, typography, print & reduced-motion rules
│   ├── page.tsx                # SSG homepage (100% readable with JS disabled)
│   ├── opengraph-image.tsx     # Dynamic 1200x630 PNG OG image
│   ├── sitemap.ts              # Generated /sitemap.xml
│   ├── robots.ts               # Generated /robots.txt
│   ├── projects/[slug]/page.tsx# Dedicated SSG engineering case studies + AI evaluations
│   └── writing/[slug]/page.tsx # Technical article outline scaffolds
├── components/
│   ├── Navbar.tsx              # Client island: theme toggle + mobile menu drawer
│   ├── ThemeToggle.tsx         # Client island: prefers-color-scheme + localStorage toggle
│   ├── CopyEmailButton.tsx     # Client island: clipboard copy with aria-live status
│   ├── ContactForm.tsx         # Client island: validated form, honeypot, mailto fallback
│   ├── ArchitectureDiagram.tsx # Server Component: accessible SVG/card flow diagrams
│   └── Footer.tsx              # Server Component: direct contact + footer
├── data/
│   ├── portfolio.ts            # Single source of truth (profile, projects, experience, skills)
│   └── writing.ts              # Technical writing scaffolds
├── utils/
│   ├── clipboard.ts
│   └── contactValidation.ts
└── assets/                     # Optimized source WebP images imported via next/image
```

## Scripts

```bash
npm run dev           # Start local development server
npm run build         # Production build (SSG)
npm run start         # Serve production build locally
npm run lint          # ESLint check
npm run format:check  # Prettier formatting check
npm run typecheck     # Next typegen + tsc --noEmit
npm run test          # Vitest unit tests
npm run test:e2e      # Playwright smoke + axe WCAG 2.2 AA + JS-disabled tests
```

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://haikal-portfolio-fawn.vercel.app
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=
```

Leave `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` empty to fall back gracefully to `mailto:` and a copy-draft button.

## Deployment (Vercel)

1. Push your branch or merge into `main`.
2. Vercel auto-detects Next.js and runs `npm run build`.
3. Configure `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`) in Vercel Project Settings.
4. Security headers (including CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`) are defined in `vercel.json`.

## License

MIT
