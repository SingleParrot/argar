---
title: Getting Started
description: Erste Schritte mit Argar – Projektüberblick, Voraussetzungen und Start aller Komponenten.
---

Argar ist ein RAG-System (Retrieval-Augmented Generation), das Informationen aus verschiedenen Quellen in einem Chat zusammenführt. Dieses Repository enthält den aktuellen Entwicklungsstand aller Komponenten.

## Projektstruktur

```text
argar/                     # Repository
├── argar/                 # Go-Backend (Gin)
│   ├── main.go
│   ├── routers/
│   ├── models/
│   ├── configs/
│   ├── operations/parser/
│   ├── db/
│   └── logs/
├── docker/
│   ├── db/                # PostgreSQL + pgvector
│   └── ai/                # Ollama
├── frontend/app/          # React + Vite + TypeScript
└── docs/argar/            # Diese Dokumentation (Astro Starlight)
```

## Voraussetzungen

- [Go](https://go.dev/) (Projekt nutzt Go 1.26.8)
- [Node.js](https://nodejs.org/) und npm (für Frontend und Doku)
- [Docker](https://www.docker.com/) mit Docker Compose (für Datenbank und Ollama)

## 1. Datenbank starten

```bash
cd docker/db
docker compose up -d
```

PostgreSQL mit `pgvector` läuft danach auf Port `5432` (Benutzer/Passwort/Datenbank: `argar`). Details: [Datenbank & Schema](/reference/database/).

## 2. Ollama starten

```bash
cd docker/ai
docker compose up -d
docker compose exec ollama ollama pull llama3.2:3b
```

Ollama läuft auf `127.0.0.1:11434`. Details: [Docker-Setup](/reference/docker/).

## 3. Go-Backend starten

Im Verzeichnis `argar/`:

```bash
go mod tidy
go run main.go
```

Das Backend lauscht auf `http://localhost:8080`. Der Health-Check ist unter `GET /health` erreichbar:

```bash
curl http://localhost:8080/health
# {"message":"Go Argar Service is healthy!"}
```

Details: [Go Backend](/reference/go-backend/).

## 4. Frontend starten

Im Verzeichnis `frontend/app/`:

```bash
npm install
npm run dev
```

Vite startet den Dev-Server (standardmäßig auf `http://localhost:5173`). Die App bietet Chat- und Filespace-Ansichten mit einklappbarer Sidebar, responsivem Layout und Light-/Dark-Mode; Backend-Aufrufe sind noch als Kommentare vorbereitet. Details: [Frontend](/reference/frontend/).

## Dokumentation starten

Dieses Dokumentationsprojekt basiert auf [Astro Starlight](https://starlight.astro.build/). Alle Befehle werden im Verzeichnis `docs/argar` ausgeführt:

| Befehl | Beschreibung |
| :-- | :-- |
| `npm install` | Abhängigkeiten installieren |
| `npm run dev` | Lokalen Dev-Server unter `http://localhost:4321` starten |
| `npm run build` | Produktions-Website nach `./dist/` bauen |
| `npm run preview` | Gebaute Website lokal ansehen |

## Guides und Referenz

Die Dokumentation ist in zwei Bereiche aufgeteilt:

- **Guides** – Erklärungen und Anleitungen, beginnend mit [What is a RAG System?](/guides/0argar/)
- **Reference** – Nachschlagewerk, beginnend mit der [Reference-Übersicht](/reference/)

## Aktueller Stand

Das Projekt befindet sich in einer frühen Aufbauphase:

- **Backend:** Health-Endpunkt und Datenmodelle/Konfigurationsstrukturen vorhanden; Parser, DB-Tabellenerstellung und Config-Endpunkte sind Platzhalter.
- **Datenbank:** Docker-Setup vorhanden; `schema.sql` aktiviert bisher nur die `vector`-Erweiterung.
- **Frontend:** React/Vite-App mit Chat- und Filespace-Ansicht, einklappbarer Sidebar, Light-/Dark-Mode und vorbereiteten API-Kommentaren.
- **Doku:** Diese Starlight-Seite.
