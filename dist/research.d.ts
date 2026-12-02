export interface AnswerSource {
    path: string;
    excerpt: string;
}
export declare function answerPrompt(question: string, sources: readonly AnswerSource[]): {
    system: string;
    user: string;
};
export declare function parseAnswer(text: string, count: number): {
    answer: string;
    sources: number[];
};
export interface EditTarget {
    path: string;
    content: string;
}
export interface ProposedEdit extends EditTarget {
    before: string;
}
export interface DiffLine {
    kind: 'context' | 'added' | 'removed';
    text: string;
}
/** Model output is constrained to explicitly selected existing notes. */
export declare function editPrompt(question: string, answer: string, targets: readonly EditTarget[]): {
    system: string;
    user: string;
};
export declare function parseEdits(text: string, targets: readonly EditTarget[]): ProposedEdit[];
/** A bounded, lossless line comparison. The changed middle is shown in full. */
export declare function editDiff(before: string, after: string): DiffLine[];
export declare function applyIfUnchanged(current: string, edit: ProposedEdit): string;
//# sourceMappingURL=research.d.ts.map