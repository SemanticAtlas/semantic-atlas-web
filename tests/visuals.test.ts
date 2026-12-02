// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { buildTimeline, renderTimelineChart, renderGauge } from '../src/index';

describe('portable landscape visuals', () => {
	it('draws the filtered series from the timeline table and reports undated notes separately', () => {
		const root = document.createElement('div');
		const data = buildTimeline({ period: 'year', groups: [{ id: 1, name: 'Plants' }], notes: [
			{ id: 'a.md', title: 'A', group: 1, date: Date.UTC(2023, 0, 1) },
			{ id: 'b.md', title: 'B', group: 1, date: Date.UTC(2024, 0, 1) },
			{ id: 'c.md', title: 'C', group: 1, date: null },
		] });
		renderTimelineChart(root, data, { title: 'Timeline', help: 'Undated in table', accessible: 'Timeline chart', point: (name, period, count) => `${name} ${period} ${count}` });
		expect(root.querySelectorAll('svg path.sa-chart-line')).toHaveLength(1);
		expect([...root.querySelectorAll('svg circle title')].map((item) => item.textContent)).toEqual(['Plants 2023 1', 'Plants 2024 1']);
		expect(root.textContent).toContain('Undated in table');
	});

	it('shows numeric gauges on the actual range and does not invent missing values', () => {
		const root = document.createElement('div');
		renderGauge(root, { value: -0.5, min: -1, max: 1, label: 'Silhouette', unavailable: 'Unavailable' });
		expect(root.querySelector('meter')?.getAttribute('value')).toBe('-0.5');
		expect(root.textContent).toContain('-0.50');
		renderGauge(root, { value: Number.NaN, min: -1, max: 1, label: 'Silhouette', unavailable: 'Unavailable' });
		expect(root.querySelector('meter')).toBeNull();
		expect(root.textContent).toBe('Unavailable');
	});
});
