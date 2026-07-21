import { ChildHobbyPage } from './childHobbyPage';
import { ChildNamePage } from './childNamePage';
import { UserPhonePage } from './userPhonePage';
import { UserEmailPage } from './userEmailPage';

export const QUIZ_STEPS = [
    ChildHobbyPage,
    ChildNamePage,
    UserPhonePage,
    UserEmailPage
] as const;
