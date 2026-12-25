---
title: Sidebar
description: Collapsible sidebar navigation for switching between Chat and Filespace.
---

The sidebar lives in `src/components/sidebar/sidebar.tsx` with styles in `sidebar.css`. It provides view navigation, the user block, the theme toggle, and the collapse control.

## Props

```ts
type AppView = 'chat' | 'filespace';

type SidebarProps = {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  theme: Theme;
  onToggleTheme: () => void;
};
```

`App.tsx` owns `view` and `theme` state and passes them down; clicking a navigation item calls `onNavigate`, which updates the active view.

## Navigation

The sidebar currently exposes two views:

| View | Label | Rendering |
| :-- | :-- | :-- |
| `chat` | Chat | `src/pages/chat/chat.tsx` |
| `filespace` | Filespace | `src/components/filespace/filespace.tsx` |

Both views remain mounted in `App.tsx` and are toggled with the `hidden` attribute, so chat history and uploaded files survive view changes.

To add another view:

1. Extend the `AppView` union in `sidebar.tsx`.
2. Add an entry to `navItems` with an icon and label.
3. Render the new view inside `App.tsx` as another `.view` container.

## Collapsible Behavior

- `isCollapsed` is stored in component state and persisted in `localStorage` under `argar-sidebar-collapsed`.
- On viewports `>= 761px`, `.sidebar.is-collapsed` reduces the sidebar to a 64px icon rail. Labels, section headings, user info, and the theme switch track are hidden; icons and `title` tooltips remain.
- The toggle button exposes `aria-expanded` and a dynamic `aria-label` (`Collapse sidebar` / `Expand sidebar`).
- On viewports `<= 760px`, the collapse rules do not apply: the sidebar becomes a compact horizontal top bar with brand, navigation, and theme toggle. The collapse button is hidden.

## Theme Switch

The footer contains a `role="switch"` button wired to `onToggleTheme`:

- `aria-checked` reflects whether the dark theme is active.
- Shows sun/moon icon and the current theme name (`Light theme` / `Dark theme`).
- In collapsed desktop mode, only the icon is shown; the accessible label and `title` remain.

## Styling

Key classes in `sidebar.css`:

| Class | Purpose |
| :-- | :-- |
| `.sidebar` | Fixed-width left sidebar (240px) with border and transition |
| `.sidebar.is-collapsed` | Icon rail styles, scoped to `@media (min-width: 761px)` |
| `.sidebar-header` | Brand mark, name, and collapse button |
| `.sidebar-nav` / `.sidebar-link` | Navigation group and buttons; `.is-active` highlights the current view |
| `.sidebar-footer` | User block and theme switch |
| `.sidebar-toggle` | Collapse/expand control |

Transitions respect `prefers-reduced-motion`.
