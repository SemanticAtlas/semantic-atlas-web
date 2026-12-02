/** Framework-independent web components; import has no registration side effect. */
export { define } from './define.js';
export { supportsSpace, deviceHint, type DeviceHint } from './device.js';
export type { MapElement } from './elements/map.js';
export type { ExplorerElement } from './elements/explorer.js';
export type { SpaceElement } from './elements/space.js';
export { buildTimeline, renderTimeline, type TimelineNote, type TimelineGroup, type TimelinePeriod, type TimelineInput, type TimelineSelection, type TimelineDetail, type TimelineRow, type TimelineResult, type TimelineLabels } from './timeline.js';
export { answerPrompt, parseAnswer, editPrompt, parseEdits, editDiff, applyIfUnchanged, type AnswerSource, type EditTarget, type ProposedEdit, type DiffLine } from './research.js';
export { randomItem, dailyNotes, walkNext, semanticBridge } from './discovery.js';
export { IndexHistory, type IndexRun, type IndexRunStatus } from './index-history.js';
export { VaultStatistics, countWords, type StatisticsNote, type Distribution, type VaultStatisticsResult } from './statistics.js';
export { landscapeGroups, landscapeGrowth, titleMatches, inDateRange, type LandscapeGroups, type LandscapeColour } from './landscape-groups.js';
export { categoryValues, numericValues, sizeValues, sharedWords, isCategory, CATEGORY_BY, NUMBER_BY, SIZE_BY, type NoteFacts, type VariableContext, type CategoryBy, type NumberBy, type ColourBy, type SizeBy } from './variables.js';
export { subsetFor, SUBMAP_KINDS, SUBMAP_MIN, SUBMAP_MAX, type SubmapKind, type SubmapSource, type Subset } from './submap.js';
export { nextDriftStep, type DriftEntry } from './drift.js';
export { appendPropertyLink, propertyLinkPath } from './property-link.js';
export { renderGauge, renderTimelineChart, VISUALS_CSS, type GaugeOptions, type TimelineChartLabels } from './visuals.js';
export { spaceOrientation, withSpaceOrientation, type SpaceOrientation } from './orientation.js';
export { MAP_CSS, EXPLORER_CSS, SPACE_CSS, RELATIONS_CSS, categoricalColours, numericColours, sizes, colourOf, ViewStateError, type MapData, type MapLabels, type ExplorerData, type ExplorerLabels, type ExplorerEdgeKind, type SpaceData, type SpaceLabels, type SpaceDisplay, type SpaceEnvironment, type RelationsData, type RelationsLabels, type ViewState, type ViewKind, type Camera2DState, type Camera3DState, type RestoreOptions, type CenterOptions, } from '@semanticatlas/core';
//# sourceMappingURL=index.d.ts.map