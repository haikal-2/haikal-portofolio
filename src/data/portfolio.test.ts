import { describe, expect, it } from 'vitest';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  EXPERIENCE_LIST,
  FEATURED_PROJECTS,
  FOCUS_AREAS,
  PORTFOLIO_LINKS,
  SECONDARY_PROJECTS,
  SKILL_GROUPS,
  isSafeExternalEndpoint,
} from './portfolio';
import { DESIGN_PROJECTS } from './design';
import { MOBILE_APPS } from './mobile';
import { WRITING_ARTICLES } from './writing';

describe('portfolio data integrity', () => {
  it('features exactly 4 projects and preserves secondary shipped work', () => {
    expect(FEATURED_PROJECTS).toHaveLength(4);
    expect(FEATURED_PROJECTS.map((p) => p.slug)).toEqual([
      'asisten-ai-fikih',
      'pmii-sainskaba',
      'spekcerdas-ai',
      'rumah-butik',
    ]);
    expect(SECONDARY_PROJECTS).toHaveLength(1);
    expect(SECONDARY_PROJECTS[0].name).toContain('Badal Umroh');
  });

  it('includes AI evaluation blocks for both AI projects', () => {
    const fikih = FEATURED_PROJECTS.find((p) => p.slug === 'asisten-ai-fikih');
    const spek = FEATURED_PROJECTS.find((p) => p.slug === 'spekcerdas-ai');
    expect(fikih?.evaluation?.metrics.length).toBeGreaterThanOrEqual(3);
    expect(spek?.evaluation?.metrics.length).toBeGreaterThanOrEqual(3);
  });

  it('groups skills into Languages, Frontend, Backend, AI & Data, and Tools', () => {
    expect(SKILL_GROUPS.map((g) => g.group)).toEqual([
      'Languages',
      'Frontend',
      'Backend',
      'AI & Data',
      'Tools',
    ]);
  });

  it('keeps experience, education, certifications, and writing scaffolds complete', () => {
    expect(EXPERIENCE_LIST).toHaveLength(4);
    expect(FOCUS_AREAS).toHaveLength(5);
    expect(EDUCATION_HISTORY).toHaveLength(2);
    expect(CERTIFICATIONS).toHaveLength(5);
    expect(WRITING_ARTICLES).toHaveLength(3);
    expect(PORTFOLIO_LINKS.linkedin).toBe(
      'https://www.linkedin.com/in/muhammad-haikal-fadhil-imani/'
    );
  });

  it('enforces https-only safe endpoints and valid project URLs', () => {
    expect(isSafeExternalEndpoint('')).toBe(false);
    expect(isSafeExternalEndpoint('http://insecure.example')).toBe(false);
    expect(isSafeExternalEndpoint('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalEndpoint('https://formspree.io/f/example')).toBe(true);

    for (const project of FEATURED_PROJECTS) {
      expect(project.links.live).toMatch(/^https:\/\//);
      expect(project.links.github).toMatch(/^https:\/\//);
    }
  });

  it('includes the published FitCast Google Play app with 4 screenshots', () => {
    const fitcast = MOBILE_APPS.find((app) => app.slug === 'fitcast');
    expect(fitcast).toBeDefined();
    expect(fitcast?.screens).toHaveLength(4);
    expect(fitcast?.playStoreUrl).toBe(
      'https://play.google.com/store/apps/details?id=app.project.kelompokgaul'
    );
  });

  it('includes the ByUs Figma design showcase with 9 screens and valid https links', () => {
    const byus = DESIGN_PROJECTS.find((p) => p.slug === 'byus');
    expect(byus).toBeDefined();
    expect(byus?.screens).toHaveLength(9);
    expect(byus?.links.figmaDesign).toMatch(/^https:\/\/www\.figma\.com\/design\//);
    expect(byus?.links.figmaPrototype).toMatch(/^https:\/\/www\.figma\.com\/proto\//);
  });

  it('does not leak raw TODO(metric) placeholders into public UI data', () => {
    const serialized = JSON.stringify({
      FEATURED_PROJECTS,
      EXPERIENCE_LIST,
      EDUCATION_HISTORY,
      CERTIFICATIONS,
      SKILL_GROUPS,
      WRITING_ARTICLES,
    });
    expect(serialized).not.toContain('TODO(metric)');
  });
});
