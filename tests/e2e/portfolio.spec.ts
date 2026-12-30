import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home renders key sections, switches theme, and passes axe WCAG AA', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Muhammad Haikal Fadhil Imani'
  );
  await expect(page.getByRole('heading', { name: 'Profile and focus areas' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Experience & Organizations' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Writing' })).toBeVisible();

  // Verify axe passes on default theme
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);

  // Toggle focus tab in standalone profile stage
  await page.getByRole('tab', { name: /Applied AI & RAG/i }).click();
  await expect(page.locator('#focus-tabpanel h3')).toContainText('Applied AI & RAG');

  // Toggle theme and verify class flips
  const beforeDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  await page.getByRole('button', { name: /Switch to (light|dark) theme/i }).click();
  const afterDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  expect(afterDark).toBe(!beforeDark);
});

test('navigates to AI case study page and passes axe', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Read Asisten AI Fikih Terbimbing case study/i }).click();
  await expect(page).toHaveURL(/\/projects\/asisten-ai-fikih$/);
  await expect(page.getByRole('heading', { name: 'AI Evaluation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Architecture' })).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('renders FitCast Google Play app showcase and passes axe', async ({ page }) => {
  await page.goto('/apps/fitcast');
  await expect(
    page.getByRole('heading', { level: 1, name: /FitCast - Weather Outfit AI/i })
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'App Screens' })).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('renders ByUs Figma UI/UX showcase and passes axe', async ({ page }) => {
  await page.goto('/design/byus');
  await expect(page.getByRole('heading', { level: 1, name: 'ByUs' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'All 9 Screens' })).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('validates empty contact form submission', async ({ page }) => {
  await page.goto('/#contact');
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#contact [role="alert"]')).toHaveCount(3);
});

test('serves critical content with JavaScript disabled', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Muhammad Haikal Fadhil Imani'
  );
  await expect(page.getByRole('heading', { name: 'Profile and focus areas' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible();
  await ctx.close();
});
