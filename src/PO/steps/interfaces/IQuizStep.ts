export interface QuizStep {
    isVisible(): Promise<boolean>;
    execute(): Promise<void>;
}