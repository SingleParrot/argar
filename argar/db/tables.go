package db

import (
	"argar/models"
	"log"
	"log/slog"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func CreateTables(logger *slog.Logger) {
	logger.Info("Creating Tables for DB")

	// Creating Tables
	connstring := "host=localhost user=argar database=argar password=argar port=5432 sslmode=disable"
	db, err := gorm.Open(postgres.Open(connstring), &gorm.Config{})
	// Logging if error happens
	if err != nil {
		log.Fatal(err)
	}

	// Create Tables
	db.AutoMigrate(&models.User{})
	db.AutoMigrate(&models.Document{})
	db.AutoMigrate(&models.ModelAi{})
	db.AutoMigrate(&models.Chat{})
	db.AutoMigrate(&models.Chunk{})
	db.AutoMigrate(&models.Request{})
	db.AutoMigrate(&models.Response{})
	db.AutoMigrate(&models.Configuration{})
}
