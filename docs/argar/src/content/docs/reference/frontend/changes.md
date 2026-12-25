---
title: Frontend Changes & Features
description: Summary of the frontend overhaul, new components and features, and the most important code sections.
---

This page records what changed in the frontend overhaul (`frontend/app`), which components and features were added, and which code sections are most important to understand before extending the UI or wiring the backend.

## Overview

The frontend was upgraded from a single placeholder chat heading to a complete, responsive application shell with:

- A collapsible, persistent sidebar for switching between **Chat** and **Filespace**
- A full **Chat** view with suggestions, auto-resizing composer, message bubbles, typing state, and source support
- A **Filespace** view with drag-and-drop upload, `.md`/`.pdf` validation, file table, and removal
- A **light/dark theme system** based on CSS variables and `localStorage`, without a theme flash on load
- Responsive layouts for desktop, tablet, and mobile (`<= 760px`, `<= 640px`, `<= 400px`)
- Accessibility improvements (landmarks, labels, live regions, switch semantics, reduced motion)

All state is still local to the browser. Backend calls remain commented `TODO` blocks for the Gin API.

## Directory and File Changes

| Path | Status | What changed |
| :-- | :-- | :-- |
| `frontend/app/` | Renamed | Moved from `frontend/my-app/` to `frontend/app/` |
| `src/App.tsx` | Reworked | Owns active view and theme; renders `Sidebar`, `Chat`, and `FileSpace`; keeps both views mounted |
| `src/App.css` | Reworked | App shell, view containers, flex layout, mobile column layout |
| `src/index.css` | Reworked | Design tokens for light/dark themes, resets, scrollbar and focus styles |
| `src/theme.ts` | Added | Theme type, initial theme detection, DOM application, `localStorage` persistence |
| `index.html` | Updated | New title (`Argar – RAG Assistant`) and inline theme bootstrap script to prevent theme flash |
| `src/components/sidebar/sidebar.tsx` | Added | Navigation, collapse/expand control, user block, theme switch |
| `src/components/sidebar/sidebar.css` | Added | Desktop sidebar, collapsed icon rail, mobile top bar, reduced-motion rules |
| `src/pages/chat/chat.tsx` | Reworked | Chat view, empty state, suggestions, composer, auto-scroll, send/clear handlers |
| `src/pages/chat/chat.css` | Added | Chat layout, empty state, composer, responsive adjustments |
| `src/components/chat/chat.message.tsx` | Expanded | User/assistant message bubble with timestamp, sources, and loading indicator |
| `src/components/chat/chat.message.css` | Expanded | Bubble styling, source chips, typing animation, responsive width |
| `src/components/filespace/filespace.tsx` | Expanded | Drag/drop upload, validation, file list, remove action, empty state |
| `src/components/filespace/filespace.css` | Expanded | Dropzone, error alert, file table, badges, responsive rules |
| `src/components/bar/navbar.tsx` / `navbar.css` | Removed | Replaced by the new `sidebar` component |
| `src/components/profile/profile.tsx` / `.css` | Unchanged | Still empty placeholders for a future profile area |
| `frontend/app/README.md` | Updated | Replaced Vite template text with Argar frontend quick start and doc links |

> **Dependency note:** `bootstrap` and `react-bootstrap` are listed in `package.json`, but the current source does not import them. All styling is currently custom CSS with design tokens.

## Features Added

### 1. Application Shell and View Switching

`App.tsx` owns the two top-level UI states:

- `view: AppView` (`'chat' | 'filespace'`)
- `theme: Theme` (`'light' | 'dark'`)

Both views are rendered permanently and toggled with the `hidden` attribute instead of unmounting:

```tsx
<main className="app-main">
  <div className="view" hidden={view !== 'chat'}>
    <Chat />
  </div>
  <div className="view" hidden={view !== 'filespace'}>
    <FileSpace />
  </div>
</main>
```

