import portraitFull from '../assets/haikal_editorial_color.webp';
import portraitSmall from '../assets/haikal_editorial_color-440.webp';
import { PROFILE, SKILL_CATEGORIES, type Locale } from '../data/portfolio';

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const id = locale === 'id';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#171513] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Natural portrait framed cleanly — zero glow halo, zero fake marquee */}
          <div className="mx-auto w-full max-w-[340px] lg:col-span-4 lg:mx-0 lg:max-w-none">
            <div className="overflow-hidden rounded-xl bg-[#24201C]">
              <img
                src={portraitFull}
                srcSet={`${portraitSmall} 440w, ${portraitFull} 760w`}
                sizes="(max-width: 1024px) 340px, 320px"
                alt="Foto Muhammad Haikal Fadhil Imani"
                width={760}
                height={1013}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-sm text-[#9E978D]">
              {PROFILE.institution}, {PROFILE.location}
            </p>
          </div>

          {/* Grounded, human-written biography + clean skill list */}
          <div className="lg:col-span-8">
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
            >
              {id ? 'Tentang saya' : 'About'}
            </h2>

            <div className="mt-6 space-y-4 text-pretty text-base leading-[1.75] text-[#B0AAA0]">
              {PROFILE.aboutParagraphs[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[rgba(244,241,236,0.1)] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-[#F4F1EC]">
                  {id ? 'Pendidikan' : 'Education'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B0AAA0]">
                  {PROFILE.degree[locale]}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F4F1EC]">
                  {id ? 'Bahasa' : 'Languages'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B0AAA0]">
                  {PROFILE.languages[locale]}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F4F1EC]">
                  {id ? 'Ketersediaan' : 'Availability'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B0AAA0]">
                  {id ? 'Magang, junior, & full-time' : 'Internship, junior, & full-time'}
                </p>
              </div>
            </div>

            {/* Clean typography skill rows — zero bouncing bubbles */}
            <div className="mt-10 border-t border-[rgba(244,241,236,0.1)] pt-8">
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#F4F1EC]">
                {id ? 'Teknologi yang biasa dipakai' : 'Tools & technologies'}
              </h3>
              <dl className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((group) => (
                  <div key={group.title.en}>
                    <dt className="text-sm font-semibold text-[#C9A96E]">
                      {group.title[locale]}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-[1.7] text-[#B0AAA0]">
                      {group.skills.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
