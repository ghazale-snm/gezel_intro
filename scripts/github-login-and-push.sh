#!/usr/bin/env bash
set -euo pipefail

export PATH="${HOME}/.local/bin:${PATH}"

if ! command -v gh >/dev/null 2>&1; then
  echo "gh not found. Install from https://cli.github.com or run:"
  echo "  mkdir -p ~/.local/bin && curl -sL ... (see GitHub cli releases)"
  exit 1
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Using: $(gh --version | head -1)"
echo ""

if ! gh auth status -h github.com >/dev/null 2>&1; then
  echo "Starting browser login for GitHub (HTTPS)..."
  gh auth login -h github.com -p https -w
fi

gh auth setup-git

echo ""
echo "Pushing to origin main..."
git push -u origin main
echo "Done."
