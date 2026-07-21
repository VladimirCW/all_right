import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Button, Label } from '../../controlers';

export class PopupPage extends BaseQuizePage {

    constructor(page: Page) {
        super(page)
    }

    /**
     * Modal dialog that can interrupt the quiz flow (e.g. step 18
     * "Вкажіть, хто заповнює анкету?").
     */
    get dialog() { return this.generate(Label, 'dialog.ui-modal'); }

    get optionBtn() { return this.generate(Button, 'dialog.ui-modal [data-mode]'); }

    async randomOption(): Promise<Button> {
        const allButtons = this.optionBtn.locator;
        const randomIndex = Math.floor(Math.random() * (await allButtons.count()));
        const randomBtnLocator = allButtons.nth(randomIndex);
        const randomBtnLocatorText = (await randomBtnLocator.innerText()).trim();
        return new Button(this.page, '', this.logComponent(`Random popup option: '${randomBtnLocatorText}'`), randomBtnLocator);
    }

    async selectRandom(): Promise<void> {
        const btn = await this.randomOption();
        await btn.click();
        await this.dialog.wait.to.be.invisible();
    }
}
