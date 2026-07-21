import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Button } from '../../controlers';

export class BookingPage extends BaseQuizePage {

    constructor(page: Page) {
        super(page)
    }

    get submitBtn() { return this.generate(Button, 'button:has-text("Забронювати урок")'); }

    /**
     * Not good approach for locator - in real project should be requested to add attributes
     */
    get availableTimeSlots() { return this.generate(Button, '.grid-cols-4 button:not([disabled])'); }

    async isVisible() {
        return this.submitBtn.isVisible();
    }

    async selectAnyTime(): Promise<void> {
        const slots = this.availableTimeSlots.locator;
        if (await slots.count() > 0) {
            await slots.first().click();
        }
    }

    async submit(): Promise<void> {
        await this.selectAnyTime();
        await this.submitBtn.click();
    }
}
