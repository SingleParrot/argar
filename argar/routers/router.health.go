package routers

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"log/slog"
)

func registerHealthRouter(router *gin.Engine, logger *slog.Logger) {
    router.GET("/health", func(c *gin.Context) {
        text := "Client searched for health of Server. Client IP: " + c.ClientIP()
        logger.Info(text)
        c.JSON(http.StatusOK, gin.H{
            "message": "Go Argar Service is healthy!",
        })
    })
}   
	
