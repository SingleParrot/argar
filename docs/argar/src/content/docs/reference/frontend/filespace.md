---
title: Filespace
description: Markdown and PDF upload, validation, and file table in the frontend.
---

The Filespace lives in `src/components/filespace/filespace.tsx` with styles in `filespace.css`. It is a full-page view for managing the documents used as the RAG knowledge base.

## Supported Files

Only two file types are accepted:

- Markdown: `.md` (with `text/markdown` in the file picker)
- PDF: `.pdf` (with `application/pdf` in the file picker)

Validation checks the lowercased file extension with `getFileKind`. Unsupported files are rejected and listed in an alert, while supported files in the same selection are still accepted.

## Data Model

```ts
type FileKind = 'md' | 'pdf';

type StoredFile = {
  id: string;
  name: string;
  size: number;
  kind: FileKind;
};
```

- `files` holds the local document list.
- `isDragging` controls the dropzone highlight.
- `error` stores validation feedback shown with `role="alert"`.
- IDs are generated with `crypto.randomUUID()`.
- File sizes are formatted to `B`, `KB`, or `MB` via `formatFileSize`.

## Upload Behavior

- **Dropzone:** drag enter/over highlights the area; drag leave clears it; drop reads `dataTransfer.files`.
- **File picker:** `<input type="file" accept=".md,.pdf,text/markdown,application/pdf" multiple>`; the input is reset after each change so the same file can be selected again.
- **Multiple files:** all valid files from a drop or selection are appended to the list.
- **Remove:** deletes the entry from local state.
- **Empty state:** shown when no files are present.
- **Table:** displays name with MD/PDF badge, type, size, status (`Ready`), and remove action.
- **Accessibility:** label is associated with the hidden input; remove buttons include the file name in `aria-label`.

## Responsive Behavior

- The table has a minimum width of 560px and scrolls horizontally inside `.files-table-wrap` on narrow screens.
- Below 640px, page padding shrinks and the dropzone stacks vertically with a full-width button.
- The `.filespace-page` container scrolls vertically if content grows.

## Backend Integration Points

Both operations are commented `TODO` blocks in `filespace.tsx`:

```ts
// Upload
const formData = new FormData();
formData.append('file', file);
await fetch('/api/files', { method: 'POST', body: formData });

// Delete
await fetch(`/api/files/${id}`, { method: 'DELETE' });
```

When wiring these calls, consider adding per-file upload status (`uploading`, `ready`, `error`) instead of the current local-only flow. See [Backend Integration](/reference/frontend/backend-integration/).
