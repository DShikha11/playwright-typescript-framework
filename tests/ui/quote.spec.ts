import { expect, test } from '../../src/fixtures';
import { aQuote, rejectedCases } from '../../src/testData';

test('a quote shows its premium and appears in the list @smoke', async ({ quotePage }) => {
  await quotePage.requestQuote(aQuote({ name: 'Meera Iyer', age: 52 }));
  await expect(quotePage.premium).toHaveText('300');
  await expect(quotePage.rows).toHaveCount(1);
  await expect(quotePage.rows.first()).toContainText('Meera Iyer');
});

for (const { title, quote, error } of rejectedCases) {
  test(`rejects ${title}`, async ({ quotePage }) => {
    await quotePage.requestQuote(quote);
    await expect(quotePage.error).toHaveText(error);
    await expect(quotePage.rows).toHaveCount(0);
  });
}

test('shows the server error when the API fails', async ({ page, quotePage }) => {
  await page.route('**/api/quotes', (route) => route.fulfill({ status: 503, json: { error: 'Pricing is down' } }));
  await quotePage.requestQuote(aQuote());
  await expect(quotePage.error).toHaveText('Pricing is down');
});
