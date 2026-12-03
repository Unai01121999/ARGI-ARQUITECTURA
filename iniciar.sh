#!/usr/bin/env bash
# Arranca la web en http://localhost:3000 (macOS / Linux):  ./iniciar.sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || { echo "Falta Node.js. Instálalo desde https://nodejs.org (versión LTS)."; exit 1; }
[ -d node_modules ] || { echo "Instalando dependencias (solo la primera vez)..."; npm install || exit 1; }
( sleep 4; (command -v open >/dev/null && open http://localhost:3000) || (command -v xdg-open >/dev/null && xdg-open http://localhost:3000) ) >/dev/null 2>&1 &
npm run dev
