---
title: Docker-Setup
description: Docker Compose für PostgreSQL mit pgvector und Ollama.
---

Die lokalen Abhängigkeiten von Argar laufen in Docker-Containern. Es gibt zwei getrennte Compose-Projekte unter `docker/`.

## Überblick

| Dienst | Verzeichnis | Image | Port(s) | Zweck |
| :-- | :-- | :-- | :-- | :-- |
| `db` | `docker/db/` | `pgvector/pgvector:pg17` | `5432:5432` | PostgreSQL mit Vektor-Erweiterung |
| `ollama` | `docker/ai/` | `ollama/ollama:latest` | `127.0.0.1:11434:11434` | Lokale LLM- und Embedding-Modelle |

Beide Dienste werden jeweils im eigenen Verzeichnis gestartet:

```bash
cd docker/db && docker compose up -d
cd docker/ai && docker compose up -d
```

## Datenbank (`docker/db/`)

`docker-compose.yml`:

- Container-Name: `pgvector-db`
- Zugangsdaten: Benutzer `argar`, Passwort `argar`, Datenbank `argar`
- Persistentes Volume: `pgdata` auf `/var/lib/postgresql/data`
- Init-Skript: Das Compose-File bindet `./postgres/schema.sql` nach `/docker-entrypoint-initdb.d/schema.sql` ein.

:::caution[Abweichender Pfad]
Das Compose-File erwartet das Init-Skript unter `docker/db/postgres/schema.sql`, die Datei liegt aber aktuell direkt unter `docker/db/schema.sql`. Solange die Pfade nicht angepasst sind, wird beim ersten Start kein Schema ausgeführt. Entweder das Compose-File auf `./schema.sql` ändern oder die Datei nach `docker/db/postgres/schema.sql` verschieben.
:::

`schema.sql` enthält derzeit nur:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Die Tabellen sind bisher nur als GORM-Strukturen in `argar/models/app.model.go` definiert (siehe [Datenbank & Schema](/reference/database/)).

Volume zurücksetzen (löscht alle DB-Daten):

```bash
cd docker/db
docker compose down -v
docker compose up -d
```

## Ollama (`docker/ai/`)

`docker-compose.yml` startet Ollama mit folgenden Einstellungen:

| Einstellung | Wert | Bedeutung |
| :-- | :-- | :-- |
| `OLLAMA_NUM_PARALLEL` | `1` | Nur eine parallele Anfrage gleichzeitig |
| `OLLAMA_MAX_LOADED_MODELS` | `1` | Nur ein Modell gleichzeitig im Speicher |
| `OLLAMA_CONTEXT_LENGTH` | `8192` | Kontextlänge in Token |
| `OLLAMA_KEEP_ALIVE` | `-1` | Modell dauerhaft geladen halten |

- Gebunden an `127.0.0.1:11434` (nur lokal erreichbar)
- Persistentes Volume: `ollama` auf `/root/.ollama`
- Neustart-Richtlinie: `unless-stopped`

Modell laden und Befehle ausführen:

```bash
cd docker/ai
docker compose up -d
docker compose exec ollama ollama pull llama3.2:3b
docker compose exec ollama ollama list
```

:::note[Modellname und Port]
Die Datei `docker/ai/ai.command.doc.md` nennt `llama3.2:3b`, während `argar/configs/model.config.json` als Modellnamen `llama:3.2b` und Port `11345` enthält. Die Werte sollten noch vereinheitlicht werden, sobald die Konfiguration tatsächlich geladen wird.
:::
