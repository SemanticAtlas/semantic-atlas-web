# Web components API

`define({ prefix = 'sa', registry = customElements, Base = HTMLElement })` registers `<prefix>-relations`, `<prefix>-map`, `<prefix>-explorer` and `<prefix>-space`. Importing the package has no registration or network side effects.

Set data and labels as properties. Components dispatch `sa-open`, `sa-select` and `sa-viewchange` custom events that bubble across the shadow root. The host owns the data and any changes to it.

- `sa-relations`: explicit link graph and accessible table.
- `sa-map`: cluster map, legend and accessible table.
- `sa-explorer`: 2D semantic map, filters, links and live positions.
- `sa-space`: 3D map and accessible list when WebGL 2 is unavailable.

Each component supports view-state restoration and centring on a note. `supportsSpace()` checks WebGL 2; `deviceHint()` offers optional mobile and memory hints. The package exports the view types, styles and colour helpers from the core. See the [PWO API](https://github.com/SemanticAtlas/semantic-atlas-pwo/blob/main/docs/API.md) for detailed element properties and events.

### 3D display and orientation (since 0.6.0)

`SpaceElement.setDisplay({ projection, lighting, appearance, exposure, shadows? })` accepts projection `perspective` or `orthographic`, lighting `interior`, `exterior` or `zenith`, appearance `auto`, `dark` or `light`, exposure from 0.25 to 2, and optional boolean shadows. `setEnvironment({ grid, stars })` controls the ground grid and stars. `getDisplay()` and `getEnvironment()` return copies. Setters work before mounting and survive removal and remounting; invalid settings throw `RangeError`. The defaults are core's display defaults and no grid or stars. The host owns the controls and persistence. A WebGL 2 fallback still shows the accessible note list; these settings do not give the fallback 3D rendering.

For an external orientation widget, `spaceOrientation(state)` reads yaw/pitch from a space `ViewState`, and `withSpaceOrientation(state, { yaw, pitch })` returns a new state preserving target, distance and selection. Read `element.getViewState()`, call `element.setViewState(newState, { animate })`, and refresh the widget after changes and on `sa-viewchange`. `setViewState` itself does not emit that event. A state of another kind is rejected. The separate [Orbit Gizmo](https://github.com/SemanticAtlas/orbit-gizmo) provides cube, axes and sphere widgets; it is not bundled here, and the host manages its CSS, lifecycle and accessibility labels.

## Timeline (since 0.2.0)

`buildTimeline({ notes, groups, period, title?, from?, to? })` builds one filtered snapshot from `{ id, title, group, date }` notes and `{ id, name }` groups. IDs are host-owned paths, group IDs are numbers, dates are UTC epoch milliseconds or `null`, and `period` is `year`, `quarter` or `month`. The optional title filter matches all words without accents or case. Inclusive `YYYY-MM-DD` date bounds exclude undated notes. Duplicate IDs, unknown groups and invalid ranges throw.

The result has `periods`, `rows` and `select({ group?, period? })`. A missing group/period means all; `period: null` means undated. `select` returns the exact IDs behind the displayed count. `renderTimeline(root, result, labels, onSelect)` replaces the container with an accessible table; its buttons report group, period or intersection selections via the callback. The renderer performs no I/O, changes no notes and leaves navigation and styling to the host. Rebuild and re-render after data or filter changes.

See [PWO parity](PWO-PARITY.md) for versioned availability, missing host responsibilities and integration acceptance tests.

## Reviewable research primitives (since 0.2.0)

`answerPrompt(question, sources)` builds the source-numbered prompt; `parseAnswer(text, count)` rejects malformed answers and unknown citation numbers. `editPrompt(question, answer, targets)` builds a proposal request from explicitly chosen `{ path, content }` targets. `parseEdits(text, targets)` rejects invented or duplicate paths and oversized output, and keeps each original as `before`. `editDiff(before, after)` returns context, added and removed lines. `applyIfUnchanged(current, edit)` returns proposed content only when the current content still equals `before`, otherwise throws.

These are pure functions extracted from the Obsidian workflow; they neither contact a model nor read or write files. The host chooses sources, previews the exact request, obtains consent, sends it, displays the citations and diff, obtains approval and makes an atomic conflict-checked write. `applyIfUnchanged` by itself cannot prevent a concurrent write after the check: the host's storage layer must do that atomically. The Obsidian copy and this portable copy must be reconciled in a future shared dependency update.

## Discovery and statistics (since 0.3.0)

`randomItem(items, random?)`, `dailyNotes(notes, day, limit?)`, `walkNext(hits, visited, adventurous, random?)` and `semanticBridge(result, start, end)` are pure discovery algorithms. A day is a host-supplied string; daily notes come from the oldest half by modification time. The bridge follows the undirected k-nearest-neighbour graph, with the same note ordering as the analysis result, and returns a minimum-hop path or `null`. None of these functions opens a note.

`IndexHistory(stored, save, now?)` accepts previously stored values and a synchronous host save callback. Call `record(model, indexed, failed, activeMs, indexedTotal, startedAt?)` for completed batches, and `finish('completed' | 'interrupted' | 'error')` when the run stops. `list()` returns copies of up to 30 runs; a running entry restored from a previous process is treated as interrupted. The host owns per-folder, per-device persistence and must record only batches durably written to its index. Time is active batch work, not elapsed wall time; unchanged notes do not count as indexed. No note path or content is stored by this class.

PWO 0.6.0's `update` progress and `embedded` result count attempted changed inputs, not verified successful records if an embedder omits results; they cannot be used as precise success/failure counts. An adapter needs accurate batch outcomes before recording those metrics as successes or failures.

`VaultStatistics` accepts `StatisticsNote` values through `add()` and returns a `VaultStatisticsResult` through `result()`. It cleans Markdown using core, counts approximate words and groups supplied metadata; dates are grouped by the local calendar year. `cached: false` omits metadata-derived counts for that note. The host reads notes, parses metadata, calculates incoming links, handles partial failures and controls refreshing and display. `countWords` is exported separately. The Obsidian copies remain to be reconciled with this shared dependency.

## Landscape and explorer helpers (since 0.4.0)

`landscapeGroups(result, mode, vectors, axes, missing)` groups by `cluster`, `nearest` axis or relevance centile band and returns group names and a per-note group map. `landscapeGrowth`, `titleMatches` and `inDateRange` expose the same grouping and UTC filtering used by Obsidian. Supply the returned groups and note IDs to `buildTimeline`, with note titles and dates from the host.

`categoryValues`, `numericValues`, `sizeValues` and `sharedWords` compute colour/size variables from analysis and host-provided `NoteFacts`. `subsetFor` chooses a cluster, folder, tag, shown notes or walk path for a submap; it reports empty selection or the 20-to-2,000-note bounds instead of analysing. `nextDriftStep` chooses a nonvisited neighbour for the standard or adventurous semantic walk. The host handles UI, timing, filtering, analysis and navigation.

`propertyLinkPath` extracts the target text of a wiki or Markdown link, leaving resolution of aliases, fragments and relative paths to the host. `appendPropertyLink` returns a new list preserving compatible values; the host supplies a resolver to detect duplicates. It throws for duplicate or incompatible values and performs no write: the host must validate the key, preview, confirm and atomically update the note.

## Landscape visualizations (since 0.5.0)

`renderTimelineChart(root, timeline, labels)` replaces the container with a line chart for the same filtered `buildTimeline` result used by the table. The legend uses group colours; undated notes remain in the table. `labels` provides title, help, accessible description and point tooltips. The table remains necessary for keyboard access and exact values. `renderGauge(root, { value, min, max, label, unavailable })` replaces the container with an accessible native meter and numeric value, or the unavailable label for a nonfinite or out-of-range value. Use the actual metric scale: cluster centroid similarity and silhouette −1 to 1, isolation 0 to 2, percentiles 0 to 100. These are measurements, not membership probabilities. `VISUALS_CSS` supplies optional styles that the host can adopt in its own document or shadow root. No data leaves the browser.
