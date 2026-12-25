# Argar – Dokumentation

Dokumentations-Website für **Argar**, ein RAG-System (Retrieval-Augmented Generation).
Die Seite basiert auf [Astro Starlight](https://starlight.astro.build/) und liegt im Verzeichnis `docs/argar`.

## Entwicklung

Alle Befehle werden im Verzeichnis `docs/argar` ausgeführt:

```bash
npm install
npm run dev      # Dev-Server auf http://localhost:4321
npm run build    # Produktions-Build nach ./dist/
npm run preview  # Produktions-Build lokal ansehen
```

## Inhalt

Die Inhalte liegen in `src/content/docs/`:

```
src/content/docs/
├── index.mdx                  # Startseite
├── guides/
│   ├── getting-started.md     # Projektüberblick und Einrichtung
│   └── 0.argar.md             # Was ist ein RAG-System?
└── reference/
    ├── index.md               # Referenz-Übersicht
    ├── go-backend.md          # Go-Backend, Router und Konfiguration
    ├── go-commands.md         # Go-Befehle, Keywords und Projektaufbau
    ├── database.md            # PostgreSQL, pgvector und Datenmodell
    ├── docker.md              # Docker-Setup für Datenbank und Ollama
    └── frontend/
        ├── index.md           # React/Vite-Frontend: Überblick, Befehle, Struktur
        ├── sidebar.md         # Einklappbare Sidebar und Navigation
        ├── chat.md            # Chat-Ansicht und ChatMessage-Komponente
        ├── filespace.md       # Markdown-/PDF-Upload und Dateiliste
        ├── theming.md         # Design-Tokens, Light/Dark-Mode, Breakpoints
        └── backend-integration.md  # Gin-API-Anbindung und TODO-Stellen
```

Neue Seiten werden automatisch in der Sidebar (Kategorien `guides` und `reference`) aufgenommen.
Jede Seite braucht Frontmatter mit `title` und optional `description`:

```md
---
title: Seitentitel
description: Kurze Beschreibung.
---

Inhalt der Seite …
```

## Projektüberblick

| Verzeichnis | Beschreibung |
| :-- | :-- |
| `argar/` | Go-Backend (Gin) |
| `docker/db/` | PostgreSQL mit `pgvector` |
| `docker/ai/` | Ollama für lokale Modelle |
| `frontend/app/` | React-Frontend (Vite + TypeScript) |
| `docs/argar/` | Diese Dokumentationsseite (Astro Starlight) |
