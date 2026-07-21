import { Page } from "@playwright/test";
import { PopupPage } from "../common";
import { QuizStep } from "./interfaces/IQuizStep";

/**
 * Handles the modal dialog that interrupts step 18
 * ("Вкажіть, хто заповнює анкету?").
 */
export class PopupStep implements QuizStep {

    private popupPage: PopupPage;

    constructor(page: Page) {
        this.popupPage = new PopupPage(page);
    }

    async isVisible() {
        return this.popupPage.dialog.isVisible();
    }

    async execute() {
        await this.popupPage.selectRandom();
    }
}
