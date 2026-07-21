import { Page } from "@playwright/test";
import { BaseQuizePage } from "../baseQuizePage";
import { Button, Label } from "../../controlers";
import { QuizeUrls } from "../../data/constants";

export abstract class BaseFormPage extends BaseQuizePage {

    constructor(page: Page) {
        super(page)
    }

    static readonly pageId: string;
    abstract fillAndContinue(options?: Record<string, unknown>): Promise<void>;

    /**
     * This one line wrapper I created fo few reasons:
     * - in future continue action may require extra validation, waiters
     * - now we can avoid extra exporting of the constants
     */
    async continueAction(): Promise<void> {
        // await this.continue.clickAndWaitForResponse(QuizeUrls.TRACK);
        await this.continue.click();
    }
}