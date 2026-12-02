// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { buildTimeline, renderTimeline, type TimelineNote } from '../src/timeline';

const notes: TimelineNote[] = [
	{ id: 'a.md', title: 'Jardin été', group: 1, date: Date.UTC(2024, 0, 31, 23, 59) },
	{ id: 'b.md', title: 'Jardin hiver', group: 1, date: Date.UTC(2024, 1, 1) },
	{ id: 'c.md', title: 'Musique', group: 2, date: Date.UTC(2024, 0, 3) },
	{ id: 'd.md', title: 'Jardin ancien', group: 2, date: null },
];
const groups = [{ id: 1, name: 'Plantes' }, { id: 2, name: 'Musique' }];

describe('portable timeline', () => {
	it('uses UTC and returns exactly the notes behind group, period and intersection counts', () => {
		const timeline = buildTimeline({ notes, groups, period: 'month' });
		expect(timeline.periods).toEqual(['2024-01', '2024-02']);
		expect(timeline.rows.map((row) => [row.counts, row.undated])).toEqual([[[1, 1], 0], [[1, 0], 1]]);
		expect(timeline.select({ group: 1 }).ids).toEqual(['a.md', 'b.md']);
		expect(timeline.select({ period: '2024-01' }).ids).toEqual(['a.md', 'c.md']);
		expect(timeline.select({ group: 1, period: '2024-01' }).ids).toEqual(['a.md']);
		expect(timeline.select({ period: null }).ids).toEqual(['d.md']);
	});

	it('filters all title words without accents, with inclusive UTC dates and excludes undated notes when bounded', () => {
		const timeline = buildTimeline({ notes, groups, period: 'quarter', title: 'jardin ETE', from: '2024-01-31', to: '2024-01-31' });
		expect(timeline.periods).toEqual(['2024-Q1']);
		expect(timeline.select({}).ids).toEqual(['a.md']);
		expect(timeline.select({ period: null }).ids).toEqual([]);
	});

	it('rejects duplicate paths, unknown groups and invalid date bounds', () => {
		expect(() => buildTimeline({ notes: [notes[0]!, notes[0]!], groups, period: 'year' })).toThrow();
		expect(() => buildTimeline({ notes: [{ ...notes[0]!, group: 7 }], groups, period: 'year' })).toThrow();
		expect(() => buildTimeline({ notes, groups, period: 'year', from: '2024-02-31' })).toThrow();
	});

	it('renders accessible group, period and count buttons and returns their exact ids', () => {
		const root = document.createElement('div');
		const onSelect = vi.fn();
		const timeline = buildTimeline({ notes, groups, period: 'month' });
		renderTimeline(root, timeline, { caption: 'Évolution', group: 'Groupe', undated: 'Sans date', groupLabel: (name) => name, periodLabel: (period) => period, cellLabel: (group, period, count) => `${group} ${period} ${count}` }, onSelect);
		const buttons = [...root.querySelectorAll('button')];
		buttons.find((b) => b.getAttribute('aria-label') === 'Plantes 2024-01 1')!.click();
		expect(onSelect).toHaveBeenLastCalledWith({ group: 1, period: '2024-01', ids: ['a.md'] });
		buttons.find((b) => b.textContent === 'Musique')!.click();
		expect(onSelect).toHaveBeenLastCalledWith({ group: 2, ids: ['c.md', 'd.md'] });
		buttons.find((b) => b.textContent === '2024-01')!.click();
		expect(onSelect).toHaveBeenLastCalledWith({ period: '2024-01', ids: ['a.md', 'c.md'] });
	});
});
