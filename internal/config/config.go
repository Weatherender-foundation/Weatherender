// Package config loads the service configuration from the environment.
package config

import (
	"fmt"
	"log/slog"
	"os"
	"strings"
	"time"
)

const (
	defaultHTTPAddr          = ":8003"
	defaultReadHeaderTimeout = 5 * time.Second
	defaultReadTimeout       = 10 * time.Second
	defaultWriteTimeout      = 15 * time.Second
	defaultIdleTimeout       = 60 * time.Second
	defaultShutdownTimeout   = 10 * time.Second
)

// Config holds the service configuration.
type Config struct {
	HTTP     HTTPConfig
	LogLevel slog.Level
}

// HTTPConfig holds the HTTP server configuration.
type HTTPConfig struct {
	Addr              string
	ReadHeaderTimeout time.Duration
	ReadTimeout       time.Duration
	WriteTimeout      time.Duration
	IdleTimeout       time.Duration
	ShutdownTimeout   time.Duration
}

// Load reads configuration from the environment and validates it.
func Load() (Config, error) {
	httpCfg, err := loadHTTPConfig()
	if err != nil {
		return Config{}, err
	}

	logLevel, err := loadLogLevel()
	if err != nil {
		return Config{}, err
	}

	return Config{HTTP: httpCfg, LogLevel: logLevel}, nil
}

func loadHTTPConfig() (HTTPConfig, error) {
	cfg := HTTPConfig{
		Addr:              defaultHTTPAddr,
		ReadHeaderTimeout: defaultReadHeaderTimeout,
		ReadTimeout:       defaultReadTimeout,
		WriteTimeout:      defaultWriteTimeout,
		IdleTimeout:       defaultIdleTimeout,
		ShutdownTimeout:   defaultShutdownTimeout,
	}

	if addr := strings.TrimSpace(os.Getenv("GO_REST_PORT")); addr != "" {
		cfg.Addr = addr
	}

	durations := []struct {
		env      string
		fallback time.Duration
		target   *time.Duration
	}{
		{env: "HTTP_READ_HEADER_TIMEOUT", fallback: defaultReadHeaderTimeout, target: &cfg.ReadHeaderTimeout},
		{env: "HTTP_READ_TIMEOUT", fallback: defaultReadTimeout, target: &cfg.ReadTimeout},
		{env: "HTTP_WRITE_TIMEOUT", fallback: defaultWriteTimeout, target: &cfg.WriteTimeout},
		{env: "HTTP_IDLE_TIMEOUT", fallback: defaultIdleTimeout, target: &cfg.IdleTimeout},
		{env: "HTTP_SHUTDOWN_TIMEOUT", fallback: defaultShutdownTimeout, target: &cfg.ShutdownTimeout},
	}
	for _, d := range durations {
		value, err := positiveDuration(d.env, d.fallback)
		if err != nil {
			return HTTPConfig{}, err
		}
		*d.target = value
	}

	return cfg, nil
}

func positiveDuration(name string, fallback time.Duration) (time.Duration, error) {
	raw := os.Getenv(name)
	if raw == "" {
		return fallback, nil
	}

	value, err := time.ParseDuration(raw)
	if err != nil {
		return 0, fmt.Errorf("parse %s %q: %w", name, raw, err)
	}
	if value <= 0 {
		return 0, fmt.Errorf("parse %s %q: duration must be positive", name, raw)
	}

	return value, nil
}

func loadLogLevel() (slog.Level, error) {
	raw := os.Getenv("LOG_LEVEL")
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "", "info":
		return slog.LevelInfo, nil
	case "debug":
		return slog.LevelDebug, nil
	case "warn":
		return slog.LevelWarn, nil
	case "error":
		return slog.LevelError, nil
	default:
		return 0, fmt.Errorf("parse LOG_LEVEL: unknown level %q", raw)
	}
}
