package main

import (
	"argar/routers"
	"fmt"
	"log/slog"
	"os"
	"path/filepath"
	"time"
	"argar/db"
)

func main () {
	// Logger synthax
	timestamp := time.Now()
	filename := "log_" + timestamp.Format("2006-01-02_150405") + ".log"
	path := filepath.Join("logs",filename)
	file,err := os.OpenFile(path,os.O_CREATE|os.O_WRONLY|os.O_APPEND,0644) // octal
	
	if err != nil {
		panic(err)
	}
	
	// defer can only be run in the function it was declared
	defer file.Close() // defer closes a ressource after it ends in the function

	logger := slog.New(slog.NewJSONHandler(file, &slog.HandlerOptions{
		Level: slog.LevelDebug,
	}))

	logger.Info("Gin API has been started on Port 8080.")
	
	//Setup
	db.CreateTables(logger)

	
	router := routers.SetupRouter(logger)
	router.Run(":8080")
	fmt.Println("Go Argar Service has been started...")
}
	