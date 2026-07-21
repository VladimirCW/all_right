import { Page } from "@playwright/test";
import { Input, Label } from "../../controlers";
import { BaseFormPage } from "./baseFormPage";

export class UserPhonePage extends BaseFormPage {

    static readonly pageId = 'user-info-phone';

    constructor(page: Page) {
        super(page)
    }

    get form() { return this.generate(Label, '.phone-wrapper'); }

    get phone() { return this.generate(Input, 'input[autocomplete="tel"]'); }

    async fillAndContinue(options?: { phone: string }): Promise<void> {
        const number = options?.phone ?? UserPhonePage.uniquePhone();
        await this.phone.clear();
        await this.phone.pressSequentially(number);
        // Blur so intl-tel-input fires its change/validation and enables Continue.
        await this.phone.locator.first().blur();
        await super.continueAction();
        // The step transitions with an animation that briefly keeps this page in
        // the DOM (with a stale URL). Wait for the phone input to leave so the
        // loop doesn't re-detect and re-run this step on the next page.
        await this.phone.wait.not.to.be.visible();
    }

    /**
     * Sign-up rejects duplicate numbers with `AUTH_PHONE_NOT_UNIQUE` (422) and
     * then redirects to the login page, so a fixed number only works on the very
     * first run. Keep the `+373 222` prefix that the flow accepts and randomise
     * the last 5 subscriber digits to register a unique user each run.
     */
    private static uniquePhone(): string {
        let tail = '';
        for (let i = 0; i < 5; i++) {
            tail += Math.floor(Math.random() * 10);
        }
        return `+373222${tail}`;
    }
}
