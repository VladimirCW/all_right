import { Page } from "@playwright/test";
import { Input } from "../../controlers";
import { BaseFormPage } from "./baseFormPage";

export class ChildNamePage extends BaseFormPage {

    static readonly pageId = 'child-name';

    constructor(page: Page) {
        super(page)
    }

    get childName() { return this.generate(Input, 'input[name="name"]'); }

    async fillAndContinue(options?: { name: string }): Promise<void> {
        await this.childName.fill(options?.name ?? `testName`);
        await super.continueAction();
    }
}