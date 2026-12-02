export interface StatisticsNote {
    path: string;
    folder: string;
    bytes: number;
    body: string;
    created: number;
    modified: number;
    cached: boolean;
    tags: string[];
    properties: Record<string, unknown> | null;
    headings: number[];
    resolved: number;
    unresolved: number;
    incoming: number;
    tasks: string[];
}
export interface Distribution {
    name: string;
    count: number;
}
export interface VaultStatisticsResult {
    notes: number;
    bytes: number;
    words: number;
    characters: number;
    medianWords: number;
    empty: number;
    cached: number;
    frontmatter: number;
    untagged: number;
    unlinked: number;
    resolved: number;
    unresolved: number;
    headings: number;
    tasks: {
        open: number;
        done: number;
        other: number;
    };
    folders: Distribution[];
    tags: Distribution[];
    properties: Distribution[];
    propertyTypes: Distribution[];
    lengths: Distribution[];
    headingLevels: Distribution[];
    created: Distribution[];
    modified: Distribution[];
}
export declare function countWords(text: string): number;
/** Counts one vault snapshot incrementally; metadata totals only include notes whose cache is available. */
export declare class VaultStatistics {
    private notes;
    private bytes;
    private words;
    private characters;
    private empty;
    private cached;
    private frontmatter;
    private untagged;
    private unlinked;
    private resolved;
    private unresolved;
    private headings;
    private readonly tasks;
    private readonly wordCounts;
    private readonly folders;
    private readonly tags;
    private readonly properties;
    private readonly propertyTypes;
    private readonly headingLevels;
    private readonly created;
    private readonly modified;
    add(note: StatisticsNote): void;
    result(): VaultStatisticsResult;
}
//# sourceMappingURL=statistics.d.ts.map