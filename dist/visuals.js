import { colourOf } from '@semanticatlas/core';
export const VISUALS_CSS = `.sa-chart-scroll{overflow-x:auto;max-width:100%}.sa-chart-scroll svg{display:block;max-width:none;color:var(--sa-text,currentColor);font:var(--sa-font,12px sans-serif)}.sa-chart-scroll text{fill:currentColor}.sa-chart-axis{fill:none;stroke:currentColor;stroke-width:1}.sa-chart-line{fill:none;stroke-width:2}.sa-chart-legend{display:flex;flex-wrap:wrap;gap:.5em 1em}.sa-chart-swatch{display:inline-block;width:.8em;height:.8em;border-radius:50%;margin-inline-end:.3em;background:var(--swatch)}.sa-gauge{display:flex;align-items:center;gap:.5em;max-width:22em}.sa-gauge meter{flex:1 1 8em;min-width:4em;height:.9em}.sa-gauge-value{font-variant-numeric:tabular-nums}`;
/** Replace the container with a labelled native meter and its numeric value, or unavailable. */
export function renderGauge(root, options) {
    root.replaceChildren();
    root.classList.add('sa-gauge');
    const { value, min, max } = options;
    if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max) || min >= max || value < min || value > max) {
        root.textContent = options.unavailable;
        return;
    }
    const meter = root.ownerDocument.createElement('meter');
    meter.setAttribute('min', String(min));
    meter.setAttribute('max', String(max));
    meter.setAttribute('value', String(value));
    meter.setAttribute('aria-label', options.label);
    const number = root.ownerDocument.createElement('span');
    number.className = 'sa-gauge-value';
    number.textContent = value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    root.append(meter, number);
}
/** Render dated counts from the exact timeline snapshot. The table remains the accessible detail. */
export function renderTimelineChart(root, data, labels) {
    root.replaceChildren();
    if (!data.periods.length)
        return;
    const doc = root.ownerDocument;
    const title = doc.createElement('h3');
    title.textContent = labels.title;
    const help = doc.createElement('p');
    help.textContent = labels.help;
    const wrap = doc.createElement('div');
    wrap.className = 'sa-chart-scroll';
    const legend = doc.createElement('div');
    legend.className = 'sa-chart-legend';
    root.append(title, help, wrap, legend);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    const width = Math.min(12000, Math.max(480, data.periods.length * 70));
    const height = 220, left = 44, right = 48, top = 14, bottom = 38;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', labels.accessible);
    wrap.append(svg);
    let max = 0;
    for (const row of data.rows)
        for (const count of row.counts)
            max = Math.max(max, count);
    const x = (index) => data.periods.length === 1 ? (left + width - right) / 2 : left + index * (width - left - right) / (data.periods.length - 1);
    const y = (count) => height - bottom - count * (height - top - bottom) / Math.max(max, 1);
    const text = (value, px, py, anchor) => {
        const label = doc.createElementNS(ns, 'text');
        label.textContent = value;
        label.setAttribute('x', String(px));
        label.setAttribute('y', String(py));
        label.setAttribute('text-anchor', anchor);
        svg.append(label);
    };
    const axis = doc.createElementNS(ns, 'path');
    axis.setAttribute('d', `M ${left} ${top} V ${height - bottom} H ${width - right}`);
    axis.setAttribute('class', 'sa-chart-axis');
    svg.append(axis);
    text(String(max), left - 6, top + 5, 'end');
    text('0', left - 6, height - bottom + 5, 'end');
    const step = Math.max(1, Math.ceil(data.periods.length / Math.max(1, Math.floor(width / 70))));
    data.periods.forEach((period, i) => { if (i % step === 0 || i === data.periods.length - 1)
        text(period, x(i), height - 12, 'middle'); });
    for (const row of data.rows) {
        const item = doc.createElement('span');
        const swatch = doc.createElement('span');
        swatch.className = 'sa-chart-swatch';
        swatch.setAttribute('aria-hidden', 'true');
        swatch.style.setProperty('--swatch', colourOf(row.id));
        item.append(swatch, row.name);
        legend.append(item);
        const path = doc.createElementNS(ns, 'path');
        path.setAttribute('d', row.counts.map((count, i) => `${i ? 'L' : 'M'} ${x(i).toFixed(2)} ${y(count).toFixed(2)}`).join(' '));
        path.setAttribute('class', 'sa-chart-line');
        path.setAttribute('stroke', colourOf(row.id));
        svg.append(path);
        if (data.periods.length <= 120)
            row.counts.forEach((count, i) => {
                const circle = doc.createElementNS(ns, 'circle');
                circle.setAttribute('cx', String(x(i)));
                circle.setAttribute('cy', String(y(count)));
                circle.setAttribute('r', '3');
                circle.setAttribute('fill', colourOf(row.id));
                const tooltip = doc.createElementNS(ns, 'title');
                tooltip.textContent = labels.point(row.name, data.periods[i], count);
                circle.append(tooltip);
                svg.append(circle);
            });
    }
}
//# sourceMappingURL=visuals.js.map