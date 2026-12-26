Argar
=====

Argar is a RAG (Retrieval-Augmented Generation) system developed to help people get information from all kinds of places into one unified chat interface. Built with a focus on modularity, privacy, and local-first execution, Argar connects your internal knowledge bases, code repositories, and local documents into an intelligent search and review assistant. Implement Button to sync Filespace with Server. Adding a List of history of chats. Add adding button for adding new chats.

🏗️ Architecture & Tech Stack
Argar is designed as a containerized micro-architecture running entirely via Docker Compose for seamless local deployment and scaling:

- **Frontend:** React 19 + Vite + TypeScript – chat and filespace UI with a collapsible sidebar, responsive layout, and light/dark themes.
- **Backend API:** Go (Golang) with Gin – API routing, orchestration, and (planned) concurrent ingestion pipelines.
- **Vector Database:** PostgreSQL + pgvector – relational data meets vector embeddings for metadata filtering and hybrid search (full-text + vector).
- **LLM & Embeddings Backend:** Ollama – runs local models (e.g. `bge-m3` for embeddings, `llama3.2:3b` for generation), keeping data private.

🚀 Key Features
- **Unified Chat Interface:** Query across multiple data sources from a single conversational window.
- **Multi-Source Ingestion Pipeline (Planned):** Built-in connectors for GitHub repositories, GitLab wikis, and local filesystem documents.
- **Granular Metadata Tracking:** Tracks ingestion states, source types, and custom flags—such as whether a file/document has been marked as read or processed by the system.
- **Local-First & Private:** Leveraging Ollama means your source code and documentation never have to leave your local environment or private infrastructure.

📁 Repository Structure
```text
.
├── argar/                 # Go backend (Gin)
├── docker/
│   ├── db/                # PostgreSQL + pgvector
│   └── ai/                # Ollama
├── frontend/app/          # React + Vite + TypeScript frontend
└── docs/argar/            # Astro Starlight documentation site
```

📖 Documentation
The full documentation lives in `docs/argar` (Astro Starlight):

```bash
cd docs/argar
npm install
npm run dev      # http://localhost:4321
```

Key pages (also available in the running docs site):

- `docs/argar/src/content/docs/guides/getting-started.md` – project overview and setup
- `docs/argar/src/content/docs/guides/0.argar.md` – what is a RAG system?
- `docs/argar/src/content/docs/reference/go-backend.md` – Go backend, routes, config
- `docs/argar/src/content/docs/reference/database.md` – PostgreSQL schema and data model
- `docs/argar/src/content/docs/reference/docker.md` – Docker setup for DB and Ollama
- `docs/argar/src/content/docs/reference/frontend/` – React frontend overview, components, theming, and backend integration

🚀 Quick Start
```bash
# 1. PostgreSQL with pgvector
cd docker/db && docker compose up -d

# 2. Ollama
cd docker/ai && docker compose up -d
docker compose exec ollama ollama pull llama3.2:3b

# 3. Go backend (http://localhost:8080, GET /health)
cd argar && go mod tidy && go run main.go

# 4. Frontend (http://localhost:5173)
cd frontend/app && npm install && npm run dev
```

⚠️ Current Status
This project is in an early stage. The backend exposes `GET /health` and defines config/GORM models; parsers, database table creation, and config endpoints are placeholders. The frontend provides chat and filespace views (Markdown/PDF upload with local state), a collapsible responsive sidebar, and light/dark themes; backend API calls are left as commented `TODO` blocks. The DB init script is currently not mounted correctly (see `docs/argar/src/content/docs/reference/docker.md`).
