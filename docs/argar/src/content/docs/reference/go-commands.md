---
title: Go Commands & Project Documentation
description: Go-Grundlagen, Befehle und der Aufbau des Argar-Backends.
---

# Go commands

---

go mod init
go get <package>
go mod tidy
go run main.go


# Comments
gin Engine = gin.Default() list of all routes and endpoints
gin Context = per Request toolbox handler, readin and sending incoming date net/http
* = Pointer = memory adddress where the object lives if an original exists just use it
goroutines = task in the backend.

# Go Keywords

**Package Structure**
package = declare which module it belongs too
import = import external libraries into your file 

**Declaration & DataTypes**
var = declares a variable
const = declares a constant value that can not be changes
type = creating a custom data typs is paired for instance with interface & structures
func = declare a function
interface = defines a set of method signatures that a type must implement to quality as in interface. Some kind of contract
struct = group with multiple fields paired into a single object
map = key value table similar to a dictonary map[string]int, inside is the key and outside the value
make = initialise and allocate memory for reference types
slices = resizeable list of arrays

**Control Flow**
if = running a code of block if true condition
else = running a code of block if code condition is false
for = go loop keyword 
range = keyword to step through slices, arrays and maps ans strings
switch = multiple possibilities
case = defines an option of a switch
default = fallback option of cases if all are wrong
break = existing a loop of switch earlier
continue = skipping a loop iteration and hump to the next iteration
fallthrough = running more than one cases and let it through
goto = jumping directly to a labeled point of code in tha sema func

**Functions & cleanup**
return = exiting a function and sending back a value
defer = scheduele a function right before the function arroung finishes to not forget cleanup

**Concurrency**
go = goroutine function running in the background
chan = creating a channel a save pipe to send data to different foroutines
select = switch statements for channels and goroutines who sends data

---

# Argar – Project Documentation

Argar ("Go Argar Service") is a Go HTTP service built with Gin that is intended to become a
retrieval-augmented generation (RAG) backend: documents are parsed into chunks, chunks are
embedded into vectors, and chats send requests to an AI model. Right now the skeleton,
data models, configuration structs, and the health endpoint exist; the parsers, database
setup, and config/model endpoints are still placeholders. The React frontend is a minimal
placeholder page, and the Docker Compose setups for PostgreSQL/pgvector and Ollama are ready.

## Directory Layout

```
argar/
├── main.go                     # Entry point: logging, router startup, DB setup
├── go.mod / go.sum             # Module "argar" (Go 1.26.8), depends on Gin v1.12.0
├── configs/
│   ├── app.config.json         # Application settings (chunking, retrieval, embeddings)
│   └── model.config.json       # AI model connection and generation settings
├── db/
│   └── tables.go               # CreateTables(): (placeholder) database schema creation
├── models/
│   ├── app.model.go            # GORM structs for the database tables
│   └── config.model.go         # Config and Model structs for JSON configuration
├── operations/
│   └── parser/
│       ├── md.parser.go        # (placeholder) Markdown parser
│       ├── pdf.parser.go       # (placeholder) PDF parser
│       └── json.parser.go      # (placeholder) JSON parser
├── routers/
│   ├── router.go               # SetupRouter(): creates Gin engine and registers routes
│   ├── router.health.go        # GET /health
│   └── router.config.go        # (placeholder) config GET/POST handlers
└── logs/                       # JSON log files, one per server start

Repository-wide, the project also contains:
frontend/my-app/   # React + Vite + TypeScript frontend (placeholder chat page)
docker/db/         # PostgreSQL with pgvector (see reference/database.md)
docker/ai/         # Ollama (see reference/docker.md)
docs/argar/        # Astro Starlight documentation site
```

## Startup Flow (`main.go`)

1. Build a log file name from the current timestamp: `logs/log_YYYY-MM-DD_HHMMSS.log`.
2. Open (or create/append) that file with `os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0644)`;
   `panic` if it fails. `defer file.Close()` schedules closing the file when `main` returns.
   Note: the `logs/` directory must already exist.
3. Create a `slog` JSON logger writing to the file with `slog.LevelDebug`.
4. Log `"Gin API has been started on Port 8080."` and build the router with
   `routers.SetupRouter(logger)`.
5. Call `router.Run(":8080")` to start listening on port 8080.
6. Print `"Go Argar Service has been started..."`.
7. Call `db.CreateTables(logger)`.

Current caveat: `router.Run` blocks until the server stops, so `db.CreateTables(logger)`
is only reached after the server shuts down. Database setup should normally happen
before `router.Run`.

## HTTP API

The Gin engine is created in `routers/router.go` with `gin.Default()` (includes Logger and
Recovery middleware). `SetupRouter(logger *slog.Logger) *gin.Engine` creates the engine and
registers sub-routers, returning the engine to `main`.

### Routes

| Method | Path      | Handler                      | Status      | Description                              |
|--------|-----------|------------------------------|-------------|------------------------------------------|
| GET    | `/health` | inline handler in `router.health.go` | Implemented | Health check; logs client IP and returns `{"message": "Go Argar Service is healthy!"}` with HTTP 200. |

`registerHealthRouter` logs `"Client searched for health of Server. Client IP: <ip>"` to the
`slog` logger and responds with JSON.

### Placeholder Handlers (`routers/router.config.go`)

These functions exist as stubs (not yet registered on the router):

- `AppConfigHandlerGet()` – planned: return application config
- `ModelConfigHandlerGet()` – planned: return model config
- `AppConfigHandlerPost()` – planned: update application config
- `ModelConfigHandlerPost()` – planned: update model config

