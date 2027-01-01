package main

import (
	"context"
	"log/slog"
	"os"
	"os/signal"
	"syscall"

	"github.com/Weatherender-foundation/Weatherender/internal/app"
)

func run(ctx context.Context) error {
	return app.Run(ctx)
}

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	logger := slog.New(slog.NewJSONHandler(os.Stderr, nil))
	err := run(ctx)
	stop()
	if err != nil {
		logger.Error("error while running application", "error", err)
		os.Exit(1)
	}
}
