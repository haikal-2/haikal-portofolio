import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DESIGN_PROJECTS } from '@/data/design';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

const byus = DESIGN_PROJECTS[0];

export const metadata: Metadata = {
  title: `${byus.name} — UI/UX Case Study`,
  description: byus.tagline,
  alternates: { canonical: `/design/${byus.slug}` },
  openGraph: {
    title: `${byus.name} — UI/UX Case Study`,
    description: byus.tagline,
    type: 'article',
  },
};

export default function ByUsDesignPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/#projects"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <p className="text-sm font-semibold text-accent">
          {byus.category} · {byus.role} · {byus.year}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          {byus.name}
        </h1>
        <p className="mt-4 max-w-[65ch] text-pretty text-base leading-[1.7] text-ink-secondary sm:text-lg">
          {byus.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={byus.links.figmaPrototype}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-ink px-5 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
          >
            Open interactive prototype
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={byus.links.figmaDesign}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            Open Figma file
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section aria-labelledby="byus-problem" className="lg:col-span-6">
          <h2 id="byus-problem" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Problem
          </h2>
          <p className="mt-3 text-pretty text-base leading-[1.75] text-ink-secondary">
            {byus.problem}
          </p>
        </section>

        <section aria-labelledby="byus-role" className="lg:col-span-6">
          <h2 id="byus-role" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            My Role &amp; Tools
          </h2>
          <p className="mt-3 text-pretty text-base leading-[1.75] text-ink-secondary">
            {byus.roleSummary}
          </p>
          <p className="mt-3 text-sm font-medium text-ink">{byus.tools.join(' · ')}</p>
        </section>
      </div>

      <section aria-labelledby="byus-flow" className="mt-12">
        <h2 id="byus-flow" className="text-2xl font-bold tracking-[-0.02em] text-ink">
          User Flow
        </h2>
        <div className="mt-4">
          <ArchitectureDiagram caption={byus.flow.caption} nodes={byus.flow.nodes} />
        </div>
      </section>

      <section aria-labelledby="byus-decisions" className="mt-12">
        <h2 id="byus-decisions" className="text-2xl font-bold tracking-[-0.02em] text-ink">
          Key Design Decisions
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {byus.decisions.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.68] text-ink-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="byus-screens" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="byus-screens" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            All 9 Screens
          </h2>
          <p className="text-sm text-ink-tertiary">Exported directly from the Figma file</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {byus.screens.map((screen) => (
            <figure
              key={screen.index}
              className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface"
            >
              <div className="flex items-center justify-center bg-surface-elevated p-4">
                <Image
                  src={screen.image}
                  alt={screen.alt}
                  width={420}
                  height={911}
                  className="h-auto w-full max-w-[260px] rounded-xl border border-line object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="tabular-nums text-xs font-semibold text-accent">
                  {screen.index} · {screen.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{screen.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
