import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  type Locale,
} from '../data/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const id = locale === 'id';

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#100F0E] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-8">
        {/* Experience Ledger */}
        <div>
          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
          >
            {id ? 'Pengalaman' : 'Experience'}
          </h2>

          <div className="mt-10 divide-y divide-[rgba(244,241,236,0.1)] border-y border-[rgba(244,241,236,0.1)]">
            {EXPERIENCE_LIST.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-3">
                  <p className="tabular-nums text-sm font-medium text-[#9E978D]">
                    {item.period}
                  </p>
                  <p className="mt-0.5 text-sm text-[#9E978D]">{item.location}</p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-semibold text-[#F4F1EC]">
                    {item.role[locale]}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#C9A96E]">
                    {item.organization}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-pretty text-[15px] leading-[1.68] text-[#B0AAA0]">
                    {item.summary[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Side-by-Side */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#F4F1EC]">
              {id ? 'Pendidikan' : 'Education'}
            </h2>
            <div className="mt-6 divide-y divide-[rgba(244,241,236,0.1)] border-y border-[rgba(244,241,236,0.1)]">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={edu.institution} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#F4F1EC]">
                      {edu.institution}
                    </h3>
                    <span className="tabular-nums text-sm text-[#9E978D]">
                      {edu.period[locale]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#C9A96E]">{edu.program[locale]}</p>
                  {edu.focus && (
                    <p className="mt-2 text-sm leading-relaxed text-[#B0AAA0]">
                      {edu.focus[locale]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#F4F1EC]">
              {id ? 'Sertifikasi & Pelatihan' : 'Certifications'}
            </h2>
            <div className="mt-6 divide-y divide-[rgba(244,241,236,0.1)] border-y border-[rgba(244,241,236,0.1)]">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.issuer}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <h3 className="text-sm font-semibold text-[#F4F1EC] sm:col-span-4">
                    {cert.issuer}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B0AAA0] sm:col-span-8">
                    {cert.items.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
