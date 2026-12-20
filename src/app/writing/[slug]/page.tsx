import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { WRITING_ARTICLES } from '@/data/writing';

interface WritingPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WRITING_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = WRITING_ARTICLES.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
    },
  };
}

export default async function WritingDetailPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const article = WRITING_ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/#writing"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to writing
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <p className="text-sm font-semibold text-accent">
          {article.category} · {article.status} · {article.readingTime}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-pretty text-base leading-[1.7] text-ink-secondary">
          {article.summary}
        </p>
      </header>

      <section aria-labelledby="outline-heading" className="mt-10">
        <h2 id="outline-heading" className="text-xl font-bold text-ink">
          Article Outline
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-[1.7] text-ink-secondary">
          {article.outline.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
        <p className="mt-8 rounded-lg border border-line bg-surface p-4 text-sm text-ink-secondary">
          This article is currently a published scaffold. Full write-up, code snippets, and
          benchmark results will be added via MDX in Phase 6.
        </p>
      </section>
    </article>
  );
}
