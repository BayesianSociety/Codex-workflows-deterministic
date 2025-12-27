#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-4000}"
BASE_URL="${BASE_URL:-http://localhost:${PORT}}"

check_get() {
  local path="$1"
  local expected="$2"
  local status
  status="$(curl -s -o /dev/null -w "%{http_code}" "${BASE_URL}${path}")"
  if [[ "$status" != "$expected" ]]; then
    echo "FAIL: ${path} expected ${expected} got ${status}" >&2
    exit 1
  fi
  echo "PASS: ${path} -> ${status}"
}

check_post_score() {
  local payload='{"name":"Tester","score":7}'
  local status
  status="$(curl -s -o /dev/null -w "%{http_code}" -H 'Content-Type: application/json' -d "$payload" "${BASE_URL}/scores")"
  if [[ "$status" != "200" && "$status" != "201" ]]; then
    echo "FAIL: POST /scores expected 200 or 201 got ${status}" >&2
    exit 1
  fi
  echo "PASS: POST /scores -> ${status}"
}

check_get "/health" "200"
check_get "/scores" "200"
check_post_score
