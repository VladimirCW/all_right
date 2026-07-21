# all_right — Playwright smoke tests

Minimal Playwright + TypeScript setup with a trimmed element-interaction layer
extracted from `QA/Playwright`. Only dependency at runtime is `@playwright/test`.

## Documentation

- [Test Strategy](documentation/test_strategy.md) — automation approach, deterministic vs AI-assisted testing, A/B variant handling, and CI/CD integration.

## Install

```bash
npm install
npx playwright install chromium
```

## Configure

```bash
cp environments/.env.example environments/.env
# edit environments/.env — set BASE_URL, LOG_LEVEL, and any credentials
```

## Run

```bash
npm test              # headless
npm run test:headed   # headed
npm run test:ui       # Playwright UI mode
npm run report        # open the last HTML report
npm run lint          # ESLint
```

### Run in Docker

```bash
npm run docker:build   # build the image (Playwright + browsers)
npm run docker:test    # run the tests in a container
```

Override config at runtime, e.g. `docker run --rm -e BASE_URL=https://stage.allright.com all-right-tests`.

## Layout

| Path | Purpose |
|------|---------|
| `playwright.config.ts` | Test runner config (loads `environments/.env`, single Chromium project) |
| `src/config/logger.ts` | Console logger shim (`createLogger`) — no log4js |
| `src/controlers/baseElement.ts` | `PageContext`, `BaseElement`, `Input`, `Button`, `Label`, `Link` |
| `src/helpers/element.ts` | `Waiter`, fluent `ElementAssertions` / `ElementWaiter` / `InputWaiter` |
| `src/PO/homePage.ts` | Example page object |
| `src/tests/smoke.spec.ts` | The smoke test (fill in the TODO target constants) |

## Element API

Same authoring surface as the source framework:

```typescript
element.is.visible();               // assertion
element.should.textContain('x');    // assertion
element.should.not.be.visible();    // negated assertion
element.wait.to.be.visible();       // waiter
element.wait.not.to.be.visible();   // negated waiter
element.logsOff.click();            // suppress logging for one op
element.force.click();              // force click
input.clearAndFill('value');        // clear then fill
button.clickAndWaitForResponse(/api\/x/); // click + wait for network
```

## Writing the smoke test

Open `src/tests/smoke.spec.ts` and set `TARGET_URL`, `KEY_ELEMENT_SELECTOR`
(and optionally `EXPECTED_TITLE_CONTAINS`). The test self-skips until those are
provided. Model new page objects on `src/PO/homePage.ts`.
