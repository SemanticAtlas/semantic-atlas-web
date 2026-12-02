import { type AnalysisResult } from '@semanticatlas/core';
export interface DriftEntry {
    id: string;
    similarity: number;
}
/** Choose the next unvisited note without depending on the explorer view or its timer. */
export declare function nextDriftStep(ids: readonly string[], knn: AnalysisResult['knn'], path: readonly DriftEntry[], adventurous: boolean, random?: () => number): DriftEntry | null;
//# sourceMappingURL=drift.d.ts.map