import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Button, Label } from '../../controlers';

/**
 * Personal-account dashboard shown after a lesson is booked (`/uk/app/dashboard`).
 * It confirms the trial lesson was created, so it is the page to validate the
 * end of the sign-up funnel against.
 *
 * Locators are text-based because the page exposes no stable test ids — in a
 * real project we would request `data-test-id` attributes.
 */
export class DashboardPage extends BaseQuizePage {

    constructor(page: Page) {
        super(page)
    }

    /** Banner asking to confirm the lesson via the link sent to the booked phone number. */
    get confirmationBanner() { return this.generate(Label, 'p:has-text("Підтвердіть урок")'); }

    /** Trial-lesson card with the countdown to the booked lesson. */
    get trialLessonCard() { return this.generate(Label, 'p:has-text("Пробний урок через")'); }

    /** "Увійти до класу" — enter the virtual classroom (disabled until 30 min before the lesson). */
    get enterClassBtn() { return this.generate(Button, '[role="button"]:has-text("Увійти до класу")'); }

    async isVisible() {
        return this.trialLessonCard.isVisible();
    }
}
