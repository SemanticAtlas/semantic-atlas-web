export declare function randomItem<T>(items: readonly T[], random?: () => number): T | undefined;
/** A stable selection from the oldest half of the notes, based on modification time, not reads. */
export declare function dailyNotes(notes: readonly {
    id: string;
    modified: number;
}[], day: string, limit?: number): string[];
/** Choose an unvisited neighbour: close favours the first three, adventurous the remaining ones. */
export declare function walkNext<T extends {
    id: string;
}>(hits: readonly T[], visited: ReadonlySet<string>, adventurous: boolean, random?: () => number): T | undefined;
/** Fewest hops in the undirected semantic-neighbour graph, or null if disconnected. */
export declare function semanticBridge(result: {
    notes: ReadonlyMap<string, unknown>;
    knn: {
        k: number;
        neighbours: Uint32Array;
    };
}, start: string, end: string): string[] | null;
//# sourceMappingURL=discovery.d.ts.map