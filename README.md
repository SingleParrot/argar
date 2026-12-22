Argar
Argar is a RAG (Retrieval-Augmented Generation) system developed to help people get information from all kinds of places into one unified chat interface. Built with a focus on modularity, privacy, and local-first execution, Argar connects your internal knowledge bases, code repositories, and local documents into an intelligent search and review assistant.

🏗️ Architecture & Tech Stack
Argar is designed as a containerized micro-architecture running entirely via Docker Compose for seamless local deployment and scaling:

Frontend: React – A clean, responsive chat and management interface.

Backend API: Go (Golang) – High-performance, concurrent ingestion pipelines, API routing, and orchestration.

Vector Database: PostgreSQL + pgvector – Relational data meets high-performance vector embeddings, enabling rich metadata filtering and hybrid search (full-text + vector).

LLM & Embeddings Backend: Ollama – Runs local models (e.g., nomic-embed-text for embeddings and llama3 or codellama for generation) ensuring data privacy.

🚀 Key Features
Unified Chat Interface: Query across multiple data sources from a single conversational window.

Multi-Source Ingestion Pipeline (Planned): Built-in connectors for GitHub repositories, GitLab wikis, and local filesystem documents.

Granular Metadata Tracking: Tracks ingestion states, source types, and custom flags—such as whether a file/document has been marked as read or processed by the system.

Local-First & Private: Leveraging Ollama means your source code and documentation never have to leave your local environment or private infrastructure.