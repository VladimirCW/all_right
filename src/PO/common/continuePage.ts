import { Page } from '@playwright/test';
import { BaseQuizePage } from '../baseQuizePage';
import { Button } from '../../controlers';

export class ContinuePage extends BaseQuizePage {


    constructor(page: Page) {
        super(page)
    }

    /**
     * Not good approad for such locator
     * In real project I would create a ticket for adding attribute like `data-test-id`
     */
    //get continue() { return this.generate(Button, 'button.fuchsia-secondary, button.orange'); }
}
