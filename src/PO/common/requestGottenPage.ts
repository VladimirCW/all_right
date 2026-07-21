import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Label } from '../../controlers';

/**
 * Lead-capture confirmation shown at the end of the sign-up funnel when the A/B
 * experiment (`QUIZ_CHARLIE_VS_AIGEN`, id 363) assigns variant B
 * (`/uk/app/request-gotten`): no self-service booking, an admin follows up.
 * The alternative terminal to the self-service BookingPage / DashboardPage.
 */
export class RequestGottenPage extends BaseQuizePage {

    constructor(page: Page) {
        super(page)
    }

    /** "Ваш запит отримано" — request-received confirmation text. */
    get thankYouText() { return this.generate(Label, 'p:has-text("запит отримано")'); }

    async isVisible() {
        return this.url.includes('/request-gotten');
    }
}
