export type TimelinePeriod = 'year' | 'quarter' | 'month';
export interface TimelineNote {
    id: string;
    title: string;
    group: number;
    date: number | null;
}
export interface TimelineGroup {
    id: number;
    name: string;
}
export interface TimelineInput {
    notes: readonly TimelineNote[];
    groups: readonly TimelineGroup[];
    period: TimelinePeriod;
    title?: string;
    from?: string;
    to?: string;
}
export interface TimelineSelection {
    group?: number;
    period?: string | null;
}
export interface TimelineDetail extends TimelineSelection {
    ids: string[];
}
export interface TimelineRow extends TimelineGroup {
    counts: number[];
    undated: number;
}
export interface TimelineResult {
    periods: string[];
    rows: TimelineRow[];
    select(selection: TimelineSelection): TimelineDetail;
}
export interface TimelineLabels {
    caption: string;
    group: string;
    undated: string;
    groupLabel(name: string): string;
    periodLabel(period: string): string;
    cellLabel(group: string, period: string, count: number): string;
}
/** Construct the table and selection from the same filtered snapshot; no files are read. */
export declare function buildTimeline(input: TimelineInput): TimelineResult;
/** Replace the host container with a keyboard-accessible table and report selected note IDs. */
export declare function renderTimeline(root: HTMLElement, data: TimelineResult, labels: TimelineLabels, onSelect: (detail: TimelineDetail) => void): void;
//# sourceMappingURL=timeline.d.ts.map