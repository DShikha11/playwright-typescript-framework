export interface QuoteInput {
  name: string;
  age: number;
  cover: number;
}

export const user = { username: 'demo', password: 'demo-pass' };

export const aQuote = (overrides: Partial<QuoteInput> = {}): QuoteInput => ({
  name: 'Asha Rao', age: 35, cover: 100_000, ...overrides,
});

/** Boundary values for each pricing rule. Shared by the API and UI suites. */
export const pricingCases = [
  { title: 'youngest allowed age', quote: aQuote({ age: 18 }), premium: 200 },
  { title: 'last age before the loading', quote: aQuote({ age: 49 }), premium: 200 },
  { title: 'first age with the 1.5x loading', quote: aQuote({ age: 50 }), premium: 300 },
  { title: 'oldest allowed age', quote: aQuote({ age: 70 }), premium: 300 },
  { title: 'smallest cover', quote: aQuote({ cover: 10_000 }), premium: 20 },
  { title: 'largest cover', quote: aQuote({ cover: 1_000_000 }), premium: 2000 },
];

export const rejectedCases = [
  { title: 'age below minimum', quote: aQuote({ age: 17 }), error: 'Age must be 18 to 70' },
  { title: 'age above maximum', quote: aQuote({ age: 71 }), error: 'Age must be 18 to 70' },
  { title: 'cover below minimum', quote: aQuote({ cover: 9_999 }), error: 'Cover must be 10000 to 1000000' },
  { title: 'cover above maximum', quote: aQuote({ cover: 1_000_001 }), error: 'Cover must be 10000 to 1000000' },
  { title: 'blank customer name', quote: aQuote({ name: ' ' }), error: 'Customer name is required' },
];
