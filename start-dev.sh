#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 is required."
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required."
  exit 1
fi

if [ ! -f "$ROOT_DIR/backend/.env" ]; then
  cp "$ROOT_DIR/backend/.env.example" "$ROOT_DIR/backend/.env"
fi

if [ ! -f "$ROOT_DIR/ml-service/.env" ]; then
  cp "$ROOT_DIR/ml-service/.env.example" "$ROOT_DIR/ml-service/.env"
fi

if [ ! -f "$ROOT_DIR/frontend/.env" ]; then
  cp "$ROOT_DIR/frontend/.env.example" "$ROOT_DIR/frontend/.env"
fi

cleanup() {
  echo "\nStopping services..."
  jobs -p | xargs -r kill || true
}
trap cleanup EXIT INT TERM

echo "Starting PlacementSafe AI ML service on :8001"
(
  cd "$ROOT_DIR/ml-service"
  python3 -m pip install -r requirements.txt
  python3 -m uvicorn app.main:app --host 0.0.0.0 --port 8001
) &

sleep 5

echo "Starting PlacementSafe AI backend on :8000"
(
  cd "$ROOT_DIR/backend"
  python3 -m pip install -r requirements.txt
  python3 -m uvicorn app.main:app --host 0.0.0.0 --port 8000
) &

sleep 5

echo "Starting frontend on :5173"
cd "$ROOT_DIR/frontend"
npm install
npm run dev -- --host 0.0.0.0
