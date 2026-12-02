export type TimelinePeriod = 'year' | 'quarter' | 'month';
export interface TimelineNote { id: string; title: string; group: number; date: number | null }
export interface TimelineGroup { id: number; name: string }
export interface TimelineInput {
	notes: readonly TimelineNote[];
	groups: readonly TimelineGroup[];
	period: TimelinePeriod;
	title?: string;
	from?: string;
	to?: string;
}
export interface TimelineSelection { group?: number; period?: string | null }
export interface TimelineDetail extends TimelineSelection { ids: string[] }
export interface TimelineRow extends TimelineGroup { counts: number[]; undated: number }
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

const normalise = (value: string): string => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();

function validBound(value: string): boolean {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const time = Date.parse(`${value}T00:00:00.000Z`);
	return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

function periodOf(date: Date, period: TimelinePeriod): string {
	const year = date.getUTCFullYear();
	if (period === 'year') return String(year);
	if (period === 'quarter') return `${year}-Q${Math.floor(date.getUTCMonth() / 3) + 1}`;
	return `${year}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

/** Construct the table and selection from the same filtered snapshot; no files are read. */
export function buildTimeline(input: TimelineInput): TimelineResult {
	const from = input.from ?? '', to = input.to ?? '';
	if ((from && !validBound(from)) || (to && !validBound(to)) || (from && to && from > to)) throw new Error('Invalid timeline date range');
	const groupIds = new Set(input.groups.map((group) => group.id));
	if (groupIds.size !== input.groups.length) throw new Error('Duplicate timeline group');
	const seen = new Set<string>();
	const words = normalise(input.title ?? '').trim().split(/\s+/).filter(Boolean);
	const entries: { id: string; group: number; period: string | null }[] = [];
	for (const note of input.notes) {
		if (seen.has(note.id)) throw new Error('Duplicate timeline note');
		seen.add(note.id);
		if (!groupIds.has(note.group)) throw new Error('Unknown timeline group');
		if (!words.every((word) => normalise(note.title).includes(word))) continue;
		const date = note.date !== null && Number.isFinite(note.date) ? new Date(note.date) : null;
		const valid = date && Number.isFinite(date.getTime()) ? date : null;
		if ((from || to) && !valid) continue;
		if (valid && (from || to)) {
			const day = valid.toISOString().slice(0, 10);
			if ((from && day < from) || (to && day > to)) continue;
		}
		entries.push({ id: note.id, group: note.group, period: valid ? periodOf(valid, input.period) : null });
	}
	const periods = [...new Set(entries.flatMap((entry) => entry.period === null ? [] : [entry.period]))].sort();
	const positions = new Map(periods.map((period, i) => [period, i]));
	const rows = input.groups.map((group) => ({ ...group, counts: periods.map(() => 0), undated: 0 }));
	const byGroup = new Map(rows.map((row) => [row.id, row]));
	for (const entry of entries) {
		const row = byGroup.get(entry.group)!;
		if (entry.period === null) row.undated++;
		else row.counts[positions.get(entry.period)!]!++;
	}
	return {
		periods, rows,
		select: (selection) => ({ ...selection, ids: entries.filter((entry) =>
			(selection.group === undefined || entry.group === selection.group) &&
			(selection.period === undefined || entry.period === selection.period)).map((entry) => entry.id) }),
	};
}

/** Replace the host container with a keyboard-accessible table and report selected note IDs. */
export function renderTimeline(root: HTMLElement, data: TimelineResult, labels: TimelineLabels, onSelect: (detail: TimelineDetail) => void): void {
	const doc = root.ownerDocument;
	const table = doc.createElement('table');
	const caption = table.createCaption(); caption.textContent = labels.caption;
	const head = table.createTHead().insertRow();
	const heading = doc.createElement('th'); heading.scope = 'col'; heading.textContent = labels.group; head.append(heading);
	const button = (parent: HTMLElement, text: string, label: string, selection: TimelineSelection): void => {
		const element = doc.createElement('button'); element.type = 'button'; element.textContent = text;
		element.setAttribute('aria-label', label); element.addEventListener('click', () => { onSelect(data.select(selection)); }); parent.append(element);
	};
	for (const period of [...data.periods, null]) {
		const th = doc.createElement('th'); th.scope = 'col'; head.append(th);
		const text = period ?? labels.undated;
		button(th, text, labels.periodLabel(text), { period });
	}
	const body = table.createTBody();
	for (const row of data.rows) {
		const tr = body.insertRow();
		const th = doc.createElement('th'); th.scope = 'row'; tr.append(th);
		button(th, row.name, labels.groupLabel(row.name), { group: row.id });
		for (const [index, period] of [...data.periods, null].entries()) {
			const count = period === null ? row.undated : row.counts[index]!;
			const cell = tr.insertCell();
			if (count) button(cell, String(count), labels.cellLabel(row.name, period ?? labels.undated, count), { group: row.id, period });
		}
	}
	root.replaceChildren(table);
}
