import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import heroBgDesktop from '@/assets/hero_window_bg.webp';
import heroBgLight from '@/assets/hero_window_bg_light.webp';
import { FocusStage } from '@/components/FocusStage';
import { DESIGN_PROJECTS } from '@/data/design';
import { MOBILE_APPS } from '@/data/mobile';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  FEATURED_PROJECTS,
  PORTFOLIO_LINKS,
  PROFILE,
  SECONDARY_PROJECTS,
  SKILL_GROUPS,
} from '@/data/portfolio';
import { WRITING_ARTICLES } from '@/data/writing';

export default function HomePage() {
  return (
    <>
      {/* Hero — Centered cinematic poster composition (100% SSR HTML, zero LCP opacity delay) */}
      <section
        id="hero"
        className="relative flex min-h-[min(100svh,840px)] flex-col justify-between overflow-hidden bg-bg text-ink"
      >
        {/* Light mode sunlit window backdrop (mirrors dark mode window on the right) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 block dark:hidden">
          <Image
            src={heroBgLight}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90 select-none md:object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(250,248,244,0.72) 0%, rgba(250,248,244,0.42) 56%, rgba(250,248,244,0.22) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(250,248,244,0.72) 0%, transparent 22%, transparent 74%, #faf8f4 100%)',
            }}
          />
        </div>

        {/* Dark mode sunlit window backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden dark:block">
          <Image
            src={heroBgDesktop}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80 select-none md:object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(15,14,13,0.68) 0%, rgba(15,14,13,0.52) 52%, rgba(15,14,13,0.88) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,14,13,0.65) 0%, transparent 24%, transparent 72%, #0f0e0d 100%)',
            }}
          />
        </div>

        <div className="h-16 shrink-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-ink-secondary sm:text-sm">
            {PROFILE.fullName}
          </p>

          <h1 className="mt-3 text-[clamp(3.6rem,13vw,9.25rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-ink">
            <span className="sr-only">{PROFILE.fullName} - </span>
            HAIKAL
          </h1>

          <p className="mt-5 text-sm font-semibold text-accent sm:text-base">
            {PROFILE.positioning}
          </p>

          <p className="mt-2.5 max-w-[56ch] text-pretty text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-ink px-6 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={PORTFOLIO_LINKS.cvPdf}
              download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
              className="inline-flex min-h-[46px] items-center rounded-md border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Download CV
            </a>
            <a
              href={PORTFOLIO_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1 px-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1 px-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-2 border-t border-line pt-5 text-xs text-ink-tertiary sm:flex-row sm:text-sm">
            <p>{PROFILE.institution}</p>
            <p className="hidden text-center lg:block">
              Next.js · React · TypeScript · PostgreSQL · FastAPI · Kotlin
            </p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </section>

      {/* Standalone Interactive Profile / Focus Stage */}
      <FocusStage />

      {/* Featured Projects (max 4 high-signal case studies + compact archive row) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-t border-line bg-surface py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-pretty text-base leading-[1.68] text-ink-secondary">
              Four shipped systems covering Hybrid RAG, secure full-stack web architecture, ML
              tooling, and e-commerce. Open any project for trade-offs, architecture, and evaluation
              notes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block overflow-hidden bg-surface"
                  aria-label={`Read ${project.name} case study`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={960}
                    height={600}
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 46vw, 550px"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-xs font-semibold text-accent">
                      {project.category} · {project.role}
                    </p>
                    <span className="tabular-nums text-xs text-ink-tertiary">{project.year}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-ink">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.name}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-pretty text-sm leading-[1.68] text-ink-secondary">
                    {project.shortTagline}
                  </p>

                  <p className="mt-3 text-xs font-medium text-ink">{project.highlightMetric}</p>

                  <div className="mt-auto pt-5">
                    <div className="border-t border-line pt-4">
                      <p className="text-xs text-ink-tertiary">{project.stack.join(' · ')}</p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                        <div className="flex items-center gap-4">
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
                          >
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-line-strong px-3 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                        >
                          Case study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Published Mobile App (Google Play) */}
          <div className="mt-14 border-t border-line pt-10">
            <h3 className="text-sm font-semibold text-ink-tertiary">
              Published Mobile App (Google Play)
            </h3>
            <div className="mt-5 space-y-6">
              {MOBILE_APPS.map((app) => (
                <article
                  key={app.slug}
                  className="grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-surface-elevated lg:grid-cols-12"
                >
                  <Link
                    href={`/apps/${app.slug}`}
                    aria-label={`View ${app.name} details and screenshots`}
                    className="group block overflow-hidden bg-surface lg:col-span-6"
                  >
                    <Image
                      src={app.cover}
                      alt={app.coverAlt}
                      width={960}
                      height={600}
                      className="aspect-[16/10] h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-xs font-semibold text-accent">
                        {app.platform} · {app.role}
                      </p>
                      <span className="tabular-nums text-xs text-ink-tertiary">{app.year}</span>
                    </div>

                    <h4 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-ink">
                      <Link
                        href={`/apps/${app.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {app.name}
                      </Link>
                    </h4>

                    <p className="mt-3 text-pretty text-sm leading-[1.7] text-ink-secondary">
                      {app.tagline}
                    </p>

                    <p className="mt-3 text-xs text-ink-tertiary">{app.stack.join(' · ')}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
                      <a
                        href={app.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-ink px-4 text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                      >
                        Google Play
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/apps/${app.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line-strong px-4 text-ink transition-colors hover:border-ink"
                      >
                        App showcase
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* UI/UX & Figma Prototype Showcase */}
          <div className="mt-14 border-t border-line pt-10">
            <h3 className="text-sm font-semibold text-ink-tertiary">UI/UX &amp; Figma Design</h3>
            <div className="mt-5 space-y-6">
              {DESIGN_PROJECTS.map((design) => (
                <article
                  key={design.slug}
                  className="grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-surface-elevated lg:grid-cols-12"
                >
                  <Link
                    href={`/design/${design.slug}`}
                    aria-label={`View ${design.name} UI/UX screens`}
                    className="group block overflow-hidden bg-surface lg:col-span-6"
                  >
                    <Image
                      src={design.cover}
                      alt={design.coverAlt}
                      width={960}
                      height={600}
                      className="aspect-[16/10] h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-xs font-semibold text-accent">
                        {design.category} · {design.role}
                      </p>
                      <span className="tabular-nums text-xs text-ink-tertiary">{design.year}</span>
                    </div>

                    <h4 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-ink">
                      <Link
                        href={`/design/${design.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {design.name}
                      </Link>
                    </h4>

                    <p className="mt-3 text-pretty text-sm leading-[1.7] text-ink-secondary">
                      {design.tagline}
                    </p>

                    <p className="mt-3 text-xs text-ink-tertiary">{design.tools.join(' · ')}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
                      <a
                        href={design.links.figmaPrototype}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-ink px-4 text-bg transition-colors hover:bg-accent hover:text-accent-ink"
                      >
                        Open prototype
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={design.links.figmaDesign}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-line-strong px-4 text-ink transition-colors hover:border-ink"
                      >
                        Figma file
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/design/${design.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-ink-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                      >
                        View all {design.screens.length} screens
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Compact archive row for Badal Umroh (preserves existing shipped work without exceeding max 4 featured) */}
          <div className="mt-12 border-t border-line pt-8">
            <h3 className="text-sm font-semibold text-ink-tertiary">More shipped work</h3>
            <div className="mt-4 divide-y divide-line">
              {SECONDARY_PROJECTS.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="max-w-2xl">
                    <p className="text-base font-semibold text-ink">
                      {item.name}{' '}
                      <span className="tabular-nums text-xs font-normal text-ink-tertiary">
                        ({item.year})
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">{item.summary}</p>
                    <p className="mt-1 text-xs text-ink-tertiary">{item.stack.join(' · ')}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4 text-sm font-medium">
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Organizations */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-t border-line bg-bg py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
          >
            Experience &amp; Organizations
          </h2>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {EXPERIENCE_LIST.map((exp) => (
              <div
                key={`${exp.organization}-${exp.period}`}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-3">
                  <p className="tabular-nums text-sm font-medium text-ink-tertiary">{exp.period}</p>
                  <p className="mt-0.5 text-sm text-ink-tertiary">{exp.location}</p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-semibold text-ink">{exp.role}</h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{exp.organization}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-[1.68] text-ink-secondary">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">Education</h3>
              <div className="mt-5 divide-y divide-line border-t border-line">
                {EDUCATION_HISTORY.map((edu) => (
                  <div key={edu.institution} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-ink">{edu.institution}</p>
                      <span className="tabular-nums text-xs text-ink-tertiary">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-accent">{edu.program}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">
                Certifications &amp; Training
              </h3>
              <dl className="mt-5 divide-y divide-line border-t border-line">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.issuer}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-ink sm:col-span-4">{cert.issuer}</dt>
                    <dd className="text-sm leading-relaxed text-ink-secondary sm:col-span-8">
                      {cert.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Skills — 5 explicit groups, zero bars or percentages */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-line bg-surface py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              Skills
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Grouped by layer. Secondary capability in native Android development with Kotlin and
              Jetpack Compose.
            </p>
          </div>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.group}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <dt className="text-sm font-semibold text-accent sm:col-span-3">{group.group}</dt>
                <dd className="text-sm leading-relaxed text-ink sm:col-span-9">
                  {group.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Writing — Technical article scaffolds */}
      <section
        id="writing"
        aria-labelledby="writing-heading"
        className="border-t border-line bg-bg py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="writing-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
            >
              Writing
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Draft outlines for engineering notes covering RAG evaluation, database schemas, and
              dynamic programming. Full essays coming soon.
            </p>
          </div>

          <div className="mt-10 divide-y divide-line border-y border-line">
            {WRITING_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <p className="text-xs font-semibold text-accent">{article.category}</p>
                  <p className="mt-0.5 text-xs text-ink-tertiary">{article.readingTime}</p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-semibold text-ink">
                    <Link
                      href={`/writing/${article.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-[1.68] text-ink-secondary">
                    {article.summary}
                  </p>
                  <Link
                    href={`/writing/${article.slug}`}
                    className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    View outline
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
