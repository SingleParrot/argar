package upload

import (
	"log/slog"
	"net/http"
	"os"
	"path/filepath"
	"github.com/gin-gonic/gin"
)

// Upload file and saving onto workspace
// Extension: Write
func PostUploadFile (router *gin.Engine, logger *slog.Logger) {
	router.POST("/upload/file",func (r *gin.Context) {
		logger.Info("New files have been uploaded to the server")
		file,err := r.FormFile("file") // file is from request body 	
		if err != nil {
			r.JSON(http.StatusBadRequest, gin.H{
				"status" : "error",
				"message" : "File could not be ",
			})
		}
		logger.Info(file.Filename)
		exists := FileExists(&file.Filename,&file.Size,logger)

		if exists == true {
			r.JSON(http.StatusBadRequest, gin.H{
				"status" : "error",
				"message" : "File can not be uploaded bacause it already exists",
			})
		}

		dst := filepath.Join("./data/",filepath.Base(file.Filename))
		r.SaveUploadedFile(file,dst)

		r.JSON(http.StatusOK, gin.H{
			"status" : "ok",
			"message" : "file has been uploaded successfully.",
		})
	})	
}

// View folder and find the file and determine if exists or not
func FileExists (filename *string,size *int64, logger *slog.Logger) bool {
	matches, _ := filepath.Glob("./data/" + *filename)

	for _,match := range matches {
		info,err := os.Stat(match)
		if err != nil {
			logger.Error("Error while finding out if this file existis or not upload File endpoint")
			return true
		}
		if match == *filename && info.Size() == *size {
			return true
		}
	}
	return false
}

// For every File that is lied into the filespace we must sync it if file is deleted we will delete if not than not
func DeleteFile () {
	
}

