#!/usr/bin/env bash
# Compila el portafolio y lo publica en dos lugares:
#   1. el servidor: https://homelab.tail7257ae.ts.net/portafolio/ (al instante; no toca juego/ ni descargas/,
#      que se publican con ~/bin/publicar-juego.sh);
#   2. GitHub Pages: https://jesu0809.github.io/ (si ya está conectada la llave de GitHub del servidor).
#      Ese no depende de la luz ni del internet de la casa.
set -euo pipefail
cd "$(dirname "$0")"
ng() { docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e NG_CLI_ANALYTICS=false -v "$PWD":/w -w /w node:22-alpine npx ng build "$@"; }

ng
DEST=~/stacks/moneyback/portafolio
find "$DEST" -mindepth 1 -maxdepth 1 ! -name juego ! -name descargas -exec rm -rf {} +
cp -r dist/portafolio/browser/. "$DEST"/
echo "Publicado en el servidor."

PAGES=~/proyectos/jesu0809.github.io
if [ -d "$PAGES/.git" ] && { ssh -o BatchMode=yes -T git@github.com 2>&1 || true; } | grep -q "successfully authenticated"; then
  ng --base-href / --output-path dist-pages
  find "$PAGES" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
  cp -r dist-pages/browser/. "$PAGES"/
  cp "$PAGES/index.html" "$PAGES/404.html"   # rutas directas no dan 404 en Pages
  touch "$PAGES/.nojekyll"
  cd "$PAGES"
  git add -A
  git diff --cached --quiet || git -c user.name="Jesus Nuncira" -c user.email="Jesu0809@users.noreply.github.com" commit -q -m "Portafolio $(date '+%F %H:%M')"
  # Se empuja siempre: si una vez falló (p. ej. el repo aún no existía), el commit quedó aquí sin subir.
  git push -q origin main && echo "Publicado en https://jesu0809.github.io/ (tarda 1-2 minutos en verse)."
else
  echo "(GitHub Pages: todavía sin conectar; ver ~/bin/conectar-github.sh)"
fi
