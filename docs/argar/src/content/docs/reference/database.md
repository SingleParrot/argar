---
title: Datenbank & Schema
description: PostgreSQL mit pgvector und das Datenmodell von Argar.
---

Argar nutzt PostgreSQL mit der `pgvector`-Erweiterung für Vektor-Embeddings und Metadaten-Filterung. Die Konfiguration liegt in `docker/db/docker-compose.yml`.

## Starten

```bash
cd docker/db
docker compose up -d
```

| Einstellung | Wert |
| :-- | :-- |
| Image | `pgvector/pgvector:pg17` |
| Container | `pgvector-db` |
| Port | `5432` |
| Benutzer | `argar` |
| Passwort | `argar` |
| Datenbank | `argar` |

## Schema

Beim ersten Start soll `schema.sql` über `/docker-entrypoint-initdb.d/` ausgeführt werden. Aktuell aktiviert die Datei `docker/db/schema.sql` nur die Erweiterung `vector`:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

:::caution[Init-Skript wird derzeit nicht gefunden]
Das Compose-File bindet `./postgres/schema.sql` ein, die Datei liegt aber unter `docker/db/schema.sql`. Solange der Pfad nicht angepasst ist, wird beim Container-Start kein Init-Skript ausgeführt. Details siehe [Docker-Setup](/reference/docker/).
:::

:::note[Tabellen]
Die Tabellen (`chunk`, `user`, `document`, …) sind bisher nur als GORM-Strukturen in `argar/models/app.model.go` angelegt. `db.CreateTables` in `argar/db/tables.go` loggt derzeit nur `"Creating Tables for DB"`, ein `AutoMigrate` fehlt noch.
:::

## Datenmodell

Die geplanten Entitäten im Überblick (GORM-Strukturen in `argar/models/app.model.go`):

1. User
2. Document
3. Chunk
4. ChatHistory
5. Request
6. Response
7. Model
8. Config

### 1. User

| Attribut | Typ | Erklärung |
|---|---|---|
| `userid` | int (PK) | Eindeutige ID des Nutzers |
| `username` | string | Anzeigename des Nutzers |

### 2. Document

| Attribut | Typ | Erklärung |
|---|---|---|
| `documentid` | int (PK) | Eindeutige ID des hochgeladenen Dokuments |
| `documentname` | string | Dateiname (z. B. `ollama-guide.pdf`) |
| `filetype` | string | Dateityp: `"pdf"`, `"md"`, `"txt"` — für Upload-Validierung |
| `userid` | int (FK) | Wem das Dokument gehört |
| `timestamp` | timestamp | Wann es hochgeladen wurde |

### 3. Chunk

| Attribut | Typ | Erklärung |
|---|---|---|
| `chunkid` | int (PK) | Eindeutige ID des Chunks |
| `documentid` | int (FK) | Zu welchem Dokument der Chunk gehört |
| `chunkindex` | int | Position im Dokument (0, 1, 2, …) — für Reihenfolge |
| `content` | text | Der eigentliche Text des Chunks |
| `embedding` | vector(1024) | Vektor-Repräsentation für die Vector-Suche (bge-m3) |
| `timestamp` | timestamp | Wann der Chunk indexiert wurde |

### 4. ChatHistory

| Attribut | Typ | Erklärung |
|---|---|---|
| `chatid` | int (PK) | Eindeutige ID des Chats |
| `userid` | int (FK) | Wem der Chat gehört |
| `chatname` | string | Anzeigename des Chats |
| `modelid` | int (FK) | Welches Modell für diesen Chat genutzt wird |
| `configid` | int (FK) | Welche Retrieval-Config für diesen Chat gilt |

### 5. Request

| Attribut | Typ | Erklärung |
|---|---|---|
| `requestid` | int (PK) | Eindeutige ID der Anfrage |
| `request` | text | Die User-Query (z. B. "Wie konfiguriere ich den Ollama-Port?") |
| `chatid` | int (FK) | Zu welchem Chat die Anfrage gehört |
| `timestamp` | timestamp | Wann die Anfrage gestellt wurde |

### 6. Response

| Attribut | Typ | Erklärung |
|---|---|---|
| `responseid` | int (PK) | Eindeutige ID der Antwort |
| `response` | text | Die generierte Antwort des Modells |
| `requestid` | int (FK) | Zu welcher Request diese Antwort gehört (1:1) |
| `chatid` | int (FK) | Zu welchem Chat die Antwort gehört |
| `timestamp` | timestamp | Wann die Antwort generiert wurde |

### 7. Model

| Attribut | Typ | Erklärung |
|---|---|---|
| `modelid` | int (PK) | Eindeutige ID des Modell-Profils |
| `config` | text (JSON) | JSON-String mit allen Modell-Parametern |

#### JSON-Inhalt von `config`

| Feld | Beispiel | Erklärung |
|---|---|---|
| `model` | `"llama3.2:3b"` | Ollama-Modelltag |
| `host` | `"localhost"` | Ollama-Server-Adresse |
| `port` | `11434` | Ollama-Port |
| `contextWindow` | `8192` | Max. Token, die das Modell gleichzeitig verarbeitet (Input + Output) |
| `systemPrompt` | `"Antworte NUR auf Basis des Kontexts…"` | System-Anweisung, die jede Anfrage vorangestellt wird |
| `temperature` | `0.3` | Wie zufällig das Modell Tokens wählt (niedrig = deterministisch) |
| `maxTokenOutput` | `512` | Max. Token, die die Antwort haben darf |

### 8. Config

| Attribut | Typ | Erklärung |
|---|---|---|
| `configid` | int (PK) | Eindeutige ID der Retrieval-Config |
| `config` | text (JSON) | JSON-String mit allen Retrieval-Parametern |

#### JSON-Inhalt von `config`

| Feld | Beispiel | Erklärung |
|---|---|---|
| `chunkSize` | `512` | Wie viele Token ein Chunk maximal hat |
| `metaData` | `true` | Ob Metadaten (Dateiname, Seite) mit in den Chunk gehen |
| `port` | `8080` | Port deiner Go-App |
| `chunkOverlap` | `50` | Wie viele Token sich benachbarte Chunks überlappen (~10 % von chunkSize) |
| `dimension` | `1024` | Dimension des Embedding-Vektors (bge-m3 = 1024, nomic = 768) |
| `topK` | `8` | Wie viele Chunks maximal ins Prompt gehen |
| `scoreThreshold` | `0.3` | Chunks mit Ähnlichkeit < 0.3 werden verworfen (Müll-Filter) |
| `reranker` | `"bge-reranker-v2-m3"` | Cross-Encoder-Modell für Feinsortierung (`""` = aus) |
| `hybrid` | `true` | BM25 + Vector-Suche zusammen (Reciprocal Rank Fusion) |
| `embeddingModel` | `"bge-m3"` | Welches Modell die Vektoren erzeugt |