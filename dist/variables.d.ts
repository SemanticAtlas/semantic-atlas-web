/**
 * The variables of the explorer's "Colour by" and "Size by", for each note, from the analysis
 * and from facts read from the vault. Missing values are null (categories) or NaN (numbers),
 * never zero: the explorer shows them in grey.
 */
import { type AnalysisResult } from '@semanticatlas/core';
export type CategoryBy = 'cluster' | 'folder' | 'tag' | 'role';
export type NumberBy = 'bridge' | 'isolation' | 'precursor' | 'activity' | 'date' | 'relevance' | 'pagerank';
export type ColourBy = CategoryBy | NumberBy;
export type SizeBy = 'degree' | 'pagerank' | 'centrality' | 'activity' | 'fixed';
export declare const CATEGORY_BY: readonly CategoryBy[];
export declare const NUMBER_BY: readonly NumberBy[];
export declare const SIZE_BY: readonly SizeBy[];
export declare const isCategory: (x: ColourBy) => x is CategoryBy;
/** What the vault says about a note. */
export interface NoteFacts {
    folder: string;
    tags: string[];
    /** Date from the chosen source (undefined: no date). */
    date: number | undefined;
    modified: number;
    /** Explicit links in or out, other notes counted once. */
    degree: number;
}
export interface VariableContext {
    result: Pick<AnalysisResult, 'clusters' | 'notes' | 'knn'>;
    facts: ReadonlyMap<string, NoteFacts>;
    now: number;
    /** Recent activity: the last `activityDays` days (default 30). */
    activityDays?: number;
    /** Below this number of dated neighbours, no activity nor precursor value (default 3). */
    minDated?: number;
    /** Relevance centile of each note on the interest axes, when axes are declared. */
    relevance?: ReadonlyMap<string, number>;
}
export declare function categoryValues(by: CategoryBy, ids: readonly string[], ctx: VariableContext): (string | null)[];
export declare function numericValues(by: NumberBy, ids: readonly string[], ctx: VariableContext): number[];
/** Raw values for "Size by"; null for a fixed size. */
export declare function sizeValues(by: SizeBy, ids: readonly string[], ctx: VariableContext): number[] | null;
/**
 * Words found in both texts, rarest in the vault first (`docFreq`: notes containing each word,
 * out of `docCount`); stop words, numbers and one-letter words are left out.
 */
export declare function sharedWords(a: string, b: string, docFreq: ReadonlyMap<string, number>, docCount: number, max?: number): string[];
//# sourceMappingURL=variables.d.ts.map