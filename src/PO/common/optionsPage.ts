import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Button } from '../../controlers';
import { QuizeUrls } from '../../data/constants';
import { Waiter } from '../../helpers/element';

export class OptionsPage extends BaseQuizePage {


    constructor(page: Page) {
        super(page)
    }

    get actionBtn() { return this.generate(Button, '[data-mode]'); }

    async randomBtn() {
        const allButtons = this.actionBtn.locator;
        const randomIndex = Math.floor(Math.random() * (await allButtons.count()));
        const randomBtnLocator = allButtons.nth(randomIndex);
        const randomBtnLocatorText = (await randomBtnLocator.innerText()).trim();
        return new Button(this.page, '', this.logComponent(`Random button: '${randomBtnLocatorText}'`), randomBtnLocator );
    }

    async selectRandom(): Promise<void> {
        const btn = await this.randomBtn();
        const trackFired = this.page
            .waitForResponse(QuizeUrls.TRACK, { timeout: 60_000 })
            .then(() => true)
            .catch(() => false);
        const continueEnabled = Waiter
            .waitFor(() => this.continue.isEnabled(), 'continue enabled after option select',
                { timeToWait: 60_000, frequency: 300 })
            .then(() => true)
            .catch(() => false);
        await btn.click();
        await Promise.race([trackFired, continueEnabled]);
    }
}
