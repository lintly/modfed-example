#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

free_ports() {
  local pids
  pids=$(lsof -tiTCP:3000,3001,3002 -sTCP:LISTEN 2>/dev/null || true)
  if [ -n "$pids" ]; then
    kill $pids 2>/dev/null || true
    sleep 0.5
  fi
}

cleanup() {
  echo ""
  echo "Stopping Module Federation demo servers..."
  local jobs_list
  jobs_list=$(jobs -p)
  if [ -n "$jobs_list" ]; then
    for pid in $jobs_list; do
      pkill -P "$pid" 2>/dev/null || true
      kill "$pid" 2>/dev/null || true
    done
  fi
  free_ports
}
trap cleanup EXIT INT TERM

free_ports

echo "Starting operator-app on http://localhost:3001 ..."
pnpm --dir "$ROOT_DIR/operator-app" dev &

echo "Starting diagnostics-app on http://localhost:3002 ..."
pnpm --dir "$ROOT_DIR/diagnostics-app" dev &

echo "Starting main-app on http://localhost:3000 ..."
pnpm --dir "$ROOT_DIR/main-app" dev &

wait
