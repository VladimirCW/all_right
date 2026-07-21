import { Page } from "@playwright/test";
import { Button, Label } from "../../controlers";
import { BaseFormPage } from "./baseFormPage";

export class UserEmailPage extends BaseFormPage {

    static readonly pageId = 'user-info-email';

    constructor(page: Page) {
        super(page)
    }

    /** Email-specific marker so FormStep picks this page (the wrapper class is shared with the phone step). */
    get form() { return this.generate(Label, 'input[name="email"]'); }

    /** "Пропустити" (Skip) — email is optional; skipping avoids extra verification. Rendered as a div, not a button. */
    get skipBtn() { return this.generate(Button, '.btn.fuchsia-secondary:has-text("Пропустити")'); }

    async fillAndContinue(): Promise<void> {
        await this.skipBtn.click();
        // Wait for the step to leave so the animated transition doesn't re-trigger skip.
        await this.form.wait.not.to.be.visible();
    }
}
