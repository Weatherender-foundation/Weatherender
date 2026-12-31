package config_test

import (
	"log/slog"
	"testing"
	"time"

	"github.com/Weatherender-foundation/Weatherender/internal/config"
)

func setEnv(t *testing.T, env map[string]string) {
	t.Helper()
	for _, name := range []string{
		"GO_REST_PORT",
		"LOG_LEVEL",
		"HTTP_READ_HEADER_TIMEOUT",
		"HTTP_READ_TIMEOUT",
		"HTTP_WRITE_TIMEOUT",
		"HTTP_IDLE_TIMEOUT",
		"HTTP_SHUTDOWN_TIMEOUT",
	} {
		t.Setenv(name, env[name])
	}
}

func defaults() config.Config {
	return config.Config{
		HTTP: config.HTTPConfig{
			Addr:              ":8003",
			ReadHeaderTimeout: 5 * time.Second,
			ReadTimeout:       10 * time.Second,
			WriteTimeout:      15 * time.Second,
			IdleTimeout:       60 * time.Second,
			ShutdownTimeout:   10 * time.Second,
		},
		LogLevel: slog.LevelInfo,
	}
}

func TestLoadDefaults(t *testing.T) {
	setEnv(t, nil)

	got, err := config.Load()
	if err != nil {
		t.Fatalf("Load() error = %v", err)
	}

	if want := defaults(); got != want {
		t.Errorf("Load() = %+v, want %+v", got, want)
	}
}

func TestLoadFromEnv(t *testing.T) {
	debugConfig := defaults()
	debugConfig.LogLevel = slog.LevelDebug

	tests := []struct {
		name string
		env  map[string]string
		want config.Config
	}{
		{
			name: "custom values",
			env: map[string]string{
				"GO_REST_PORT":             "127.0.0.1:9000",
				"HTTP_READ_HEADER_TIMEOUT": "1s",
				"HTTP_READ_TIMEOUT":        "2s",
				"HTTP_WRITE_TIMEOUT":       "3s",
				"HTTP_IDLE_TIMEOUT":        "4s",
				"HTTP_SHUTDOWN_TIMEOUT":    "5s",
				"LOG_LEVEL":                "debug",
			},
			want: config.Config{
				HTTP: config.HTTPConfig{
					Addr:              "127.0.0.1:9000",
					ReadHeaderTimeout: time.Second,
					ReadTimeout:       2 * time.Second,
					WriteTimeout:      3 * time.Second,
					IdleTimeout:       4 * time.Second,
					ShutdownTimeout:   5 * time.Second,
				},
				LogLevel: slog.LevelDebug,
			},
		},
		{
			name: "uppercase log level",
			env:  map[string]string{"LOG_LEVEL": "INFO"},
			want: defaults(),
		},
		{
			name: "trimmed log level",
			env:  map[string]string{"LOG_LEVEL": "  Debug  "},
			want: debugConfig,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			setEnv(t, tt.env)

			got, err := config.Load()
			if err != nil {
				t.Fatalf("Load() error = %v", err)
			}
			if got != tt.want {
				t.Errorf("Load() = %+v, want %+v", got, tt.want)
			}
		})
	}
}

func TestLoadRejectsInvalidTimeout(t *testing.T) {
	for _, name := range []string{
		"HTTP_READ_HEADER_TIMEOUT",
		"HTTP_READ_TIMEOUT",
		"HTTP_WRITE_TIMEOUT",
		"HTTP_IDLE_TIMEOUT",
		"HTTP_SHUTDOWN_TIMEOUT",
	} {
		for _, raw := range []string{"10", "0s", "-1s"} {
			t.Run(name+"/"+raw, func(t *testing.T) {
				setEnv(t, map[string]string{name: raw})

				if _, err := config.Load(); err == nil {
					t.Fatal("Load() error = nil, want error")
				}
			})
		}
	}
}

func TestLoadRejectsUnknownLogLevel(t *testing.T) {
	setEnv(t, map[string]string{"LOG_LEVEL": "verbose"})

	if _, err := config.Load(); err == nil {
		t.Fatal("Load() error = nil, want error")
	}
}
