import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  SKILL_CATEGORIES,
  type Locale,
} from '../data/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

type DeckTab = 'experience' | 'education' | 'certs';

interface DeckCard {
  key: string;
  meta: string;
  title: string;
  subtitle: string;
  body: string;
  items?: string[];
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const [tab, setTab] = useState<DeckTab>('experience');
  const railRef = useRef<HTMLDivElement | null>(null);
  const id = locale === 'id';

  const tabs: { id: DeckTab; label: string }[] = [
    { id: 'experience', label: id ? 'Pengalaman' : 'Experience' },
    { id: 'education', label: id ? 'Pendidikan' : 'Education' },
    { id: 'certs', label: id ? 'Sertifikasi' : 'Certifications' },
  ];

  const cards: DeckCard[] =
    tab === 'experience'
      ? EXPERIENCE_LIST.map((exp, idx) => ({
          key: `${exp.organization}-${exp.period}`,
          meta: `0${idx + 1} · ${exp.period}`,
          title: exp.role[locale],
          subtitle: `${exp.organization} · ${exp.location}`,
          body: exp.summary[locale],
        }))
      : tab === 'education'
        ? EDUCATION_HISTORY.map((edu, idx) => ({
            key: edu.institution,
            meta: `0${idx + 1} · ${edu.period[locale]}`,
            title: edu.institution,
            subtitle: `${edu.program[locale]} · ${edu.location}`,
            body: edu.focus?.[locale] ?? (id ? 'Pendidikan menengah atas.' : 'High school education.'),
          }))
        : CERTIFICATIONS.map((cert, idx) => ({
            key: cert.issuer,
            meta: `0${idx + 1} · ${id ? 'Sertifikasi' : 'Credential'}`,
            title: cert.issuer,
            subtitle: `${cert.items.length} ${id ? 'program selesai' : 'completed'}`,
            body: '',
            items: cert.items,
          }));

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * 310, behavior: 'smooth' });
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#100F0E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric horizontal carousel (mirroring reference bottom band) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="experience-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
            >
              {id ? 'Pengalaman & kredensial' : 'Experience & credentials'}
            </h2>

            <p className="mt-4 max-w-[38ch] text-pretty text-[15px] leading-[1.7] text-[#B0AAA0]">
              {id
                ? 'Riwayat pengembangan web, kepemimpinan organisasi, pendidikan, dan sertifikasi dari Google, Dicoding, Oracle, serta Cisco.'
                : 'Background across web engineering, student leadership, education, and certifications from Google, Dicoding, Oracle, and Cisco.'}
            </p>

            {/* Clean underline tabs */}
            <div
              role="group"
              aria-label={id ? 'Kategori kredensial' : 'Credential category'}
              className="mt-6 flex flex-wrap items-center gap-5 border-b border-[rgba(244,241,236,0.12)]"
            >
              {tabs.map((opt) => {
                const active = tab === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTab(opt.id);
                      if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: 'auto' });
                    }}
                    className={`relative min-h-[42px] whitespace-nowrap pb-2 text-sm font-medium transition-colors ${
                      active
                        ? 'border-b-2 border-[#C9A96E] text-[#F4F1EC]'
                        : 'text-[#9E978D] hover:text-[#F4F1EC]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Minimal ← → controls placed exactly like the reference */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label={id ? 'Geser kartu ke kiri' : 'Scroll cards left'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,241,236,0.2)] text-[#F4F1EC] transition-colors hover:border-[#F4F1EC] hover:bg-[#1A1815]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label={id ? 'Geser kartu ke kanan' : 'Scroll cards right'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,241,236,0.2)] text-[#F4F1EC] transition-colors hover:border-[#F4F1EC] hover:bg-[#1A1815]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right horizontal card rail */}
          <div className="lg:col-span-8">
            <div
              ref={railRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
              {cards.map((card) => (
                <article
                  key={card.key}
                  className="flex min-h-[290px] w-[82vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-xl border border-[rgba(244,241,236,0.08)] bg-[linear-gradient(155deg,#1C1916_0%,#141210_100%)] p-6 sm:w-[290px]"
                >
                  <div>
                    <p className="tabular-nums text-xs font-medium text-[#9E978D]">{card.meta}</p>
                    <h3 className="mt-4 text-xl font-bold leading-snug tracking-[-0.02em] text-[#F4F1EC]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#C9A96E]">{card.subtitle}</p>
                  </div>

                  {card.items ? (
                    <ul className="mt-6 space-y-1.5 text-xs leading-relaxed text-[#B0AAA0]">
                      {card.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-6 text-pretty text-sm leading-[1.65] text-[#B0AAA0]">
                      {card.body}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Clean plain-text skill summary ledger */}
        <div className="mt-20 border-t border-[rgba(244,241,236,0.1)] pt-12">
          <h3 className="text-lg font-semibold text-[#F4F1EC]">
            {id ? 'Teknologi yang biasa dipakai' : 'Core technologies'}
          </h3>

          <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title.id}>
                <dt className="text-sm font-medium text-[#C9A96E]">{category.title[locale]}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#B0AAA0]">
                  {category.skills.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
