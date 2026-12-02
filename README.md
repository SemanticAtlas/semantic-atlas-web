# Semantic Atlas web

Framework-independent, reusable custom elements for Semantic Atlas: `<sa-relations>`, `<sa-map>`, `<sa-explorer>` and `<sa-space>`. Extracted from [semantic-atlas-pwo](https://github.com/SemanticAtlas/semantic-atlas-pwo), which retains the semantic facade and re-exports these elements for compatibility.

```ts
import { define } from '@semanticatlas/web';
define(); // register the elements explicitly
```

The host provides data and handles events; importing the package does not register elements or make network requests. The 3D view has an accessible fallback when WebGL 2 is unavailable. See [the API](docs/API.md).

Run `npm ci`, then `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run docs:llms`.

MIT. Assisted-by: AI

Install the built package with `"@semanticatlas/web": "github:SemanticAtlas/semantic-atlas-web#web-dist-v0.3.0"`.
