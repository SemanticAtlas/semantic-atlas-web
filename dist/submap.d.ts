/** Which notes a sub-map shows: a cluster, a folder, a tag, the notes shown, or a drift path. */
import type { NoteFacts } from './variables.js';
export type SubmapKind = 'cluster' | 'folder' | 'tag' | 'shown' | 'path';
export declare const SUBMAP_KINDS: readonly SubmapKind[];
export declare const SUBMAP_MIN = 20;
export declare const SUBMAP_MAX = 2000;
export interface SubmapSource {
    selected: string | null;
    result: {
        clusters: readonly {
            id: number;
            name: string;
            members: readonly string[];
        }[];
        notes: ReadonlyMap<string, {
            cluster: number;
        }>;
    };
    facts: ReadonlyMap<string, NoteFacts>;
    /** Notes currently shown (filter and legend applied). */
    shown?: readonly string[];
    /** Notes of the drift path. */
    path?: readonly string[];
    /** Label of the "shown" or "path" sub-map. */
    label?: string;
}
export type Subset = {
    ids: string[];
    label: string;
} | {
    error: 'noSelection' | 'tooFew' | 'tooMany';
    count?: number;
};
export declare function subsetFor(kind: SubmapKind, src: SubmapSource): Subset;
//# sourceMappingURL=submap.d.ts.map