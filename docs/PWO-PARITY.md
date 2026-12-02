# PWO feature parity inventory

This compares Obsidian plugin commit `e0c640e` with the reusable packages. It is not a claim that the PWO application already implements every row. “Host” means the application supplies UI, data, lifecycle, permission or operations; the components receive no privileged native access.

## Versions and boundaries

- Obsidian plugin: package 0.1.0, commit `e0c640e`, core `core-dist-v0.21.0`, engine `engine-dist-v0.8.0`.
- PWO adapter: release `pwo-dist-v0.6.0`, core 0.20.0, engine 0.8.0 and web 0.1.0. Compared with 0.5.0, 0.6.0 extracts and re-exports the existing four web elements. A host-provided embedder and `centring: 'none'` at PWO commit `e8f406b` are unreleased and not part of 0.6.0.
- Web: `web-dist-v0.1.0` exports the four elements. `web-dist-v0.2.0` adds timeline and reviewable-research primitives; 0.3.0 adds discovery and statistics; 0.4.0 adds landscape, submap, drift and suggested-property helpers; 0.5.0 adds timeline charts and gauges; 0.6.0 exposes 3D display/environment and orientation helpers. Version 0.6.1 uses core 0.21.1 for the small-vault projection fix.
- Pin compatible distribution tags and verify the resolved dependency tree: installing a newer adapter does not necessarily update transitive git dependencies in an existing lockfile. Do not assume core 0.21 features exist in web 0.1.0 or PWO 0.6.0.

## Feature inventory

| Obsidian feature | Reusable today | Work / host dependency |
|---|---|---|
| Explicit global/local link graph, filters, groups, state | `sa-relations` and `centerOn` in web 0.1.0 | Host supplies parsed notes/links, unresolved targets, local focus/depth, settings and navigation; Obsidian graph controls are not all embedded. |
| Semantic 2D explorer, 3D space, labels, filters, selection | `sa-explorer`, `sa-space` in web 0.1.0; projection and physics facade in PWO 0.6.0; display, shadows and environment in web 0.6.0 | Host composes controls, data, layers, settings, lifecycle, navigation, submaps and fallbacks. The separate Orbit Gizmo provides an orientation widget; the host must integrate it. |
| Preserve selected note across views; double-click an open note in a local graph to reach global | Element state and `centerOn`; `sa-open`, `sa-select`, `sa-viewchange` | Host tracks editor/open notes and chooses destination, focus and filtered/missing-note feedback. The Obsidian coordinator is not portable. |
| Semantic index, hybrid search, related notes, embeddings | PWO facade 0.6.0, local IndexedDB and workers | Host supplies note inputs, folder lifecycle, model files and consent; progress/retry and settings UI are host work. Host-owned embedder is unreleased at `e8f406b`. |
| Clusters, quality, projections, axes, map | PWO facade analysis, scoreAxes, scoreText, structure and `sa-map`; grouping helpers in web 0.4.0 | Host composes landscape tabs, interest settings and quality details. PWO 0.6.0 does not provide the complete Obsidian landscape view. |
| Timeline: title/date filters, graph and group, period, intersection details | `buildTimeline` and `renderTimeline` in web 0.2.0, `renderTimelineChart` in 0.5.0 | Host supplies dates, names/groups, optional title/date controls and opens selected notes; date source metadata belongs to the host. UTC; each callback reports exactly the IDs counted. |
| Landscape quality, centrality and relevance gauges | `renderGauge` in web 0.5.0 | Host supplies real values, scales, accessible labels and optional `VISUALS_CSS`; a centroid cosine is not a probability. |
| Dashed suggested links and writing a user-chosen property | Explorer draws supplied suggested edges; analysis supplies suggestions; web 0.4.0 provides property-value helpers | Host presents reasons, asks for property and approval, parses/updates the note, handles conflicts and persists it. The Obsidian metadata editor cannot be reused directly. |
| Semantic walk, submaps, discovery, duplicates and bridge | PWO exports core `driftStep`; web 0.3.0 exports random/daily selection, walk selection and shortest bridge; web 0.4.0 adds submap and drift helpers | Compose controls, scheduling, snapshots, ranking, filtering and navigation; Obsidian discovery and submap orchestration are not complete web views. |
| Question the vault, optional Internet research, LLM providers and reviewed edits | Hybrid search in PWO; portable source prompt, answer validation, edit proposals, diff and conflict comparison in web 0.2.0 | Host supplies question interface, sources, provider, credentials, web search, consent, previews and atomic persistence. No claim of exhaustive vault synthesis; reconcile the extracted primitives with the Obsidian copy. |
| Vault and indexing statistics | Web 0.3.0 exports `VaultStatistics` and `IndexHistory` | Host provides note metadata, indexing batch events, device-local persistence and UI. Previous indexing history cannot be reconstructed. |
| Translations, settings, keyboard, accessibility and mobile | Element label properties, accessible tables/fallback and view-state methods | Host supplies translations, keyboard/preferences, settings, responsive layout and end-to-end testing. |
| Plugin import, isolation and permissions | Not provided by these libraries | Owned by PWO; external plugins must not receive implicit native-folder access. |

## Host contract and acceptance

PWO owns canonical relative Markdown paths, note reads and metadata parsing. Supply immutable snapshots with unique IDs, stable group IDs, UTC timestamps and parsed links. Handle `sa-open`, `sa-select`, `sa-viewchange` and timeline callbacks; an ID may have become missing or hidden, so resolve it again before navigation. Dispose views and workers when the plugin is disabled. Renderer code never opens or changes notes on its own.

Mutations are proposals: the host must show link/property or edit changes for human approval, re-read the target, detect conflicts and only then write. Network, provider credentials and model installation remain host-managed and require explicit consent. Search/model outputs and note content are data, not trusted instructions.

Minimum integration tests: independent folders and stable relative IDs; missing/filtered selections; local-to-global focus; group/date/intersection IDs equal displayed counts; UTC boundaries and undated notes; cancelled/restarted indexing; no content leaves the device before consent; proposed writes rejected after concurrent edits; activation/deactivation and repeated mounting leave no workers or listeners. Test large vaults and mobile separately: these APIs alone do not guarantee 20,000-note end-to-end performance.
