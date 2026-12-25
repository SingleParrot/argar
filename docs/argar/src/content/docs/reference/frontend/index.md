---
title: Frontend
description: React frontend for Argar, built with Vite and TypeScript.
---

The frontend lives in `frontend/app/` and is a Vite-powered React application written in TypeScript. It currently provides the complete UI layer for chat and document management; backend requests are left as commented placeholders for the Gin API.

## Tech Stack

| Package | Version | Purpose |
| :-- | :-- | :-- |
| `react` / `react-dom` | `^19.3.1` | UI library |
| `vite` | `^8.4.5` | Dev server and build tool |
| `typescript` | `~6.0.3` | Type checking |
| `@vitejs/plugin-react` | `^6.3.1` | React support for Vite |
| `eslint` | `^10.17.0` | Linting |

## Commands

Run all commands from `frontend/app/`:

| Command | Description |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the Vite dev server (default: `http://localhost:5173`) |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Frontend Reference

- [Frontend Changes & Features](/reference/frontend/changes/) – summary of the frontend overhaul, new components/features, and key code sections
- [Sidebar](/reference/frontend/sidebar/) – collapsible navigation, view switching, persistence, and mobile bar
- [Chat](/reference/frontend/chat/) – chat view, message component, composer behavior, and local state
- [Filespace](/reference/frontend/filespace/) – Markdown/PDF upload, validation, and file table
- [Theming & Responsive](/reference/frontend/theming/) – CSS design tokens, light/dark mode, and breakpoints
- [Backend Integration](/reference/frontend/backend-integration/) – `TODO` locations and expected Gin API contract

## Project Structure

```text
frontend/app/
├── index.html                          # HTML entry point, theme bootstrap script
├── vite.config.ts                      # Vite configuration (React plugin, devtools)
├── eslint.config.js                    # ESLint configuration
├── tsconfig.json                       # Project references
├── tsconfig.app.json                   # TypeScript config for src/
├── tsconfig.node.json                  # TypeScript config for Node/Vite files
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.tsx                        # React root, renders <App /> into #root
    ├── App.tsx                         # Active view, theme state, app layout
    ├── App.css                         # App shell styles
    ├── index.css                       # Design tokens, resets, light/dark themes
    ├── theme.ts                        # Theme helpers and persistence
    ├── assets/
    ├── components/
    │   ├── sidebar/
    │   │   ├── sidebar.tsx             # Collapsible navigation, user, theme switch
    │   │   └── sidebar.css
    │   ├── chat/
    │   │   ├── chat.message.tsx        # User/assistant message component
    │   │   └── chat.message.css
    │   ├── filespace/
    │   │   ├── filespace.tsx           # Dropzone, validation, file table
    │   │   └── filespace.css
    │   └── profile/                    # Reserved
    └── pages/
        └── chat/
            ├── chat.tsx                # Chat view and composer
            └── chat.css
```

## Current State

- `App.tsx` manages the active view (`chat` / `filespace`) and theme; both views stay mounted so local state is preserved when switching.
- The chat appends messages to local state only; assistant responses, loading states, and error handling await the backend connection.
- The filespace manages uploaded files locally and validates `.md` and `.pdf` extensions; upload/delete requests await the backend connection.
- There is no router, API client, or server-side state yet.
- The interface is responsive, supports a collapsible sidebar, and includes light/dark themes.
