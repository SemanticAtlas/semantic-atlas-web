import type { TimelineResult } from './timeline.js';
export declare const VISUALS_CSS = ".sa-chart-scroll{overflow-x:auto;max-width:100%}.sa-chart-scroll svg{display:block;max-width:none;color:var(--sa-text,currentColor);font:var(--sa-font,12px sans-serif)}.sa-chart-scroll text{fill:currentColor}.sa-chart-axis{fill:none;stroke:currentColor;stroke-width:1}.sa-chart-line{fill:none;stroke-width:2}.sa-chart-legend{display:flex;flex-wrap:wrap;gap:.5em 1em}.sa-chart-swatch{display:inline-block;width:.8em;height:.8em;border-radius:50%;margin-inline-end:.3em;background:var(--swatch)}.sa-gauge{display:flex;align-items:center;gap:.5em;max-width:22em}.sa-gauge meter{flex:1 1 8em;min-width:4em;height:.9em}.sa-gauge-value{font-variant-numeric:tabular-nums}";
export interface GaugeOptions {
    value: number;
    min: number;
    max: number;
    label: string;
    unavailable: string;
}
/** Replace the container with a labelled native meter and its numeric value, or unavailable. */
export declare function renderGauge(root: HTMLElement, options: GaugeOptions): void;
export interface TimelineChartLabels {
    title: string;
    help: string;
    accessible: string;
    point(group: string, period: string, count: number): string;
}
/** Render dated counts from the exact timeline snapshot. The table remains the accessible detail. */
export declare function renderTimelineChart(root: HTMLElement, data: TimelineResult, labels: TimelineChartLabels): void;
//# sourceMappingURL=visuals.d.ts.map