# Playwright + TypeScript framework

[![tests](https://github.com/DShikha11/playwright-typescript-framework/actions/workflows/tests.yml/badge.svg)](https://github.com/DShikha11/playwright-typescript-framework/actions/workflows/tests.yml)

UI, API and accessibility tests in one Playwright project. CI runs the UI suite on Chromium, Firefox and WebKit.

## Run it

You need Node.js 22.

```bash
npm ci
npx playwright install
npm test                 # API + UI
npm run test:smoke
npm run test:api         # no browser needed
npm run report           # open the HTML report
```

To use the Chrome you already have, skip the install step and set `BROWSER_CHANNEL=chrome`.

## What is covered

| Suite | Checks |
|---|---|
| `tests/api` | Premium at every pricing boundary, rejected values, sign in required |
| `tests/ui` | Sign in, quote journey, form errors, what the user sees when the API fails |
| `tests/ui/accessibility.spec.ts` | WCAG A and AA rules, using axe |

## Design choices

- **Fixtures do the setup.** A test asks for `quotePage` and gets a page that is already signed in.
- **One set of boundary data.** `src/testData.ts` holds the cases; the rejected ones run through both the API and the UI.
- **Failures are simulated.** One test makes the API return 503 and checks the user sees a clear message.
- **The app under test is in the repo.** A red build means a real problem, not a public demo site being down.
- **Traces only on failure.** A failed test keeps its trace and screenshot in the CI report.

Built with AI assistance (Claude Code). The app and all data are made up for this demo.
