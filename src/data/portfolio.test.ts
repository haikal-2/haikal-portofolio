import { describe, expect, it } from 'vitest';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  FOCUS_AREAS,
  NAV_ITEMS,
  PORTFOLIO_LINKS,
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
  it('keeps the 5 projects, 4 experience roles, 5 certification groups, and live links', () => {
    expect(PROJECTS).toHaveLength(5);
    expect(PROJECTS.map((p) => p.id)).toEqual([
      'fikihRag',
      'rumahButik',
      'spekCerdasAi',
      'pmiiSaintek',
      'badalUmroh',
    ]);
    expect(EXPERIENCE_LIST).toHaveLength(4);
    expect(FOCUS_AREAS).toHaveLength(5);
    expect(CERTIFICATIONS).toHaveLength(5);
    expect(EDUCATION_HISTORY).toHaveLength(2);
    expect(SKILL_CATEGORIES).toHaveLength(4);
    expect(NAV_ITEMS).toHaveLength(4);

    expect(isPlaceholderLink(PORTFOLIO_LINKS.email)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.github)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.linkedin)).toBe(false);
    expect(isPlaceholderLink(PORTFOLIO_LINKS.cvPdf)).toBe(false);
  });

  it('uses valid https URLs for all project links', () => {
    for (const project of PROJECTS) {
      for (const url of [project.links.github, project.links.demo]) {
        expect(url === '' || /^https:\/\//.test(url)).toBe(true);
      }
    }
    expect(PORTFOLIO_LINKS.linkedin).toBe(
      'https://www.linkedin.com/in/muhammad-haikal-fadhil-imani/'
    );
  });

  it('enforces https-only safe endpoints for contact submission', () => {
    expect(isSafeExternalEndpoint('')).toBe(false);
    expect(isSafeExternalEndpoint('http://insecure.example')).toBe(false);
    expect(isSafeExternalEndpoint('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalEndpoint('https://formspree.io/f/example')).toBe(true);
  });

  it('contains zero em dashes or lorem ipsum in user-facing copy', () => {
    const allStrings = collectStrings([
      PROFILE,
      FOCUS_AREAS,
      EDUCATION_HISTORY,
      EXPERIENCE_LIST,
      CERTIFICATIONS,
      SKILL_CATEGORIES,
      PROJECTS,
      NAV_ITEMS,
    ]);
    for (const text of allStrings) {
      expect(text).not.toContain('—');
      expect(text.toLowerCase()).not.toContain('lorem ipsum');
    }
  });
});
