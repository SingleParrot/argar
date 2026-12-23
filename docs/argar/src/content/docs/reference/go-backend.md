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

Das Go-Modul `argar` (Go 1.26.8) ist bereits in `go.mod` definiert. Im Verzeichnis `argar/`:

```bash
go mod tidy
go run main.go
```

Der Service läuft anschließend auf `http://localhost:8080`. Das Verzeichnis `logs/` muss existieren, da `main.go` dort eine JSON-Logdatei pro Start anlegt (`log_<timestamp>.log`).

## Aktueller Stand

- Health-Endpunkt `/health` ist implementiert.
- Konfigurationsdateien existieren, werden aber noch nirgends geladen.
- Config-Handler in `routers/router.config.go` sind leere Platzhalter und nicht registriert.
- Parser unter `operations/parser/` sind leere Platzhalter.
- `db.CreateTables` loggt nur und legt noch keine Tabellen an; der Aufruf in `main.go` steht nach `router.Run(":8080")` und wird daher erst nach dem Beenden des Servers erreicht.

## Router

`routers.SetupRouter()` erstellt eine Gin-Engine und registriert die Routes:

- `registerHealthRouter(router, logger)` – registriert den Health-Check-Endpunkt.
- Die geplanten Config-Endpunkte liegen als leere Platzhalterfunktionen (`AppConfigHandlerGet`, `ModelConfigHandlerGet`, `AppConfigHandlerPost`, `ModelConfigHandlerPost`) in `routers/router.config.go`; sie sind noch nicht registriert.

## Health-Check

| Methode | Endpunkt | Antwort |
| :-- | :-- | :-- |
| `GET` | `/health` | `200 OK` mit `{"message": "Go Argar Service is healthy!"}` |

## Konfiguration

Die Anwendungskonfiguration liegt in `configs/app.config.json`:

```json
{
  "chunkSize": 512,
  "metaData": true,
  "port": 8080,
  "chunkOverlap": 50,
  "dimension": 1024,
  "topK": 8,
  "scoreThreshold": 0.3,
  "reranker": "bge-reranker-v2-m3",
  "hybrid": true,
  "embeddingModel": "bge-m3"
}
```

### `models.Config`

| Feld | Typ | JSON-Key | Beschreibung |
| :-- | :-- | :-- | :-- |
| `ChunkSize` | `int` | `chunkSize` | Größe der Textabschnitte beim Chunking. |
| `ChunkOverlap` | `int` | `chunkOverlap` | Überlappung zwischen benachbarten Chunks. |
| `MetaData` | `bool` | `metaData` | Ob Metadaten gespeichert/berücksichtigt werden. |
| `Port` | `int` | `port` | Port des HTTP-Servers. |
| `Dimension` | `int` | `dimension` | Dimension der Embeddings. |
| `TopK` | `int` | `topK` | Anzahl der für den Kontext verwendeten Treffer. |
| `ScoreThreshold` | `float64` | `scoreThreshold` | Schwellwert zum Filtern zu unähnlicher Treffer. |
| `Reranker` | `string` | `reranker` | Reranker-Modell, z. B. `bge-reranker-v2-m3`. |
| `Hybrid` | `bool` | `hybrid` | Aktiviert hybrides Ranking (Volltext + Vektor). |
| `EmbeddingModel` | `string` | `embeddingModel` | Embedding-Modell, z. B. `bge-m3` (Deutsch) oder `nomic-embed-text` (Englisch). |

### `models.Model`

| Feld | Typ | JSON-Key | Beschreibung |
| :-- | :-- | :-- | :-- |
| `ModelName` | `string` | `model` | Name des LLM (z. B. `llama:3.2b`). |
| `Host` | `string` | `host` | Host des Modell-Servers (z. B. Ollama). |
| `Port` | `int` | `port` | Port des Modell-Servers. |
| `ContextWindow` | `int` | `contextWindow` | Kontextfenster des Modells. |
| `SystemPrompt` | `string` | `systemPrompt` | System-Prompt für die Generierung. |
| `Temperature` | `float64` | `temperature` | Kontrolliert die Zufälligkeit der Token-Auswahl. |
| `MaxOutputTokens` | `int` | `maxTokenOutput` | Maximale Anzahl generierter Tokens. |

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
