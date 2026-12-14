#!/usr/bin/env bash
# Compila el portafolio y lo publica en el servidor (sale al instante en
# https://homelab.tail7257ae.ts.net/portafolio/). No toca juego/ ni descargas/ (el juego y sus zip se publican con ~/bin/publicar-juego.sh).
set -euo pipefail
cd "$(dirname "$0")"
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e NG_CLI_ANALYTICS=false -v "$PWD":/w -w /w node:22-alpine npx ng build
DEST=~/stacks/moneyback/portafolio
find "$DEST" -mindepth 1 -maxdepth 1 ! -name juego ! -name descargas -exec rm -rf {} +
cp -r dist/portafolio/browser/. "$DEST"/
echo "Publicado."
