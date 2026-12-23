package models

// Model for the Application
type Config struct {
	// Chunking and more about app
	ChunkSize int
	MetaData bool
	Port     int
	ChunkOverlap int
	Dimension int
	// Retrieval
	TopK int // how much context. The top 8 documents for instance entries you have found
	ScoreThreshold float64 // filter that throws everything away that is over the limit
	Reranker string // sorting by topk bge-reranker-v2-m3
	Hybrid bool // ranking all chunks or not
	//Embedding
	EmbeddingModel string // bge-m3 German and nomic-embed-text english. The more smaller the distance of the change than better.
}

// Model for the AI Modell
type Model struct {
	ModelName string
	Host string
	Port int
	ContextWindow int
	SystemPrompt string
	Temperature    float64 // tempreature controls the output from the model which chooses us the next token
    MaxOutputTokens int
}