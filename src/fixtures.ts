import { test as base } from '@playwright/test';
import { QuoteApi } from './api/QuoteApi';
import { LoginPage } from './pages/LoginPage';
import { QuotePage } from './pages/QuotePage';
import { user } from './testData';

interface Fixtures {
  loginPage: LoginPage;
  /** Quote page, already signed in. */
  quotePage: QuotePage;
  quoteApi: QuoteApi;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },
  quotePage: async ({ page, loginPage }, use) => {
    await loginPage.signIn(user.username, user.password);
    const quotePage = new QuotePage(page);
    await quotePage.heading.waitFor();
    await use(quotePage);
  },
  quoteApi: async ({ request }, use) => {
    await use(await QuoteApi.signIn(request, user.username, user.password));
  },
});

export { expect } from '@playwright/test';
