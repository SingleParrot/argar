# Argar Frontend

React 19 + Vite + TypeScript frontend for **Argar**, a local-first RAG system. The UI currently runs client-side; backend requests are left as commented `TODO` blocks for the Gin API.

## Quick Start

Run from `frontend/app/`:

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run lint
```

## Documentation

Full frontend documentation lives in the docs site under `docs/argar/src/content/docs/reference/frontend/`:

- [Frontend overview](/reference/frontend/) – tech stack, commands, project structure
- [Sidebar](/reference/frontend/sidebar/) – collapsible navigation, persistence, responsive behavior
- [Chat](/reference/frontend/chat/) – chat view, `ChatMessage` component, backend hook points
- [Filespace](/reference/frontend/filespace/) – `.md`/`.pdf` validation, upload flow, file table
- [Theming & Responsive](/reference/frontend/theming/) – design tokens, light/dark mode, breakpoints
- [Backend Integration](/reference/frontend/backend-integration/) – Gin API endpoints and expected payloads

Start the docs site from `docs/argar/` with `npm run dev` (`http://localhost:4321`).
