/**
 * The variables of the explorer's "Colour by" and "Size by", for each note, from the analysis
 * and from facts read from the vault. Missing values are null (categories) or NaN (numbers),
 * never zero: the explorer shows them in grey.
 */
import { STOP_WORDS, precursor, recentActivity, tokenize } from '@semanticatlas/core';
export const CATEGORY_BY = ['cluster', 'folder', 'tag', 'role'];
export const NUMBER_BY = ['bridge', 'isolation', 'precursor', 'activity', 'date', 'relevance', 'pagerank'];
export const SIZE_BY = ['degree', 'pagerank', 'centrality', 'activity', 'fixed'];
export const isCategory = (x) => CATEGORY_BY.includes(x);
/** Neighbour ids of each note, from the analysis's kNN (in the order of `result.notes`). */
function neighbourIds(ctx) {
    const order = [...ctx.result.notes.keys()];
    const { k, neighbours } = ctx.result.knn;
    return new Map(order.map((id, i) => [id, Array.from(neighbours.subarray(i * k, (i + 1) * k), (j) => order[j])]));
}
export function categoryValues(by, ids, ctx) {
    if (by === 'cluster') {
        const names = new Map(ctx.result.clusters.map((c) => [c.id, c.name]));
        return ids.map((id) => {
            const n = ctx.result.notes.get(id);
            return n ? (names.get(n.cluster) ?? null) : null;
        });
    }
    if (by === 'folder')
        return ids.map((id) => ctx.facts.get(id)?.folder || null);
    if (by === 'role')
        return ids.map((id) => ctx.result.notes.get(id)?.role ?? null);
    // Main tag: the note's tag used by the most notes of the vault.
    const counts = new Map();
    for (const f of ctx.facts.values())
        for (const t of new Set(f.tags))
            counts.set(t, (counts.get(t) ?? 0) + 1);
    return ids.map((id) => {
        const tags = ctx.facts.get(id)?.tags ?? [];
        if (tags.length === 0)
            return null;
        return [...tags].sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || (a < b ? -1 : 1))[0];
    });
}
export function numericValues(by, ids, ctx) {
    const { notes } = ctx.result;
    const minDated = ctx.minDated ?? 3;
    switch (by) {
        case 'pagerank':
            return ids.map((id) => notes.get(id)?.pagerank ?? Number.NaN);
        case 'bridge':
            return ids.map((id) => notes.get(id)?.participation ?? Number.NaN);
        case 'isolation':
            return ids.map((id) => notes.get(id)?.isolationCentile ?? Number.NaN);
        case 'date':
            return ids.map((id) => ctx.facts.get(id)?.date ?? Number.NaN);
        case 'relevance':
            return ids.map((id) => ctx.relevance?.get(id) ?? Number.NaN);
        case 'activity': {
            const near = neighbourIds(ctx);
            const modified = new Map([...ctx.facts].map(([id, f]) => [id, f.modified]));
            return ids.map((id) => recentActivity(near.get(id) ?? [], modified, ctx.now, ctx.activityDays ?? 30, minDated).value ?? Number.NaN);
        }
        case 'precursor': {
            const near = neighbourIds(ctx);
            const dates = new Map();
            for (const [id, f] of ctx.facts)
                if (f.date !== undefined)
                    dates.set(id, f.date);
            const sorted = Float64Array.from(dates.values()).sort();
            return ids.map((id) => precursor(id, near.get(id) ?? [], dates, sorted, minDated)?.excess ?? Number.NaN);
        }
    }
}
/** Raw values for "Size by"; null for a fixed size. */
export function sizeValues(by, ids, ctx) {
    switch (by) {
        case 'fixed':
            return null;
        case 'degree':
            return ids.map((id) => ctx.facts.get(id)?.degree ?? Number.NaN);
        case 'pagerank':
            return numericValues('pagerank', ids, ctx);
        case 'centrality':
            return ids.map((id) => ctx.result.notes.get(id)?.centrality ?? Number.NaN);
        case 'activity':
            return numericValues('activity', ids, ctx);
    }
}
/**
 * Words found in both texts, rarest in the vault first (`docFreq`: notes containing each word,
 * out of `docCount`); stop words, numbers and one-letter words are left out.
 */
export function sharedWords(a, b, docFreq, docCount, max = 6) {
    const words = (text) => new Set(tokenize(text).filter((w) => w.length > 2 && !STOP_WORDS.has(w) && !/^\d+$/.test(w)));
    const wb = words(b);
    return [...words(a)]
        .filter((w) => wb.has(w))
        .sort((x, y) => (docFreq.get(x) ?? docCount) - (docFreq.get(y) ?? docCount) || (x < y ? -1 : 1))
        .slice(0, max);
}
//# sourceMappingURL=variables.js.map