/** Framework-independent web components; import has no registration side effect. */
export { define } from './define.js';
export { supportsSpace, deviceHint } from './device.js';
export { buildTimeline, renderTimeline } from './timeline.js';
export { answerPrompt, parseAnswer, editPrompt, parseEdits, editDiff, applyIfUnchanged } from './research.js';
export { randomItem, dailyNotes, walkNext, semanticBridge } from './discovery.js';
export { IndexHistory } from './index-history.js';
export { VaultStatistics, countWords } from './statistics.js';
export { MAP_CSS, EXPLORER_CSS, SPACE_CSS, RELATIONS_CSS, categoricalColours, numericColours, sizes, colourOf, ViewStateError, } from '@semanticatlas/core';
//# sourceMappingURL=index.js.map