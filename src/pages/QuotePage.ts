import type { Locator, Page } from '@playwright/test';
import type { QuoteInput } from '../testData';

export class QuotePage {
  readonly heading: Locator;
  readonly premium: Locator;
  readonly error: Locator;
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'New quote' });
    this.premium = page.locator('#premium');
    this.error = page.locator('#quote-error');
    this.rows = page.locator('#quotes tbody tr');
  }

  async requestQuote({ name, age, cover }: QuoteInput): Promise<void> {
    await this.page.getByLabel('Customer name').fill(name);
    await this.page.getByLabel('Age').fill(String(age));
    await this.page.getByLabel('Cover amount').fill(String(cover));
    await this.page.getByRole('button', { name: 'Get quote' }).click();
  }
}
