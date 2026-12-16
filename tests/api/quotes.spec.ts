import { expect, test } from '../../src/fixtures';
import { aQuote, pricingCases, rejectedCases } from '../../src/testData';

for (const { title, quote, premium } of pricingCases) {
  test(`prices ${title}`, async ({ quoteApi }) => {
    const res = await quoteApi.create(quote);
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject({ ...quote, premium });
  });
}

for (const { title, quote, error } of rejectedCases) {
  test(`rejects ${title}`, async ({ quoteApi }) => {
    const res = await quoteApi.create(quote);
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({ error });
  });
}

test('a created quote is returned by the list @smoke', async ({ quoteApi }) => {
  const created = await (await quoteApi.create(aQuote())).json();
  expect(await (await quoteApi.list()).json()).toEqual([created]);
});

test('refuses requests without a token', async ({ request }) => {
  expect((await request.get('/api/quotes')).status()).toBe(401);
});
