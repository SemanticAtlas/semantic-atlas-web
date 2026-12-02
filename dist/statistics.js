export function countWords(text) {
    return (text.match(/[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu) ?? []).length;
}
const increment = (map, key) => { map.set(key, (map.get(key) ?? 0) + 1); };
const distribution = (map) => [...map].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
const year = (time) => {
    if (!Number.isFinite(time) || time <= 0)
        return null;
    const date = new Date(time);
    return Number.isFinite(date.getTime()) ? String(date.getFullYear()) : null;
};
const valueType = (value) => {
    if (value === null)
        return 'null';
    if (Array.isArray(value))
        return 'list';
    if (value instanceof Date)
        return 'date';
    return typeof value === 'object' ? 'object' : typeof value;
};
/** Counts one vault snapshot incrementally; metadata totals only include notes whose cache is available. */
export class VaultStatistics {
    notes = 0;
    bytes = 0;
    words = 0;
    characters = 0;
    empty = 0;
    cached = 0;
    frontmatter = 0;
    untagged = 0;
    unlinked = 0;
    resolved = 0;
    unresolved = 0;
    headings = 0;
    tasks = { open: 0, done: 0, other: 0 };
    wordCounts = [];
    folders = new Map();
    tags = new Map();
    properties = new Map();
    propertyTypes = new Map();
    headingLevels = new Map();
    created = new Map();
    modified = new Map();
    add(note) {
        this.notes++;
        this.bytes += Math.max(0, note.bytes);
        const body = cleanMarkdown(note.body);
        const words = countWords(body);
        this.words += words;
        this.characters += Array.from(body).length;
        this.wordCounts.push(words);
        if (!body.trim())
            this.empty++;
        increment(this.folders, note.folder || '/');
        const created = year(note.created);
        const modified = year(note.modified);
        if (created)
            increment(this.created, created);
        if (modified)
            increment(this.modified, modified);
        if (!note.cached)
            return;
        this.cached++;
        const tags = new Set(note.tags);
        if (tags.size === 0)
            this.untagged++;
        for (const tag of tags)
            increment(this.tags, tag);
        if (note.properties && Object.keys(note.properties).length > 0) {
            this.frontmatter++;
            for (const [key, value] of Object.entries(note.properties)) {
                increment(this.properties, key);
                increment(this.propertyTypes, valueType(value));
            }
        }
        this.headings += note.headings.length;
        for (const level of note.headings)
            increment(this.headingLevels, String(level));
        this.resolved += note.resolved;
        this.unresolved += note.unresolved;
        if (note.resolved === 0 && note.unresolved === 0 && note.incoming === 0)
            this.unlinked++;
        for (const task of note.tasks) {
            if (task === ' ')
                this.tasks.open++;
            else if (task.toLowerCase() === 'x')
                this.tasks.done++;
            else
                this.tasks.other++;
        }
    }
    result() {
        const sorted = [...this.wordCounts].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        const medianWords = sorted.length === 0 ? 0 : sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
        const lengths = [
            { name: '0–99', count: sorted.filter((n) => n < 100).length },
            { name: '100–499', count: sorted.filter((n) => n >= 100 && n < 500).length },
            { name: '500–999', count: sorted.filter((n) => n >= 500 && n < 1000).length },
            { name: '1000+', count: sorted.filter((n) => n >= 1000).length },
        ];
        return {
            notes: this.notes, bytes: this.bytes, words: this.words, characters: this.characters, medianWords,
            empty: this.empty, cached: this.cached, frontmatter: this.frontmatter, untagged: this.untagged,
            unlinked: this.unlinked, resolved: this.resolved, unresolved: this.unresolved,
            headings: this.headings, tasks: { ...this.tasks }, folders: distribution(this.folders),
            tags: distribution(this.tags), properties: distribution(this.properties), propertyTypes: distribution(this.propertyTypes),
            lengths, headingLevels: distribution(this.headingLevels), created: distribution(this.created), modified: distribution(this.modified),
        };
    }
}
import { cleanMarkdown } from '@semanticatlas/core';
//# sourceMappingURL=statistics.js.map