# Web components API

`define({ prefix = 'sa', registry = customElements, Base = HTMLElement })` registers `<prefix>-relations`, `<prefix>-map`, `<prefix>-explorer` and `<prefix>-space`. Importing the package has no registration or network side effects.

Set data and labels as properties. Components dispatch `sa-open`, `sa-select` and `sa-viewchange` custom events that bubble across the shadow root. The host owns the data and any changes to it.

- `sa-relations`: explicit link graph and accessible table.
- `sa-map`: cluster map, legend and accessible table.
- `sa-explorer`: 2D semantic map, filters, links and live positions.
- `sa-space`: 3D map and accessible list when WebGL 2 is unavailable.

Each component supports view-state restoration and centring on a note. `supportsSpace()` checks WebGL 2; `deviceHint()` offers optional mobile and memory hints. The package exports the view types, styles and colour helpers from the core. See the [PWO API](https://github.com/SemanticAtlas/semantic-atlas-pwo/blob/main/docs/API.md) for detailed element properties and events.
