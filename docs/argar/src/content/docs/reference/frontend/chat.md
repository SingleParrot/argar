---
title: Chat
description: Chat view, message component, composer behavior, and local state.
---

The chat view lives in `src/pages/chat/chat.tsx` (`chat.css`), with the message bubble component in `src/components/chat/chat.message.tsx` (`chat.message.css`).

## Chat View

### State

```ts
type ChatEntry = {
  id: string;
  role: ChatRole; // 'user' | 'assistant'
  content: string;
  timestamp: string;
};
```

- `messages` holds the local conversation history.
- `input` holds the composer text.
- `messagesEndRef` scrolls the conversation to the latest entry after each message.
- `textareaRef` drives auto-resizing of the composer input.

### Behavior

- **Empty state:** shows a prompt and three example questions; clicking a suggestion fills the composer and focuses it.
- **Composer:** auto-resizes up to 160px, sends on `Enter`, inserts a newline on `Shift + Enter`, and ignores Enter while an IME composition is active.
- **Send:** trims input, appends a user message with a `de-DE` timestamp, clears the composer, and resets its height.
- **Clear chat:** visible when messages exist; resets messages and input.
- **Auto-scroll:** `scrollIntoView({ behavior: 'smooth', block: 'end' })` on message changes.
- **Accessibility:** message list uses `role="log"`, `aria-live="polite"`, and `aria-label="Chat history"`; composer and send button have labels.

> **Current limitation:** sending only appends the user message locally. The assistant request is a commented `TODO` block in `handleSend`; until it is wired to Gin, no assistant reply is added.

## ChatMessage Component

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

| Prop | Description |
| :-- | :-- |
| `role` | `user` messages align right with the accent fill; `assistant` messages align left with a muted surface |
| `content` | Rendered as plain text with preserved line breaks (`white-space: pre-wrap`) |
| `timestamp` | Optional timestamp shown in the meta line after `You` / `Argar` |
| `sources` | Optional list of source labels rendered in a collapsible-looking sources block below the message |
| `loading` | Shows an animated three-dot typing indicator instead of content |

The component is already prepared for loading and source citations, so wiring the backend mainly requires updating `Chat` state and rendering these props.

## Updating the Backend Call

The commented block in `src/pages/chat/chat.tsx` shows the intended flow:

1. `POST /api/chat` with `{ message, history }`.
2. Throw or set an error state if `!response.ok`.
3. Read `{ answer, sources? }` from the JSON response.
4. Append an assistant `ChatEntry` using the returned answer.

For a loading indicator, add an `isLoading` state to `Chat` and render a message with `loading={isLoading}` (or a temporary loading entry) while the request is in flight. See [Backend Integration](/reference/frontend/backend-integration/) for the expected API contract.

## Styling Notes

- `.chat-page` is a full-height flex column inside the app shell.
- `.chat-messages` centers content to a max width of 820px using padding calculations.
- User bubbles use `--accent-fill`; assistant bubbles use `--surface-muted` and `--border`.
- Mobile adjustments at `<= 640px` reduce padding and hide the reset button label while keeping the icon.
- Typing indicator animation is disabled for `prefers-reduced-motion`.
