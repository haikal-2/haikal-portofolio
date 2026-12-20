export interface WritingArticle {
  slug: string;
  title: string;
  status: 'Draft scaffold';
  category: string;
  readingTime: string;
  summary: string;
  outline: string[];
}

export const WRITING_ARTICLES: WritingArticle[] = [
  {
    slug: 'evaluating-hybrid-rag-beyond-vibes',
    title: 'Evaluating Hybrid RAG Beyond Vibes: Hit@k, MRR, and Groundedness',
    status: 'Draft scaffold',
    category: 'Applied AI',
    readingTime: 'Outline · 6 min target',
    summary:
      'Lessons from combining BM25 lexical retrieval with ChromaDB vector search and Reciprocal Rank Fusion on a 521-chunk Islamic jurisprudence corpus.',
    outline: [
      'Why pure dense embeddings miss exact legal and Arabic citations.',
      'Implementing Reciprocal Rank Fusion (RRF) with minimal tuning knobs.',
      'Measuring Hit@4 and MRR before investing in generation prompts.',
      'Next step: separating retrieval accuracy from end-to-end groundedness.',
    ],
  },
  {
    slug: 'postgresql-schema-and-private-uploads',
    title: 'Designing PostgreSQL Schemas and Private Document Storage in Next.js',
    status: 'Draft scaffold',
    category: 'Backend & Systems',
    readingTime: 'Outline · 5 min target',
    summary:
      'Trade-offs behind opaque blob references, dual local/production storage drivers, and isolated PGlite integration tests for student registration workflows.',
    outline: [
      'Why applicant IDs and photos should never sit behind public bucket URLs.',
      'Keeping a clean StorageDriver interface for local disk vs Vercel Blob.',
      'Using an outbox table to decouple form submission from downstream jobs.',
      'Fast local and CI integration tests with PGlite.',
    ],
  },
  {
    slug: 'dp-route-optimization-tradeoffs',
    title: 'Dynamic Programming Notes: Modeling Route Optimization Trade-offs',
    status: 'Draft scaffold',
    category: 'Algorithms',
    readingTime: 'Outline · 7 min target',
    summary:
      'Breaking down state representation, transition costs, and memory-vs-runtime trade-offs when modeling route optimization problems with dynamic programming.',
    outline: [
      'Defining the subproblem and bitmask/index state cleanly.',
      'Top-down memoization vs bottom-up tabulation readability.',
      'Complexity bottlenecks and when heuristics replace exact DP.',
      'Benchmarking small vs medium inputs with reproducible test cases.',
    ],
  },
];
