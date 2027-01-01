// Package httpapi provides the HTTP API router.
package httpapi

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type healthResponse struct {
	Status string `json:"status"`
}

// NewRouter builds the HTTP API router.
func NewRouter() *gin.Engine {
	router := gin.New()
	router.GET("/healthz", healthz)
	return router
}

func healthz(c *gin.Context) {
	c.JSON(http.StatusOK, healthResponse{Status: "ok"})
}
