---
title: Backend Integration
description: How the frontend connects to the Gin API, including commented TODO locations and expected contracts.
---

The frontend is intentionally UI-only right now. All data fetching and mutations are commented `TODO` blocks so the Gin backend can be wired in without changing the component structure.

## Where Requests Belong

| Location | Endpoint | Purpose |
| :-- | :-- | :-- |
| `src/pages/chat/chat.tsx` | `POST /api/chat` | Send the user message and history, receive answer and optional sources |
| `src/components/filespace/filespace.tsx` | `POST /api/files` | Upload a `.md` or `.pdf` file as `FormData` |
| `src/components/filespace/filespace.tsx` | `DELETE /api/files/:id` | Remove a file from the knowledge base |

## Chat Contract

The commented example in `handleSend` uses:

```ts
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: content, history: messages }),
});
if (!response.ok) throw new Error('Chat request failed');
const data: { answer: string; sources?: string[] } = await response.json();
```

After receiving `data`, append an assistant entry to `messages`:

```ts
setMessages((previous) => [
  ...previous,
  {
    id: crypto.randomUUID(),
    role: 'assistant',
    content: data.answer,
    timestamp: getTimestamp(),
  },
]);
```

`ChatMessage` already supports `sources` and `loading`, so those props can be passed once the state includes them. Consider adding error handling and an `isLoading` flag while the request is pending.

## Filespace Contract

Upload each valid file after local validation:

```ts
const formData = new FormData();
formData.append('file', file);
await fetch('/api/files', {
  method: 'POST',
  body: formData,
});
```

Delete files by ID:

```ts
await fetch(`/api/files/${id}`, {
  method: 'DELETE',
});
```

The current file table shows a static `Ready` status. When backend calls are active, consider per-file states such as uploading, ready, and failed, and load the initial list from a `GET /api/files` endpoint when the Filespace mounts.

## Local Development & CORS

The Go backend runs on `http://localhost:8080` by default and the Vite dev server on `http://localhost:5173`. Choose one approach:

- **Vite proxy:** add a `server.proxy` entry in `frontend/app/vite.config.ts` for `/api` pointing to `http://localhost:8080`.
- **Gin CORS:** allow the Vite origin in Gin middleware for local development.

See [Go Backend](/reference/go-backend/) for backend routes and configuration.
