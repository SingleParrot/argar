package db

import (
	"log/slog"
	"os"
	"github.com/joho/godotenv"
) 

func GetConnectionString (logger *slog.Logger) string {
	_ = godotenv.Load("../.env")

	dbUrl := os.Getenv("DB_URL")
	if dbUrl == "" {
		logger.Error("Connection String could not be read from file.")
	}
	return dbUrl
}