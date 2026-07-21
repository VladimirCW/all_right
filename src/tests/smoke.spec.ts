import { test, expect } from '@playwright/test';
import { OptionsPage, BookingPage, DashboardPage, RequestGottenPage } from '../PO';
import { Waiter } from '../helpers/element';
import { createLogger } from '../config/logger';
import { FormStep, OptionsStep, ContinueStep, PopupStep, QuizStep } from '../PO/steps';

const testId = 'SMOKE_1';

test(`[${testId}] app loads and key element is visible`, async ({ page }) => {
    process.env['testId'] = testId;
    const logger = createLogger(' ');

    const optionsPage = new OptionsPage(page);
    const bookingPage = new BookingPage(page);
    const dashboardPage = new DashboardPage(page);
    const requestGottenPage = new RequestGottenPage(page);
    const steps: QuizStep[] = [
        new PopupStep(page),
        new FormStep(page),
        new ContinueStep(page),
        new OptionsStep(page),
    ];

    // The sign-up funnel ends in one of two A/B variants of the
    // `QUIZ_CHARLIE_VS_AIGEN` experiment (id 363): variant A leads to the
    // self-service booking page -> dashboard, variant B to a lead-capture
    // "request received" page with no booking. Pre-seeding these experiment
    // cookies biases the run toward variant A so the richer booking/dashboard
    // path is exercised. It is best-effort — the server may still assign B — so
    // the test also handles the lead-capture terminal below.
    const domain = new URL(process.env['BASE_URL'] || 'https://stage.allright.com').hostname;
    await page.context().addCookies([
        { name: 'ab_tests', value: '363:A', domain, path: '/' },
        { name: 'experiments', value: JSON.stringify([{ alias: 'QUIZ_CHARLIE_VS_AIGEN', variant: 'A' }]), domain, path: '/' },
    ]);

    // Capture the user id and the phone submitted during the flow so the booking
    // can be validated end-to-end on the dashboard.
    const USER_API = /\/api\/v1\/users\/(\d+)/;
    let capturedUserId: string | undefined;
    let capturedPhone: string | undefined;
    page.on('request', (request) => {
        const idMatch = request.url().match(USER_API);
        if (idMatch) {
            capturedUserId = idMatch[1];
        }
        if (request.method() === 'POST' && request.url().endsWith('/api/v1/users')) {
            const phoneMatch = (request.postData() ?? '').match(/"phone"\s*:\s*"(\+?\d+)"/);
            if (phoneMatch) {
                capturedPhone = phoneMatch[1];
            }
        }
    });

    await test.step('complete the quiz', async () => {
        await optionsPage.goTo();
        await optionsPage.availableSteps.wait.to.be.visible();

        // Walk quiz steps until a terminal page appears (booking or lead-capture).
        while (true) {
            const currentStep = await Waiter.waitForResult(async () => {
                if (await bookingPage.isVisible() || await requestGottenPage.isVisible()) {
                    return null; // reached a terminal page — quiz complete
                }
                for (const step of steps) {
                    if (await step.isVisible()) {
                        return step;
                    }
                }
                return undefined;
            }, 'Waiting for quiz step or terminal page');

            if (!currentStep) break;

            const urlBefore = page.url();
            await currentStep.execute();

            await Waiter.waitFor(() => page.url() !== urlBefore, 'page navigation after step',
                { timeToWait: 5_000, frequency: 250 }).catch(() => undefined);
            await Waiter.delay(750);
        }
    });

    await test.step('book a lesson and validate confirmation', async () => {
        if (await bookingPage.isVisible()) {
            await bookingPage.submit();
        }

        await Waiter.waitFor(
            async () => (await dashboardPage.isVisible()) || (await requestGottenPage.isVisible()),
            'dashboard or request-gotten page',
            { timeToWait: 60_000, frequency: 500 }
        );

        if (await dashboardPage.isVisible()) {
            // Booked — validate the confirmation on the personal-account dashboard.
            if (capturedUserId) {
                logger.info(`Extracted user ID from '/api/v1/users/{id}' request: ${capturedUserId}`);
            } else {
                logger.warn(`No request matching '/api/v1/users/{id}' was observed`);
            }

            await expect(page).toHaveURL(/\/app\/dashboard/);
            // A trial lesson is booked and awaiting confirmation.
            await dashboardPage.trialLessonCard.should.be.visible();
            await dashboardPage.confirmationBanner.should.be.visible();
            // The virtual classroom entry point is present for the booked lesson.
            await dashboardPage.enterClassBtn.should.be.visible();
            // The lesson is tied to the phone number we submitted.
            if (capturedPhone) {
                await dashboardPage.confirmationBanner.should.have.textContainString(capturedPhone.replace('+', ''));
            }
        } else {
            // Lead-capture variant — no self-service booking; an admin follows up.
            await expect(page).toHaveURL(/request-gotten/);
            await requestGottenPage.thankYouText.should.be.visible();
            logger.info(`Sign-up ended on the lead-capture (request-gotten) page`);
        }
    });
});
