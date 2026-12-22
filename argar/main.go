package main

import (
	"argar/routers"
	"fmt"
)

func main () {

	router := routers.SetupRouter()
	router.Run(":8080")
	fmt.Println("Go Argar Service has been started...")
}
