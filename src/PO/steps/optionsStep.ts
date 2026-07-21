import { Page } from "@playwright/test";
import { OptionsPage } from "../common";
import { QuizStep } from "./interfaces/IQuizStep";

export class OptionsStep implements QuizStep {

    private optionsPage: OptionsPage;

    constructor(page: Page) {
        this.optionsPage = new OptionsPage(page);
    }

    async isVisible() {
        return this.optionsPage.actionBtn.isVisible();
    }

    async execute() {
        await this.optionsPage.selectRandom();
    }
}