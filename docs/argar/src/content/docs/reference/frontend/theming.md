---
title: Theming & Responsive
description: Design tokens, light/dark theme handling, and responsive behavior of the frontend.
---

## Design Tokens

All shared styles are CSS custom properties in `src/index.css`. The default `:root` block defines the light theme; `:root[data-theme='dark']` overrides the palette and `color-scheme` for dark mode.

Categories of tokens:

| Group | Examples | Usage |
| :-- | :-- | :-- |
| Surfaces | `--bg`, `--surface`, `--surface-muted`, `--surface-strong` | Page, card, hover, and subtle backgrounds |
| Text | `--text`, `--text-muted`, `--text-faint` | Primary, secondary, and tertiary text |
| Borders | `--border`, `--border-strong` | Dividers and control outlines |
| Accent | `--accent`, `--accent-strong`, `--accent-soft`, `--accent-border`, `--accent-fill`, `--accent-fill-strong` | Active states, links, buttons, user bubbles |
| Feedback | `--danger`, `--danger-soft`, `--success` | Validation errors and status dots |
| Files | `--pdf`, `--pdf-soft`, `--md`, `--md-soft` | File type badges |
| Shape | `--radius-lg`, `--radius-md`, `--radius-sm`, `--shadow-sm` | Consistent corners and elevation |

When adding components, prefer these tokens over hard-coded colors so both themes stay consistent.

## Theme Handling

`src/theme.ts` provides:

```ts
export type Theme = 'light' | 'dark';

export function getInitialTheme(): Theme;
export function applyTheme(theme: Theme): void;
export function saveTheme(theme: Theme): void;
```

Flow:

1. `index.html` contains a small inline script that reads `localStorage` key `argar-theme`.
2. If no valid value is stored, it falls back to `window.matchMedia('(prefers-color-scheme: dark)').matches`.
3. It sets `document.documentElement.dataset.theme` before React renders, avoiding a flash of the wrong theme.
4. `App.tsx` initializes its `theme` state from `getInitialTheme()`, applies it with `applyTheme` when it changes, and saves explicit toggles with `saveTheme`.
5. The sidebar theme switch calls `onToggleTheme` from `App.tsx`.

If `localStorage` is blocked, helpers fail silently and the app still runs with the system preference.

## Responsive Breakpoints

| Breakpoint | Behavior |
| :-- | :-- |
| `<= 760px` | App switches to column layout; sidebar becomes a compact horizontal top bar; collapse rules are disabled; chat page fills the remaining height |
| `<= 640px` | Chat padding and reset button label shrink; Filespace dropzone stacks vertically |
| `<= 400px` | Brand name is hidden in the mobile top bar; navigation spacing and labels tighten |
| `min-width: 761px` | Sidebar collapse rail rules apply |

## Motion & Accessibility

- Global `:focus-visible` outline uses `--accent`.
- `prefers-reduced-motion: reduce` disables sidebar/theme transitions and the chat typing animation.
- Scrollbars use thin styling with theme border colors.
- Interactive controls include `aria-label`, `aria-current`, `aria-expanded`, or `role="switch"` where appropriate.
