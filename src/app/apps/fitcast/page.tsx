import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { MOBILE_APPS } from '@/data/mobile';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

const fitcast = MOBILE_APPS[0];

export const metadata: Metadata = {
  title: `${fitcast.name} — Published Android App`,
  description: fitcast.tagline,
  alternates: { canonical: `/apps/${fitcast.slug}` },
  openGraph: {
    title: `${fitcast.name} — Published Android App`,
    description: fitcast.tagline,
    type: 'article',
  },
};

export default function FitCastAppPage() {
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
          {fitcast.platform} · {fitcast.role} · {fitcast.year}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          {fitcast.name}
        </h1>
        <p className="mt-4 max-w-[65ch] text-pretty text-base leading-[1.7] text-ink-secondary sm:text-lg">
          {fitcast.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={fitcast.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-ink px-5 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
          >
            Get it on Google Play
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="font-mono text-xs text-ink-tertiary">{fitcast.packageId}</span>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <Image
            src={fitcast.cover}
            alt={fitcast.coverAlt}
            width={960}
            height={600}
            priority
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <Image
            src={fitcast.secondaryBanner}
            alt={fitcast.secondaryBannerAlt}
            width={960}
            height={600}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </div>

      <section aria-labelledby="fitcast-problem" className="mt-12 max-w-3xl">
        <h2 id="fitcast-problem" className="text-2xl font-bold tracking-[-0.02em] text-ink">
          Overview &amp; Problem
        </h2>
        <p className="mt-3 text-pretty text-base leading-[1.75] text-ink-secondary">
          {fitcast.problem}
        </p>
        <p className="mt-3 text-sm font-medium text-ink">{fitcast.stack.join(' · ')}</p>
      </section>

      <section aria-labelledby="fitcast-flow" className="mt-12">
        <h2 id="fitcast-flow" className="text-2xl font-bold tracking-[-0.02em] text-ink">
          Core Product Loop
        </h2>
        <div className="mt-4">
          <ArchitectureDiagram caption={fitcast.flow.caption} nodes={fitcast.flow.nodes} />
        </div>
      </section>

      <section aria-labelledby="fitcast-features" className="mt-12">
        <h2 id="fitcast-features" className="text-2xl font-bold tracking-[-0.02em] text-ink">
          Key Features
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fitcast.highlights.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.68] text-ink-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="fitcast-screens" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="fitcast-screens" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            App Screens
          </h2>
          <p className="text-sm text-ink-tertiary">Google Play store showcase</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fitcast.screens.map((screen) => (
            <figure
              key={screen.index}
              className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface"
            >
              <div className="flex items-center justify-center bg-surface-elevated p-3">
                <Image
                  src={screen.image}
                  alt={screen.alt}
                  width={420}
                  height={747}
                  className="h-auto w-full rounded-lg border border-line object-contain"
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
