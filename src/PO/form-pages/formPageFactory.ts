import { Page } from '@playwright/test';
import { QUIZ_STEPS } from './quizSteps';
import { BaseFormPage } from './baseFormPage';

type FormPageConstructor = {
    readonly pageId: string;
    new (page: Page): BaseFormPage;
};

const registry = new Map<string, FormPageConstructor>(
    QUIZ_STEPS.map(step => [step.pageId, step])
);

export class FormPageFactory {

    static create(page: Page): BaseFormPage | undefined {

        const url = new URL(page.url());

        const pageId = url.pathname
            .split('/')
            .filter(Boolean)
            .pop();

        if (!pageId)
            return undefined;

        const Step = registry.get(pageId);

        return Step ? new Step(page) : undefined;
    }

}