import { expect, test } from '../../src/fixtures';
import { QuotePage } from '../../src/pages/QuotePage';
import { user } from '../../src/testData';

test('valid user reaches the quote desk @smoke', async ({ page, loginPage }) => {
  await loginPage.signIn(user.username, user.password);
  await expect(new QuotePage(page).heading).toBeVisible();
});

test('wrong password shows an error and stays on sign in', async ({ page, loginPage }) => {
  await loginPage.signIn(user.username, 'wrong');
  await expect(loginPage.error).toHaveText('Wrong username or password');
  await expect(new QuotePage(page).heading).toBeHidden();
});
