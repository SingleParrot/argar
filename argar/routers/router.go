package routers

import (
	"github.com/gin-gonic/gin"
	"log/slog"
)

func SetupRouter(logger *slog.Logger) *gin.Engine {
	router := gin.Default()

	// Register health check route
	registerHealthRouter(router,logger)
	
	return router
}