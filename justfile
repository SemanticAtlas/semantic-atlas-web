default:
    @just --list

check:
    npm run lint && npm run typecheck && npm test && npm run build && npm run docs:llms
