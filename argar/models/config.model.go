package models

type Config struct {
	Chunking string
	MetaData bool
	Port     int
}

type Model struct {
	ModelName string
	Host string
	Port int
}