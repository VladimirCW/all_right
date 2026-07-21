import { Page } from "@playwright/test";
import { BaseFormPage } from "../form-pages/baseFormPage";
import { FormPageFactory } from "../form-pages";
import { GenericFormPage } from "../form-pages/genericFormPage";
import { QuizStep } from "./interfaces/IQuizStep";

export class FormStep implements QuizStep {

    private page: Page;
    private formPage: BaseFormPage | undefined;

    constructor(page: Page) {
        this.page = page;
    }

    async isVisible() {
        const specific = FormPageFactory.create(this.page);
        if (specific && (await specific.form.isVisible())) {
            this.formPage = specific;
            return true;
        }
        const generic = new GenericFormPage(this.page);
        if (await generic.input.isVisible()) {
            this.formPage = generic;
            return true;
        }
        this.formPage = undefined;
        return false;
    }

    async execute() {
        await this.formPage?.fillAndContinue();
    }
}