import { Page } from "@playwright/test";
import { Input } from "../../controlers";
import { BaseFormPage } from "./baseFormPage";

export class GenericFormPage extends BaseFormPage {

    static readonly pageId = '';

    constructor(page: Page) {
        super(page)
    }

    get input() { return this.generate(Input, '.form-group input, form input'); }

    async fillAndContinue(options?: { value: string }): Promise<void> {
        await this.input.locator.first().fill(options?.value ?? `testName`);
        await super.continueAction();
    }
}
