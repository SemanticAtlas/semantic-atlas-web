/** Framework-independent web components; import has no registration side effect. */
export { define } from './define.js';
export { supportsSpace, deviceHint } from './device.js';
export { buildTimeline, renderTimeline } from './timeline.js';
export { answerPrompt, parseAnswer, editPrompt, parseEdits, editDiff, applyIfUnchanged } from './research.js';
export { randomItem, dailyNotes, walkNext, semanticBridge } from './discovery.js';
export { IndexHistory } from './index-history.js';
export { VaultStatistics, countWords } from './statistics.js';
export { landscapeGroups, landscapeGrowth, titleMatches, inDateRange } from './landscape-groups.js';
export { categoryValues, numericValues, sizeValues, sharedWords, isCategory, CATEGORY_BY, NUMBER_BY, SIZE_BY } from './variables.js';
export { subsetFor, SUBMAP_KINDS, SUBMAP_MIN, SUBMAP_MAX } from './submap.js';
export { nextDriftStep } from './drift.js';
export { appendPropertyLink, propertyLinkPath } from './property-link.js';
export { renderGauge, renderTimelineChart, VISUALS_CSS } from './visuals.js';
export { spaceOrientation, withSpaceOrientation } from './orientation.js';
export { MAP_CSS, EXPLORER_CSS, SPACE_CSS, RELATIONS_CSS, categoricalColours, numericColours, sizes, colourOf, ViewStateError, } from '@semanticatlas/core';
//# sourceMappingURL=index.js.map