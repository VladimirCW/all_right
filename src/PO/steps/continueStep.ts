import { Page } from "@playwright/test";
import { ContinuePage } from "../common";
import { QuizeUrls } from "../../data/constants";
import { QuizStep } from "./interfaces/IQuizStep";

export class ContinueStep implements QuizStep {

    private continuePage: ContinuePage;
    
    constructor(page: Page) {
        this.continuePage = new ContinuePage(page);
    }
    
    async isVisible() {
        const continueBtn = this.continuePage.continue;
        return await continueBtn.isVisible()
            && await continueBtn.isEnabled()
            && !await this.continuePage.form.isExist();
    }

    async execute() {
        await this.continuePage.continue
            .clickAndWaitForResponse(QuizeUrls.TRACK);
    }
}