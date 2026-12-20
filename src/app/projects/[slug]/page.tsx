import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/data/portfolio';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.shortTagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.shortTagline,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = FEATURED_PROJECTS.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) notFound();

  const project = FEATURED_PROJECTS[currentIndex];
  const prevProject =
    FEATURED_PROJECTS[(currentIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];
  const nextProject = FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/#projects"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <p className="text-sm font-semibold text-accent">
          {project.category} · {project.role} · {project.year}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-[65ch] text-pretty text-base leading-[1.7] text-ink-secondary sm:text-lg">
          {project.shortTagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-ink px-5 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink"
          >
            Live demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            GitHub repo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-xl border border-line bg-surface">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={600}
          priority
          sizes="(max-width: 896px) calc(100vw - 40px), 832px"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>

      <div className="mt-12 space-y-12">
        <section aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Problem
          </h2>
          <p className="mt-3 max-w-[68ch] text-pretty text-base leading-[1.75] text-ink-secondary">
            {project.problem}
          </p>
        </section>

        <section aria-labelledby="role-heading">
          <h2 id="role-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            My Role
          </h2>
          <p className="mt-3 max-w-[68ch] text-pretty text-base leading-[1.75] text-ink-secondary">
            {project.roleSummary}
          </p>
        </section>

        <section aria-labelledby="decisions-heading">
          <h2 id="decisions-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Key Technical Decisions &amp; Trade-offs
          </h2>
          <div className="mt-5 space-y-4">
            {project.decisions.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-surface p-5 sm:p-6">
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.7] text-ink-secondary">
                  <strong className="font-semibold text-ink">Decision:</strong> {item.decision}
                </p>
                <p className="mt-1.5 text-sm leading-[1.7] text-ink-secondary">
                  <strong className="font-semibold text-ink">Trade-off:</strong> {item.tradeoff}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="arch-heading">
          <h2 id="arch-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Architecture
          </h2>
          <div className="mt-4">
            <ArchitectureDiagram
              caption={project.architecture.caption}
              nodes={project.architecture.nodes}
            />
          </div>
        </section>

        {project.evaluation && (
          <section aria-labelledby="eval-heading">
            <h2 id="eval-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
              AI Evaluation
            </h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-[1.7] text-ink-secondary">
              <strong className="font-semibold text-ink">Dataset:</strong>{' '}
              {project.evaluation.dataset}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {project.evaluation.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-line bg-surface p-4">
                  <dt className="text-xs font-medium text-ink-tertiary">{metric.label}</dt>
                  <dd className="mt-1 tabular-nums text-base font-bold text-ink">{metric.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface p-5">
                <h3 className="text-sm font-semibold text-ink">Limitations</h3>
                <ul className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-secondary">
                  {project.evaluation.limitations.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-line bg-surface p-5">
                <h3 className="text-sm font-semibold text-ink">Known Failure Cases</h3>
                <ul className="mt-3 space-y-2 text-sm leading-[1.65] text-ink-secondary">
                  {project.evaluation.failureCases.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="results-heading">
          <h2 id="results-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Results
          </h2>
          <ul className="mt-4 space-y-2.5 text-base leading-[1.7] text-ink-secondary">
            {project.results.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            Stack
          </h2>
          <p className="mt-3 text-base text-ink-secondary">{project.stack.join(' · ')}</p>
        </section>
      </div>

      <nav
        aria-label="Adjacent case studies"
        className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-8 text-sm font-medium sm:flex-row sm:items-center"
      >
        <Link
          href={`/projects/${prevProject.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {prevProject.name}
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 text-ink-secondary transition-colors hover:text-ink sm:text-right"
        >
          {nextProject.name}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
