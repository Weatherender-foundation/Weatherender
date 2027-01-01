//go:build integration

package app_test

import (
	"context"
	"io"
	"net"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/Weatherender-foundation/Weatherender/internal/app"
)

func TestRunServesHealthzAndShutsDown(t *testing.T) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen free port: %v", err)
	}
	addr := ln.Addr().String()
	if err := ln.Close(); err != nil {
		t.Fatalf("close temp listener: %v", err)
	}

	t.Setenv("GO_REST_PORT", addr)
	t.Setenv("LOG_LEVEL", "error")
	for _, name := range []string{
		"HTTP_READ_HEADER_TIMEOUT",
		"HTTP_READ_TIMEOUT",
		"HTTP_WRITE_TIMEOUT",
		"HTTP_IDLE_TIMEOUT",
		"HTTP_SHUTDOWN_TIMEOUT",
	} {
		t.Setenv(name, "")
	}
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	done := make(chan error, 1)
	go func() {
		done <- app.Run(ctx)
	}()

	client := http.Client{Timeout: time.Second}
	deadline := time.Now().Add(5 * time.Second)
	url := "http://" + addr + "/healthz"

	for {
		resp, err := client.Get(url)
		if err == nil {
			body, readErr := io.ReadAll(resp.Body)
			resp.Body.Close()
			if readErr != nil {
				t.Fatalf("error while reading response: %v", readErr)
			}
			if resp.StatusCode != http.StatusOK {
				t.Fatalf("response status code '%d' is not http.StatusOK", resp.StatusCode)
			}
			if string(body) != `{"status":"ok"}` {
				t.Fatalf("body is not 'ok': %s", body)
			}
			break
		}
		if time.Now().After(deadline) {
			t.Fatalf("timeout waiting for server to start: %v", err)
		}
		time.Sleep(20 * time.Millisecond)
	}
	cancel()
	select {
	case err := <-done:
		if err != nil {
			t.Fatalf("Run returned error: %v", err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("timeout waiting for Run to return")
	}
}

func TestRunReturnsErrorWhenPortIsBusy(t *testing.T) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("listen busy port: %v", err)
	}
	t.Cleanup(func() {
		if err := ln.Close(); err != nil {
			t.Errorf("close busy listener: %v", err)
		}
	})

	t.Setenv("GO_REST_PORT", ln.Addr().String())
	t.Setenv("LOG_LEVEL", "error")
	for _, name := range []string{
		"HTTP_READ_HEADER_TIMEOUT",
		"HTTP_READ_TIMEOUT",
		"HTTP_WRITE_TIMEOUT",
		"HTTP_IDLE_TIMEOUT",
		"HTTP_SHUTDOWN_TIMEOUT",
	} {
		t.Setenv(name, "")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	err = app.Run(ctx)
	if err == nil {
		t.Fatal("Run() error = nil, want listen error")
	}
	if !strings.Contains(err.Error(), "listen") {
		t.Fatalf("Run() error = %v, want listen error", err)
	}
}