### Adding a New Route

1. Create a `register<Name>Router(router *gin.Engine, logger *slog.Logger)` function in a
   new `routers/router.<name>.go` file.
2. Register handlers with `router.GET(...)`, `router.POST(...)`, etc.
3. Call the register function from `SetupRouter` in `routers/router.go`.

Handlers receive `*gin.Context`, which exposes request data (`c.Param`, `c.Query`,
`c.ShouldBindJSON`), the client IP (`c.ClientIP()`), and response helpers (`c.JSON`,
`c.String`, `c.Status`).

## Configuration (`configs/`)

### `configs/app.config.json` → `models.Config`

| JSON key         | Struct field   | Example value        | Meaning                                             |
|------------------|----------------|----------------------|-----------------------------------------------------|
| `chunkSize`      | `ChunkSize`    | `512`                | Size of document chunks                             |
| `metaData`       | `MetaData`     | `true`               | Store chunk metadata                                |
| `port`           | `Port`         | `8080`               | Service port                                        |
| `chunkOverlap`   | `ChunkOverlap` | `50`                 | Overlap between adjacent chunks                     |
| `dimension`      | `Dimension`    | `1024`               | Embedding vector dimension                          |
| `topK`           | `TopK`         | `8`                  | Number of retrieved chunks passed as context        |
| `scoreThreshold` | `ScoreThreshold` | `0.3`              | Minimum similarity score to keep a chunk            |
| `reranker`       | `Reranker`     | `"bge-reranker-v2-m3"` | Reranker model used to sort results               |
| `hybrid`         | `Hybrid`       | `true`               | Combine multiple ranking methods                    |
| `embeddingModel` | `EmbeddingModel` | `"bge-m3"`         | Embedding model (e.g. `bge-m3` for German, `nomic-embed-text` for English) |

### `configs/model.config.json` → `models.Model`

| JSON key          | Struct field     | Example value       | Meaning                                      |
|-------------------|------------------|---------------------|----------------------------------------------|
| `model`           | `ModelName`      | `"llama:3.2b"`      | Model name                                   |
| `host`            | `Host`           | `"localhost"`       | Model server host                            |
| `port`            | `Port`           | `11345`             | Model server port                            |
| `contextWindow`   | `ContextWindow`  | `32000`             | Maximum context length                       |
| `systemPrompt`    | `SystemPrompt`   | `""`                | System prompt prepended to conversations     |
| `temperature`     | `Temperature`    | `0.3`               | Sampling temperature                          |
| `maxTokenOutput`  | `MaxOutputTokens`| `25000`             | Maximum number of tokens to generate         |

The structs now carry `json` tags matching the config files, so
`json.Unmarshal` maps `model` → `ModelName` and `maxTokenOutput` → `MaxOutputTokens`
correctly. The config files are not loaded anywhere yet; add a loader when wiring
configuration up.

## Database Models (`models/app.model.go`)

GORM structs and the relationships between them:

1. **User** (`User`) – `UserId` primary key, `Username` unique index (`uidx_user_card`).
   Owns documents and chats via `UserId`.
2. **Document** (`Document`) – `DocumentId` PK, `DocumentName`, `FileType`, `UserId`
   (indexed), `Timestamp` (auto-created). A user's uploaded file.
3. **Chunk** (`Chunk`) – `ChunkId` PK, `DocumentId` (indexed), `ChunkIndex`, `Content`,
   `Embedding []float64` stored as pgvector `vector(1024)`, `Timestamp`.
   A parsed piece of a document.
4. **Chat** (`Chat`) – `ChatId` PK, `UserId` (indexed), `ChatName`, `ModelId` (indexed),
   `ConfigId` (indexed). A conversation using a chosen model and configuration.
5. **Request** (`Request`) – `RequestId` PK, `Request` text, `ChatId` (indexed),
   `Timestamp`. A user message in a chat.
6. **Response** (`Response`) – `ResponseId` PK, `Response` text, `RequestId` (unique
   index), `ChatID` (indexed), `Timestamp`. The model's reply to a request.
7. **ModelAi** (`ModelAi`) – `ModelId` PK, `ModelConfig` text. Stored AI model definition.
8. **Configuration** (`Configuration`) – `ConfigId` PK, `ConfigJson` text. Stored
   serialized configuration.

`db.CreateTables(logger *slog.Logger)` is the intended place for `AutoMigrate`/schema
creation; it currently only logs `"Creating Tables for DB"`. Note that `main.go` calls it
after `router.Run(":8080")`, which blocks until the server shuts down, so it is not reached
during normal startup.

## Parsers (`operations/parser/`)

`md.parser.go`, `pdf.parser.go`, and `json.parser.go` are empty `package parser`
stubs, intended to convert Markdown, PDF, and JSON documents into chunks for embedding.

## Logging

- Uses the standard library `log/slog` with `slog.NewJSONHandler`.
- Logs are written to `logs/log_<timestamp>.log`; Gin's default request logs go to
  stdout.
- Pass the `*slog.Logger` into routers and helpers so they log through the same logger.

## Common Development Commands

```bash
go run main.go          # Run the service (logs/ directory must exist)
go build ./...          # Compile all packages
go vet ./...            # Static checks
go test ./...           # Run tests (none exist yet)
go mod tidy             # Clean up go.mod / go.sum
curl http://localhost:8080/health   # Test the health endpoint
```