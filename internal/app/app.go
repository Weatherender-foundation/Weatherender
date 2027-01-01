// Package app wires configuration, logging, and the HTTP server.
package app

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net"
	"net/http"
	"os"

	"github.com/Weatherender-foundation/Weatherender/internal/config"
	"github.com/Weatherender-foundation/Weatherender/internal/httpapi"
	"github.com/gin-gonic/gin"
)

// Run loads configuration and runs the HTTP API server until ctx is canceled.
func Run(ctx context.Context) error {
	cfg, err := config.Load()
	if err != nil {
		return fmt.Errorf("load config: %w", err)
	}
	logger := slog.New(slog.NewJSONHandler(os.Stderr, &slog.HandlerOptions{
		Level: cfg.LogLevel,
	}))
	mode := gin.ReleaseMode
	if cfg.LogLevel == slog.LevelDebug {
		mode = gin.DebugMode
	}
	gin.SetMode(mode)
	router := httpapi.NewRouter()
	server := &http.Server{
		Addr:              cfg.HTTP.Addr,
		Handler:           router,
		ReadHeaderTimeout: cfg.HTTP.ReadHeaderTimeout,
		ReadTimeout:       cfg.HTTP.ReadTimeout,
		WriteTimeout:      cfg.HTTP.WriteTimeout,
		IdleTimeout:       cfg.HTTP.IdleTimeout,
	}
	var lc net.ListenConfig
	listener, err := lc.Listen(ctx, "tcp", server.Addr)
	if err != nil {
		return fmt.Errorf("listen %s: %w", cfg.HTTP.Addr, err)
	}

	serverDone := make(chan error, 1)
	go func() {
		serverDone <- server.Serve(listener)
	}()

	logger.Info("http server starting", "addr", listener.Addr().String())
	select {
	case serverErr := <-serverDone:
		if serverErr != nil && !errors.Is(serverErr, http.ErrServerClosed) {
			return fmt.Errorf("serve http: %w", serverErr)
		}
		return nil
	case <-ctx.Done():
		logger.Info("http server shutting down...")
		shutdownCtx, cancel := context.WithTimeout(context.Background(), cfg.HTTP.ShutdownTimeout)
		defer cancel()
		var shutdownErr error
		if err := server.Shutdown(shutdownCtx); err != nil {
			shutdownErr = fmt.Errorf("shutdown http server: %w", err)
			if closeErr := server.Close(); closeErr != nil {
				shutdownErr = errors.Join(shutdownErr, fmt.Errorf("close http server: %w", closeErr))
			}
		}
		serveErr := <-serverDone
		if serveErr != nil && !errors.Is(serveErr, http.ErrServerClosed) {
			serveErr = fmt.Errorf("serve http: %w", serveErr)
		} else {
			serveErr = nil
		}
		if err := errors.Join(shutdownErr, serveErr); err != nil {
			return err
		}
		logger.Info("http server stopped")
		return nil
	}
}
