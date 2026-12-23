package models

import (
	"time"
)

// 1. User
type User struct {
	UserId int `gorm:"primaryKey"`
	Username string `gorm:"uniqueIndex:uidx_user_card"` // unique constraint 
}

// 2. Document
type Document struct {
	DocumentId int `gorm:"primaryKey"`
	DocumentName string
	FileType string
	UserId int `gorm:"index"`
	Timestamp time.Time `gorm:"autoCreateTime"`
}

// 3. Chunk
type Chunk struct {
	ChunkId     int       `gorm:"primaryKey"`
    DocumentId  int       `gorm:"index"`
    ChunkIndex  int
    Content     string
    Embedding   []float64 `gorm:"type:vector(1024)"` // pgvector
    Timestamp   time.Time `gorm:"autoCreateTime"`
}

// 4. Chat
type Chat struct {
	ChatId int `gorm:"primaryKey"`
	UserId int `gorm:"index"`
	ChatName string 
	ModelId int `gorm:"index"`
	ConfigId int `gorm:"index"`
}

// 5. Request
type Request struct {
	RequestId int       `gorm:"primaryKey"`
    Request   string
    ChatId    int       `gorm:"index"`
    Timestamp time.Time `gorm:"autoCreateTime"`
}

// 6. Response
type Response struct {
	ResponseId int       `gorm:"primaryKey"`
    Response   string
    RequestId  int       `gorm:"uniqueIndex"`
    ChatID     int       `gorm:"index"`
    Timestamp  time.Time `gorm:"autoCreateTime"`
}

// 7. Model
type ModelAi struct {
	ModelId     int    `gorm:"primaryKey"`
	ModelConfig string `gorm:"type:text"`
}

// 8. Config
type Configuration struct {
	ConfigId   int    `gorm:"primaryKey"`
	ConfigJson string `gorm:"type:text"`
}
