import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../src/fixtures';

test('sign in page has no WCAG A/AA violations', async ({ page, loginPage }) => {
  await expect(loginPage.error).toBeEmpty();
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations).toEqual([]);
});

test('quote page has no WCAG A/AA violations', async ({ page, quotePage }) => {
  await expect(quotePage.heading).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations).toEqual([]);
});