Because the components stay mounted, chat history, draft input, and uploaded files are preserved when navigating between views. There is no router; navigation is state-only.

### 2. Collapsible, Responsive Sidebar

`Sidebar` accepts `activeView`, `onNavigate`, `theme`, and `onToggleTheme`. Key behavior:

- **Navigation:** Chat and Filespace buttons with icons, active highlighting (`is-active`), and `aria-current="page"`.
- **Collapse persistence:** State is initialized from `localStorage` key `argar-sidebar-collapsed`; toggling writes the new value back. Storage failures are ignored.
- **Desktop rail (`>= 761px`):** Collapsed width shrinks from `240px` to `64px`; labels, section title, user info, and theme track are hidden while icons and `title` tooltips remain.
- **Mobile bar (`<= 760px`):** Sidebar becomes a `54px` horizontal top bar; collapse control and user block are hidden, theme toggle reduces to its icon.
- **Theme switch:** A `role="switch"` button with `aria-checked` reflecting dark mode and a visible sun/moon indicator.
- **Small screens (`<= 400px`):** Brand name is hidden and spacing tightens.

### 3. Light/Dark Theme System

Three pieces work together to avoid a flash of the wrong theme:

1. **Inline bootstrap script in `index.html`** reads `argar-theme` from `localStorage` before React loads and sets `document.documentElement.dataset.theme`.
2. **`src/theme.ts`** provides `getInitialTheme()`, `applyTheme()`, and `saveTheme()` with safe `try/catch` handling when storage is unavailable.
3. **`src/index.css`** defines all colors as custom properties under `:root` and overrides them under `:root[data-theme='dark']`.

If no saved value exists, the app falls back to `prefers-color-scheme`.

### 4. Chat View

`src/pages/chat/chat.tsx` implements:

- **Local message model:** `ChatEntry` with `id`, `role`, `content`, and `timestamp` (`de-DE`, `HH:mm`).
- **Empty state:** Prompt plus three suggestion buttons (`Summarize my documents`, `What are the key takeaways?`, `What is in my notes?`). Clicking one fills the composer and focuses it.
- **Composer:** Auto-resizes up to `160px`; `Enter` sends, `Shift + Enter` adds a newline, and IME composition is respected before sending.
- **Send flow:** Trims input, ignores empty content, appends a user message with `crypto.randomUUID()`, clears the input, and resets textarea height.
- **Auto-scroll:** A bottom sentinel scrolls into view smoothly whenever `messages` changes.
- **Clear chat:** A reset button appears only when messages exist and clears messages/input.
- **Accessibility:** Message log uses `role="log"`, `aria-live="polite"`, and a label; form and send button are labelled.

**Current limitation:** sending only appends the user message locally. The assistant request is a commented `TODO` in `handleSend`; no assistant reply or loading state is wired yet.

### 5. ChatMessage Component

`src/components/chat/chat.message.tsx` is prepared for backend loading and citations:

```ts
export type ChatRole = 'user' | 'assistant';

type ChatMessageProps = {
  role: ChatRole;
  content: string;
  timestamp?: string;
  sources?: string[];
  loading?: boolean;
};
```

- `role="user"` aligns right with accent fill; `role="assistant"` aligns left on a muted surface.
- `content` uses `white-space: pre-wrap` and `overflow-wrap: anywhere`.
- `timestamp` renders in the meta line after `You` / `Argar`.
- `sources` renders a compact "Sources" chip list when non-empty.
- `loading` replaces content with a three-dot typing indicator (`role="status"`), disabled under `prefers-reduced-motion`.

### 6. Filespace

`src/components/filespace/filespace.tsx` provides:

