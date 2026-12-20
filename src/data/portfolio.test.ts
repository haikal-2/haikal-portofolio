import { describe, expect, it } from 'vitest';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  ENGINEERING_PILLARS,
  NAV_ITEMS,
  ORGANIZATIONS,
  PORTFOLIO_LINKS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  isPlaceholderLink,
  isSafeExternalEndpoint,
} from './portfolio';

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === 'object') {
    for (const entry of Object.values(value)) collectStrings(entry, out);
  }
  return out;
}

describe('portfolio data integrity', () => {
  it('keeps the 5 engineering pillars, 5 projects, and live contact links', () => {
    expect(ENGINEERING_PILLARS).toHaveLength(5);
    expect(new Set(ENGINEERING_PILLARS.map((p) => p.id)).size).toBe(5);
    expect(PROJECTS.map((p) => p.name)).toEqual([
      'Rumah Butik',
      'SpekCerdas AI',
      'Asisten AI Fikih Terbimbing',
      'PMII Sainskaba',
      'Badal Umroh',
    ]);
    expect(PROCESS_STEPS).toHaveLength(5);
    expect(EDUCATION_HISTORY).toHaveLength(2);
    expect(CERTIFICATIONS).toHaveLength(5);
    expect(ORGANIZATIONS).toHaveLength(4);
    expect(SKILL_CATEGORIES).toHaveLength(5);
    expect(NAV_ITEMS).toHaveLength(5);

    expect(isPlaceholderLink(PORTFOLIO_LINKS.email)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.github)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.linkedin)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.cvPdf)).toBe(false);
  });

  it('never ships bracket placeholders or insecure project URLs', () => {
    for (const project of PROJECTS) {
      for (const url of [project.links.github, project.links.demo]) {
        expect(url === '' || /^https?:\/\//.test(url)).toBe(true);
      }
    }
    expect(PORTFOLIO_LINKS.projects.rumahButik.demo).toBe(
      'https://rumah-butik-e-commer-hxph.bolt.host/'
    );
    expect(PORTFOLIO_LINKS.projects.spekCerdasAi.demo).toBe(
      'https://spekcerdas-ai.vercel.app'
    );
    expect(PORTFOLIO_LINKS.projects.fikihRag.demo).toBe(
      'https://asisten-ai-fikih.vercel.app'
    );
    expect(PORTFOLIO_LINKS.projects.pmiiSaintek.demo).toBe(
      'https://pmiisainskaba-pi.vercel.app'
    );
    expect(PORTFOLIO_LINKS.projects.badalUmroh.demo).toBe(
      'https://badal-umrah-website-y0vt.bolt.host'
    );
  });

  it('enforces https-only safe endpoints for contact submission', () => {
    expect(isSafeExternalEndpoint('')).toBe(false);
    expect(isSafeExternalEndpoint('http://insecure.example')).toBe(false);
    expect(isSafeExternalEndpoint('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalEndpoint('https://formspree.io/f/example')).toBe(true);
  });

  it('contains zero em dashes or lorem ipsum in user-facing strings', () => {
    const allStrings = collectStrings([
      PROFILE,
      ENGINEERING_PILLARS,
      EDUCATION_HISTORY,
      CERTIFICATIONS,
      ORGANIZATIONS,
      SKILL_CATEGORIES,
      PROJECTS,
      PROCESS_STEPS,
      NAV_ITEMS,
    ]);
    for (const text of allStrings) {
      expect(text).not.toContain('—');
      expect(text.toLowerCase()).not.toContain('lorem ipsum');
    }
  });

  it('treats empty and bracketed values as placeholders only', () => {
    expect(isPlaceholderLink('')).toBe(true);
    expect(isPlaceholderLink('[URL]')).toBe(true);
    expect(isPlaceholderLink('https://github.com/haikal-2')).toBe(false);
  });
});
