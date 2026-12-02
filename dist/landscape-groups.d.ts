import { type AnalysisResult, type Axis, type Period } from '@semanticatlas/core';
export type LandscapeColour = 'cluster' | 'nearest' | 'relevance';
export interface LandscapeGroups {
    groups: {
        id: number;
        name: string;
        stability?: number;
    }[];
    byNote: Map<string, number>;
}
/** Group notes consistently in the map and timeline. Relevance is shown in centile bands. */
export declare function landscapeGroups(result: AnalysisResult, mode: LandscapeColour, vectors: ReadonlyMap<string, Float32Array>, axes: readonly Axis[], missing: string): LandscapeGroups;
export declare function landscapeGrowth(groups: LandscapeGroups, dates: ReadonlyMap<string, number>, period: Period, allowed: ReadonlySet<string>): {
    periods: string[];
    rows: {
        counts: number[];
        undated: number;
        id: number;
        name: string;
        stability?: number;
    }[];
    max: number;
};
export declare function titleMatches(title: string, query: string): boolean;
export declare function inDateRange(timestamp: number | undefined, from: string, to: string): boolean;
//# sourceMappingURL=landscape-groups.d.ts.map