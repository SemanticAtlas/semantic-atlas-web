const LIMIT = 30;
const statuses = ['running', 'completed', 'interrupted', 'error'];
function validRun(value) {
    if (!value || typeof value !== 'object')
        return false;
    const run = value;
    return typeof run.model === 'string' && run.model.length > 0 && run.model.length <= 200 &&
        typeof run.status === 'string' && statuses.includes(run.status) &&
        ['startedAt', 'updatedAt', 'indexed', 'failed', 'activeMs', 'indexedTotal'].every((key) => typeof run[key] === 'number' && Number.isFinite(run[key]) && run[key] >= 0);
}
/** Local, bounded batch history. A running record from a previous process was interrupted. */
export class IndexHistory {
    save;
    now;
    runs;
    active = null;
    constructor(stored, save, now = Date.now) {
        this.save = save;
        this.now = now;
        this.runs = Array.isArray(stored) ? stored.filter(validRun).slice(0, LIMIT).map((run) => ({
            ...run, status: run.status === 'running' ? 'interrupted' : run.status,
        })) : [];
    }
    list() { return this.runs.map((run) => ({ ...run })); }
    record(model, indexed, failed, activeMs, indexedTotal, startedAt = this.now()) {
        if (indexed + failed === 0)
            return;
        const now = this.now();
        if (!this.active) {
            this.active = { startedAt, updatedAt: now, model, status: 'running', indexed: 0, failed: 0, activeMs: 0, indexedTotal };
            this.runs.unshift(this.active);
            this.runs.length = Math.min(this.runs.length, LIMIT);
        }
        this.active.indexed += indexed;
        this.active.failed += failed;
        this.active.activeMs += Math.max(0, activeMs);
        this.active.updatedAt = now;
        this.active.indexedTotal = indexedTotal;
        this.save(this.list());
    }
    finish(status) {
        if (!this.active)
            return;
        this.active.status = status;
        this.active.updatedAt = this.now();
        this.active = null;
        this.save(this.list());
    }
}
//# sourceMappingURL=index-history.js.map