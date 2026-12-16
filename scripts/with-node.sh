#!/usr/bin/env bash
# Ejecuta cualquier orden con el Node 22 del proyecto por delante del PATH.
# El Node del sistema es la 18 y Astro necesita la 22.
set -euo pipefail
NODE_DIR="${NODE_DIR:-$HOME/.local/opt/node22/bin}"
if [ ! -x "$NODE_DIR/node" ]; then
  echo "No encuentro Node 22 en $NODE_DIR" >&2
  exit 1
fi
export PATH="$NODE_DIR:$PATH"
cd "$(dirname "$0")/.."
exec "$@"
