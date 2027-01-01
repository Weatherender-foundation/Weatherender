package httpapi_test

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/Weatherender-foundation/Weatherender/internal/httpapi"
	"github.com/gin-gonic/gin"
)

func TestNewRouterHealthz(t *testing.T) {
	gin.SetMode(gin.TestMode)
	router := httpapi.NewRouter()
	req := httptest.NewRequest(http.MethodGet, "/healthz", http.NoBody)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want %d", rec.Code, http.StatusOK)
	}
	contentType := rec.Header().Get("Content-Type")
	if !strings.HasPrefix(contentType, "application/json") {
		t.Fatalf("Content-Type = %q, want application/json prefix", contentType)
	}
	if rec.Body.String() != `{"status":"ok"}` {
		t.Fatalf("body = %q, want %q", rec.Body.String(), `{"status":"ok"}`)
	}
}

func TestNewRouterUnknownRoute(t *testing.T) {
	gin.SetMode(gin.TestMode)
	router := httpapi.NewRouter()
	req := httptest.NewRequest(http.MethodGet, "/unknownEndpoint", http.NoBody)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusNotFound {
		t.Fatalf("status = %d, want %d", rec.Code, http.StatusNotFound)
	}
}
