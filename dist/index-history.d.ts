export type IndexRunStatus = 'running' | 'completed' | 'interrupted' | 'error';
export interface IndexRun {
    startedAt: number;
    updatedAt: number;
    model: string;
    status: IndexRunStatus;
    indexed: number;
    failed: number;
    activeMs: number;
    indexedTotal: number;
}
/** Local, bounded batch history. A running record from a previous process was interrupted. */
export declare class IndexHistory {
    private readonly save;
    private readonly now;
    private runs;
    private active;
    constructor(stored: unknown, save: (runs: readonly IndexRun[]) => void, now?: () => number);
    list(): IndexRun[];
    record(model: string, indexed: number, failed: number, activeMs: number, indexedTotal: number, startedAt?: number): void;
    finish(status: Exclude<IndexRunStatus, 'running'>): void;
}
//# sourceMappingURL=index-history.d.ts.map