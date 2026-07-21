import { Page } from "@playwright/test";
import { BasePage } from "./basePage";
import { Button, Label } from "../controlers";

export abstract class BaseQuizePage extends BasePage {

    private static readonly URL_PART = '/uk/app/sign-up/long/charlie/age-range?utm_funnel=sign-up.long.charlie';

    constructor(page: Page) {
        super(page, BaseQuizePage.URL_PART)
    }

    get currentStep() { return this.generate(Label, '[class*="step-counter"] .text-fuchsia') }
    
    // Here there is bad approach of thaking n-th element
    // in real project I would ask developers to add attribute
    get availableSteps() { return this.generate(Label, '[class*="step-counter"] span:nth-child(3)') }

    get form() { return this.generate(Label, '.form-group'); }
    //get continue() { return this.generate(Button, 'button:text("Продовжити"), button:text("Зрозуміло")'); }
    get continue() { return this.generate(Button, 'button.fuchsia-secondary, button.orange'); }
}