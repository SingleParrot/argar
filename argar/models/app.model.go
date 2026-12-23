package models

// 1. User
type User struct {
	UserId int `gorm:"primaryKey"`
	Username string `gorm:"uniqueIndex:uidx_user_card"` // unique constraint 
}

// 2. Document
type Document struct {
}

// 3. Chunk
type Chunk struct {
}

// 4. Chat
type Chat struct {
}

// 5. Request
type Request struct {
}

// 6. Response
type Response struct {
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
