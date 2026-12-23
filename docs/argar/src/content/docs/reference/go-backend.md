---
title: Go Backend
description: Aufbau und Start des Argar-Backends in Go.
---

Das Backend von Argar ist in Go geschrieben und liegt im Verzeichnis `argar/`. Es basiert auf dem Web-Framework [Gin](https://gin-gonic.com/).

## Projektstruktur

| Pfad | Beschreibung |
| :-- | :-- |
| `main.go` | Einstiegspunkt der Anwendung, registriert die Router und startet den Server auf Port `8080`. |
| `routers/` | Enthält die Router-Konfiguration und registriert alle HTTP-Routen. |
| `models/` | Datenmodelle für Konfiguration (`Config`) und AI-Modell (`Model`). |
| `configs/` | JSON-Konfigurationsdateien für die Anwendung und das Modell. |
| `operations/` | Platzhalter für die spätere Datenverarbeitung und Ingestion. |

## Starten

Im Verzeichnis `argar/`:

```bash
go mod init
go get github.com/gin-gonic/gin
go mod tidy
go run main.go
```

Der Service läuft anschließend auf `http://localhost:8080`.

## Router

`routers.SetupRouter()` erstellt eine Gin-Engine und registriert die Routes:

- `registerHealthRouter(router)` – registriert den Health-Check-Endpunkt.
- `registerConfigRouter(router)` – vorbereitet in `router.config.go`, aktuell noch ohne Implementierung.

## Health-Check

| Methode | Endpunkt | Antwort |
| :-- | :-- | :-- |
| `GET` | `/health` | `200 OK` mit `{"message": "Go Argar Service is healthy!"}` |

## Konfiguration

Die Anwendungskonfiguration liegt in `configs/app.config.json`:

```json
{
    "chunking": 100,
    "metadata": true,
    "port": 8080
}
```

### `models.Config`

| Feld | Typ | Beschreibung |
| :-- | :-- | :-- |
| `ChunkSize` | `int` | Größe der Textabschnitte beim Chunking. |
| `ChunkOverlap` | `int` | Überlappung zwischen benachbarten Chunks. |
| `MetaData` | `bool` | Ob Metadaten gespeichert/berücksichtigt werden. |
| `Port` | `int` | Port des HTTP-Servers. |
| `Dimension` | `int` | Dimension der Embeddings. |
| `TopK` | `int` | Anzahl der für den Kontext verwendeten Treffer. |
| `ScoreThreshold` | `float64` | Schwellwert zum Filtern zu unähnlicher Treffer. |
| `Reranker` | `string` | Reranker-Modell, z. B. `bge-reranker-v2-m3`. |
| `Hybrid` | `bool` | Aktiviert hybrides Ranking (Volltext + Vektor). |
| `EmbeddingModel` | `string` | Embedding-Modell, z. B. `bge-m3` (Deutsch) oder `nomic-embed-text` (Englisch). |

### `models.Model`

| Feld | Typ | Beschreibung |
| :-- | :-- | :-- |
| `ModelName` | `string` | Name des LLM (z. B. `llama3.2:3b`). |
| `Host` | `string` | Host des Modell-Servers (z. B. Ollama). |
| `Port` | `int` | Port des Modell-Servers. |
| `ContextWindow` | `string` | Kontextfenster des Modells. |
| `SystemPrompt` | `string` | System-Prompt für die Generierung. |
| `Temperature` | `float64` | Kontrolliert die Zufälligkeit der Token-Auswahl. |
| `MaxOutputTokens` | `int` | Maximale Anzahl generierter Tokens. |

## Infrastruktur

Für lokale Abhängigkeiten gibt es Docker-Compose-Dateien:

- `docker/db/` – PostgreSQL mit `pgvector` auf Port `5432` (Benutzer/Passwort/Datenbank jeweils `argar`).
- `docker/ai/` – Ollama auf `127.0.0.1:11434`.

```bash
docker compose up -d
```

Zum Laden eines Modells in Ollama:

```bash
docker compose exec ollama ollama pull llama3.2:3b
```
