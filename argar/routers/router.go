package routers

import (
	"github.com/gin-gonic/gin"
	"log/slog"
	"argar/operations/upload"
)

func SetupRouter(logger *slog.Logger) *gin.Engine {
	router := gin.Default()
	router.MaxMultipartMemory = 8 << 20 // Keeping max upload to a maximum of 8Mib

	// Register health check route
	registerHealthRouter(router,logger)
	// Uploading File to server
	upload.PostUploadFile(router,logger)
	

	return router
}