- **Accepted formats:** `.md` and `.pdf` only, checked by lowercased file extension in `getFileKind`.
- **Upload paths:** drag-and-drop (`onDragEnter` / `onDragOver` / `onDragLeave` / `onDrop`) and a hidden multiple file input triggered by a styled label.
- **Partial acceptance:** valid files from a selection are added while invalid names are listed in an inline alert with `role="alert"`.
- **Local file model:** `StoredFile` with `id`, `name`, `size`, and `kind`; sizes are formatted to `B`, `KB`, or `MB`.
- **File table:** badge, name, type, size, static `Ready` status dot, and remove button with an accessible label naming the file.
- **Empty state:** shown when no files have been added.
- **Input reset:** the file input value is cleared after selection so the same file can be picked again.

**Current limitation:** upload and delete are local state only. The `POST /api/files` and `DELETE /api/files/:id` calls are commented `TODO` blocks, and the status column is always `Ready`.

## High-Importance Code Sections

### State ownership in `App.tsx`

```tsx
const [view, setView] = useState<AppView>('chat');
const [theme, setTheme] = useState<Theme>(getInitialTheme);

useEffect(() => {
  applyTheme(theme);
}, [theme]);
```

Theme changes are applied to the document element reactively, and explicit toggles are persisted with `saveTheme`.

### Theme bootstrap in `index.html`

```html
<script>
  (function () {
    try {
      var theme = localStorage.getItem('argar-theme');
      if (theme !== 'light' && theme !== 'dark') {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      document.documentElement.dataset.theme = theme;
    } catch (error) {
      document.documentElement.dataset.theme = 'light';
    }
  })();
</script>
```

Keep this in sync with `STORAGE_KEY = 'argar-theme'` and the dataset attribute in `src/theme.ts`.

### Sidebar view type and persistence

```ts
export type AppView = 'chat' | 'filespace';

const COLLAPSED_STORAGE_KEY = 'argar-sidebar-collapsed';
```

To add a new view, extend `AppView`, add an entry to `navItems` in `sidebar.tsx`, and render another `.view` container in `App.tsx`.

### Composer keyboard handling

```ts
const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
    event.preventDefault();
    handleSend();
  }
};
```

The `isComposing` guard prevents accidental sends while composing CJK text with an IME.

### Chat backend hook point

```ts
// TODO: Backend integration (Gin API) – send the message and receive an answer
// const response = await fetch('/api/chat', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({ message: content, history: messages }),
// });
```

When enabling this, add an `isLoading` state and render a `ChatMessage` with `loading`, then append the returned assistant entry with optional `sources`.

### Filespace validation and upload hook

```ts
function getFileKind(name: string): FileKind | null {
  const extension = name.split('.').pop()?.toLowerCase();
  if (extension === 'md' || extension === 'pdf') {
    return extension;
  }
  return null;
}
```

```ts
// TODO: Backend integration (Gin API) – upload file
// const formData = new FormData();
// formData.append('file', file);
// await fetch('/api/files', {
//   method: 'POST',
//   body: formData,
// });
```

### Design tokens in `src/index.css`

All components consume tokens such as `--surface`, `--text`, `--border`, `--accent`, `--danger`, `--success`, and `--radius-*`; dark mode overrides them under `:root[data-theme='dark']`. Prefer these tokens over hard-coded colors so both themes remain consistent.

## Current Limitations and Next Steps

- No backend/API calls are active; chat replies, uploads, and deletes are placeholders.
- No loading or error state in chat; no per-file upload status in Filespace.
- Files are not persisted across reloads; initial file lists are not fetched.
- No router, API client, or shared server state.
- `profile` component is reserved but empty.
- `bootstrap` / `react-bootstrap` are installed but unused.
- Suggested next steps: enable the Gin endpoints, add `isLoading`/error handling, add a `GET /api/files` sync/refresh path, and proxy `/api` in `vite.config.ts` or enable CORS in Gin.

## Related Documentation

- [Frontend Overview](/reference/frontend/)
- [Sidebar](/reference/frontend/sidebar/)
- [Chat](/reference/frontend/chat/)
- [Filespace](/reference/frontend/filespace/)
- [Theming & Responsive](/reference/frontend/theming/)
- [Backend Integration](/reference/frontend/backend-integration/)
