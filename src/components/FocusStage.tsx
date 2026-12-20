'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Code2, Cpu, LayoutTemplate, Smartphone, Users } from 'lucide-react';
import portraitSmall from '@/assets/haikal_editorial_color-440.webp';
import stageBg from '@/assets/hero_window_bg.webp';
import stageBgLight from '@/assets/hero_window_bg_light.webp';
import { FOCUS_AREAS, PROFILE, type FocusArea } from '@/data/portfolio';

const ICONS: Record<FocusArea['id'], typeof Code2> = {
  fullstack: Code2,
  ai: Cpu,
  android: Smartphone,
  ui: LayoutTemplate,
  leadership: Users,
};

export function FocusStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FOCUS_AREAS[activeIndex] ?? FOCUS_AREAS[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % FOCUS_AREAS.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + FOCUS_AREAS.length) % FOCUS_AREAS.length);
    }
  };

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative overflow-hidden border-t border-line bg-bg py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural window texture on light mode */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 block dark:hidden">
        <Image
          src={stageBgLight}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right opacity-[0.42] select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #faf8f4 0%, rgba(250,248,244,0.88) 40%, rgba(250,248,244,0.48) 76%, rgba(250,248,244,0.8) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #faf8f4 0%, transparent 20%, transparent 72%, #faf8f4 100%)',
          }}
        />
      </div>

      {/* Subtle architectural window texture on dark mode */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden dark:block">
        <Image
          src={stageBg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right opacity-[0.22] select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0f0e0d 0%, rgba(15,14,13,0.88) 42%, rgba(15,14,13,0.52) 76%, rgba(15,14,13,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0f0e0d 0%, transparent 20%, transparent 72%, #0f0e0d 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="profile-heading" className="sr-only">
          Profile and focus areas
        </h2>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: active focus tabpanel */}
          <div
            role="tabpanel"
            id="focus-tabpanel"
            aria-labelledby={`focus-tab-${active.id}`}
            className="order-2 lg:order-1 lg:col-span-4"
          >
            <p className="tabular-nums text-xs font-semibold text-accent">
              {active.index} / 0{FOCUS_AREAS.length} · {PROFILE.shortName}
            </p>

            <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              {active.title}
            </h3>

            <p className="mt-4 max-w-[42ch] text-pretty text-[15px] leading-[1.72] text-ink-secondary">
              {active.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/#projects"
                className="inline-flex min-h-[44px] items-center rounded-md border border-line-strong px-5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
              >
                Explore projects
              </Link>
              <Link
                href="/#experience"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
              >
                Experience
              </Link>
            </div>
          </div>

          {/* Center column: full-color Haikal portrait cutout dissolving smoothly into bg */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[360px]">
              <Image
                src={portraitSmall}
                alt="Portrait of Muhammad Haikal Fadhil Imani"
                width={360}
                height={480}
                className="block w-full object-contain object-bottom select-none"
                style={{
                  maskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 99%)',
                  WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 72%, transparent 99%)',
                }}
              />
            </div>
          </div>

          {/* Right column: vertical 01-05 selector tabs + factual stack note */}
          <div className="order-3 flex flex-col justify-between gap-8 lg:col-span-3 lg:items-end">
            <div
              role="tablist"
              aria-label="Select focus area"
              onKeyDown={handleKeyDown}
              className="flex w-full flex-col gap-2 lg:max-w-[230px]"
            >
              {FOCUS_AREAS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    id={`focus-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="focus-tabpanel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-md border-l-2 px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-accent bg-surface-elevated text-ink'
                        : 'border-transparent bg-surface/80 text-ink-tertiary hover:bg-surface-elevated hover:text-ink'
                    }`}
                  >
                    <span className="tabular-nums text-xs font-semibold text-accent">
                      {item.index}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:max-w-[230px] lg:text-right">
              <p className="text-pretty text-xs leading-relaxed text-ink-tertiary">{active.note}</p>
              <p className="mt-2 text-xs font-medium text-ink-secondary">{active.stackLine}</p>
            </div>
          </div>
        </div>

        {/* Bottom-center 5 circular icon selectors */}
        <div
          className="mt-10 flex items-center justify-center gap-3 sm:gap-4"
          role="group"
          aria-label="Quick focus selector"
        >
          {FOCUS_AREAS.map((item, idx) => {
            const Icon = ICONS[item.id];
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={item.label}
                aria-pressed={isActive}
                title={item.label}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
                  isActive
                    ? 'border-ink bg-surface-elevated text-ink'
                    : 'border-line-strong bg-surface text-ink-tertiary hover:border-ink hover:text-ink'
                }`}
              >
                <Icon
                  className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
