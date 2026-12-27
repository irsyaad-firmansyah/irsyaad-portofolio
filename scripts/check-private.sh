#!/usr/bin/env bash
# Mencari istilah internal di hasil build dan di file yang akan masuk git.
# Pakai: bash scripts/check-private.sh [folder-build]
set -euo pipefail
cd "$(dirname "$0")/.."

terms=".private-terms"
build="${1:-dist}"

if [[ ! -f "$terms" ]]; then
  echo "File $terms tidak ada, pemeriksaan tidak bisa dijalankan." >&2
  exit 2
fi
if [[ ! -d "$build" ]]; then
  echo "Folder $build tidak ada. Jalankan npm run build dulu." >&2
  exit 2
fi

patterns="$(mktemp)"
trap 'rm -f "$patterns"' EXIT
tr -d '\r' < "$terms" | grep -vE '^[[:space:]]*(#|$)' > "$patterns" || true
if [[ ! -s "$patterns" ]]; then
  echo "File $terms kosong." >&2
  exit 2
fi

targets=("$build")
for path in content src public docs scripts .claude .github README.md AGENTS.md CLAUDE.md; do
  [[ -e "$path" ]] && targets+=("$path")
done

# -a: file biner seperti PDF ikut dibaca, tapi teks terkompresi tidak terdeteksi.
if grep -rnaiFl -f "$patterns" -- "${targets[@]}"; then
  echo "Ada istilah internal di file di atas." >&2
  exit 1
fi
echo "Aman: tidak ada istilah internal."
