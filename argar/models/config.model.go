package models

// Model for the Application
type Config struct {
	// Chunking and more about app
	ChunkSize    int  `json:"chunkSize"`
	MetaData     bool `json:"metaData"`
	Port         int  `json:"port"`
	ChunkOverlap int  `json:"chunkOverlap"`
	Dimension    int  `json:"dimension"`
	// Retrieval
	TopK           int     `json:"topK"`           // how much context. The top 8 documents for instance entries you have found
	ScoreThreshold float64 `json:"scoreThreshold"` // filter that throws everything away that is over the limit
	Reranker       string  `json:"reranker"`       // sorting by topk bge-reranker-v2-m3
	Hybrid         bool    `json:"hybrid"`         // ranking all chunks or not
	//Embedding
	EmbeddingModel string `json:"embeddingModel"` // bge-m3 German and nomic-embed-text english. The more smaller the distance of the change than better.
}

// Model for the AI Modell
type Model struct {
	ModelName       string  `json:"model"`
	Host            string  `json:"host"`
	Port            int     `json:"port"`
	ContextWindow   int     `json:"contextWindow"`
	SystemPrompt    string  `json:"systemPrompt"`
	Temperature     float64 `json:"temperature"` // tempreature controls the output from the model which chooses us the next token
	MaxOutputTokens int     `json:"maxTokenOutput"`
}
