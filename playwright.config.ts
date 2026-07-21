import { defineConfig, devices } from '@playwright/test';

// Load environment variables (BASE_URL, credentials, LOG_LEVEL, ...). Copy
// environments/.env.example to environments/.env and fill in the real values.
require('dotenv').config({ path: './environments/.env' });

process.env['testId'] = process.env['testId'] || '';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
    testDir: './src/tests',
    /* Run tests in files in parallel */
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 1 : 0,
    /* One worker locally by default; override with WORKERS_AMOUNT. */
    workers: process.env['WORKERS_AMOUNT'] ? Number(process.env['WORKERS_AMOUNT']) : undefined,
    reporter: [['list'], ['html', { open: 'never' }]],
    /* 5-minute per-test timeout (override with TEST_TIMEOUT_IN_MINUTES). */
    timeout:
        (process.env['TEST_TIMEOUT_IN_MINUTES']
            ? Number(process.env['TEST_TIMEOUT_IN_MINUTES'])
            : 5) *
        60 *
        1_000,
    use: {
        /* Set BASE_URL to use relative page.goto('/') paths. */
        baseURL: process.env['BASE_URL'] || undefined,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        actionTimeout: 60_000,
        ignoreHTTPSErrors: true,
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
