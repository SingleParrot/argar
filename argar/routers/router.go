package routers

import (
	"github.com/gin-gonic/gin"
)

func SetupRouter() *gin.Engine {
	router := gin.Default()

	// Register health check route
	registerHealthRouter(router)
	
	return router
}