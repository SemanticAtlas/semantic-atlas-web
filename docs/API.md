# Web components API

`define({ prefix = 'sa', registry = customElements, Base = HTMLElement })` registers `<prefix>-relations`, `<prefix>-map`, `<prefix>-explorer` and `<prefix>-space`. Importing the package has no registration or network side effects.

Set data and labels as properties. Components dispatch `sa-open`, `sa-select` and `sa-viewchange` custom events that bubble across the shadow root. The host owns the data and any changes to it.

- `sa-relations`: explicit link graph and accessible table.
- `sa-map`: cluster map, legend and accessible table.
- `sa-explorer`: 2D semantic map, filters, links and live positions.
- `sa-space`: 3D map and accessible list when WebGL 2 is unavailable.

Each component supports view-state restoration and centring on a note. `supportsSpace()` checks WebGL 2; `deviceHint()` offers optional mobile and memory hints. The package exports the view types, styles and colour helpers from the core. See the [PWO API](https://github.com/SemanticAtlas/semantic-atlas-pwo/blob/main/docs/API.md) for detailed element properties and events.

## Timeline (since 0.2.0)

`buildTimeline({ notes, groups, period, title?, from?, to? })` builds one filtered snapshot from `{ id, title, group, date }` notes and `{ id, name }` groups. IDs are host-owned paths, group IDs are numbers, dates are UTC epoch milliseconds or `null`, and `period` is `year`, `quarter` or `month`. The optional title filter matches all words without accents or case. Inclusive `YYYY-MM-DD` date bounds exclude undated notes. Duplicate IDs, unknown groups and invalid ranges throw.

The result has `periods`, `rows` and `select({ group?, period? })`. A missing group/period means all; `period: null` means undated. `select` returns the exact IDs behind the displayed count. `renderTimeline(root, result, labels, onSelect)` replaces the container with an accessible table; its buttons report group, period or intersection selections via the callback. The renderer performs no I/O, changes no notes and leaves navigation and styling to the host. Rebuild and re-render after data or filter changes.

See [PWO parity](PWO-PARITY.md) for versioned availability, missing host responsibilities and integration acceptance tests.

## Reviewable research primitives (since 0.2.0)

`answerPrompt(question, sources)` builds the source-numbered prompt; `parseAnswer(text, count)` rejects malformed answers and unknown citation numbers. `editPrompt(question, answer, targets)` builds a proposal request from explicitly chosen `{ path, content }` targets. `parseEdits(text, targets)` rejects invented or duplicate paths and oversized output, and keeps each original as `before`. `editDiff(before, after)` returns context, added and removed lines. `applyIfUnchanged(current, edit)` returns proposed content only when the current content still equals `before`, otherwise throws.

These are pure functions extracted from the Obsidian workflow; they neither contact a model nor read or write files. The host chooses sources, previews the exact request, obtains consent, sends it, displays the citations and diff, obtains approval and makes an atomic conflict-checked write. `applyIfUnchanged` by itself cannot prevent a concurrent write after the check: the host's storage layer must do that atomically. The Obsidian copy and this portable copy must be reconciled in a future shared dependency update.
