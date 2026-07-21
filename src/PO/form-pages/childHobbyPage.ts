import { Page } from "@playwright/test";
import { BaseFormPage } from "./baseFormPage";
import { Button } from "../../controlers";

export class ChildHobbyPage extends BaseFormPage {

    static readonly pageId = 'child-hobby';

    constructor(page: Page) {
        super(page)
    }

    get hobies() { return this.generate(Button, '[data-mode]'); }

    async randomHobbie() {
        const allButtons = this.hobies.locator;
        const randomIndex = Math.floor(Math.random() * (await allButtons.count()-1) + 1);
        const randomBtnLocator = allButtons.nth(randomIndex);
        const randomBtnLocatorText = (await randomBtnLocator.innerText()).trim();
        return new Button(this.page, '', this.logComponent(`Random button: '${randomBtnLocatorText}'`), randomBtnLocator );
    }

    async fillAndContinue(options?: { hobbies: Array<string> }): Promise<void> {
        if(options?.hobbies) {
            for(const hobbie of options.hobbies) {
                const hobbieLocator = this.hobies.locator
                    .filter({ hasText: hobbie });
                await this.generate(Button, '', { parent: hobbieLocator }).click();
            }
        } else {
            await (await this.randomHobbie()).click();
        }
        await super.continueAction();
    }
}