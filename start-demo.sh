#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cleanup() {
  echo ""
  echo "Stopping Module Federation demo servers..."
  kill $(jobs -p) 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "Starting operator-app on http://localhost:3001 ..."
(cd "$ROOT_DIR/operator-app" && pnpm dev) &

echo "Starting diagnostics-app on http://localhost:3002 ..."
(cd "$ROOT_DIR/diagnostics-app" && pnpm dev) &

echo "Starting main-app on http://localhost:3000 ..."
(cd "$ROOT_DIR/main-app" && pnpm dev) &

wait
