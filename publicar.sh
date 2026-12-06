#!/bin/bash
# Publica la web en patuapps.es por FTP desde este Mac.
# Sube solo los archivos que han cambiado desde la última publicación
# y borra del servidor los que se han eliminado.
#
# Uso:  ./publicar.sh            publica los cambios
#       ./publicar.sh --prueba   enseña qué subiría, sin tocar nada
#       ./publicar.sh --todo     lo sube todo (por ejemplo, si el servidor se ha quedado raro)
#
# El usuario y la contraseña del FTP se guardan en el Llavero de macOS la primera vez.
# Para cambiarlos: Acceso a Llaveros → busca "ns70041.webempresa.eu" → bórralo y vuelve a publicar.

set -euo pipefail
cd "$(dirname "$0")"

SERVIDOR="ns70041.webempresa.eu"
CARPETA="${FTP_SERVER_DIR:-}"          # vacío: la cuenta FTP ya entra en la carpeta pública
REGISTRO=".publicado"                   # último commit publicado (no va a git)
PRIMERA="fcaeeaf2ad15f983c872935816f50b0e4da6c941"   # última publicación buena con GitHub Actions

MODO="${1:-}"

excluido() {
  case "$1" in
    .git*|*/.git*|*.DS_Store|*.icloud|.nojekyll|CLAUDE.md|README.md|publicar.sh|"$REGISTRO") return 0 ;;
  esac
  return 1
}

# --- Comprobaciones -------------------------------------------------------
if [ -n "$(git status --porcelain)" ]; then
  echo "⚠️  Hay cambios sin guardar en git. Solo se publica lo que está en un commit:"
  git status --short
  echo
fi

DESDE="$(cat "$REGISTRO" 2>/dev/null || echo "$PRIMERA")"
HASTA="$(git rev-parse HEAD)"

if [ "$MODO" = "--todo" ]; then
  SUBIR="$(git ls-files)"
  BORRAR=""
else
  if [ "$DESDE" = "$HASTA" ]; then echo "✅ No hay nada nuevo que publicar."; exit 0; fi
  SUBIR="$(git diff --name-only --diff-filter=ACMRT "$DESDE" "$HASTA")"
  BORRAR="$(git diff --name-only --diff-filter=D "$DESDE" "$HASTA")"
  # Al renombrar, el nombre antiguo también se borra
  BORRAR="$BORRAR"$'\n'"$(git diff --name-status --diff-filter=R "$DESDE" "$HASTA" | cut -f2)"
fi

LISTA_SUBIR=(); LISTA_BORRAR=()
while IFS= read -r f; do [ -n "$f" ] && ! excluido "$f" && LISTA_SUBIR+=("$f"); done <<< "$SUBIR"
while IFS= read -r f; do [ -n "$f" ] && ! excluido "$f" && LISTA_BORRAR+=("$f"); done <<< "$BORRAR"

echo "Publicar en https://patuapps.es"
echo "  Subir:  ${#LISTA_SUBIR[@]} archivo(s)"
echo "  Borrar: ${#LISTA_BORRAR[@]} archivo(s)"

if [ "$MODO" = "--prueba" ]; then
  [ ${#LISTA_SUBIR[@]} -gt 0 ] && printf '  ↑ %s\n' "${LISTA_SUBIR[@]}"
  [ ${#LISTA_BORRAR[@]} -gt 0 ] && printf '  ✕ %s\n' "${LISTA_BORRAR[@]}"
  exit 0
fi

# --- Credenciales (Llavero) -----------------------------------------------
USUARIO="$(security find-internet-password -s "$SERVIDOR" 2>/dev/null | awk -F'"' '/"acct"/{print $4}' || true)"
if [ -z "$USUARIO" ]; then
  read -r -p "Usuario FTP (p. ej. usuario@patuapps.es): " USUARIO
  read -r -s -p "Contraseña FTP: " CLAVE; echo
  security add-internet-password -s "$SERVIDOR" -a "$USUARIO" -r "ftps" -w "$CLAVE" -U
  echo "🔑 Guardado en el Llavero."
else
  CLAVE="$(security find-internet-password -s "$SERVIDOR" -a "$USUARIO" -w)"
fi

# Pasamos la clave a curl por un archivo temporal, para que no salga en la lista de procesos
NETRC="$(mktemp)"; trap 'rm -f "$NETRC"' EXIT
printf 'machine %s login %s password %s\n' "$SERVIDOR" "$USUARIO" "$CLAVE" > "$NETRC"
unset CLAVE

BASE="ftp://$SERVIDOR/${CARPETA}"
CURL=(curl --silent --show-error --fail --ssl-reqd --netrc-file "$NETRC" --ftp-create-dirs)

url() { printf '%s' "$1" | sed 's/ /%20/g'; }

# --- Probar la conexión ---------------------------------------------------
if ! "${CURL[@]}" --list-only "$BASE" > /dev/null; then
  echo "❌ No puedo entrar en el FTP. Revisa usuario y contraseña en el Llavero (busca $SERVIDOR)."
  exit 1
fi

# --- Subir y borrar -------------------------------------------------------
ERRORES=0
subir() {  # $1 archivo; reintenta con pausa y, si falla, enseña lo que contesta el servidor
  local f="$1" intento
  for intento in 1 2 3; do
    if "${CURL[@]}" -T "$f" "$BASE$(url "$f")" 2>/dev/null; then echo "  ↑ $f"; return 0; fi
    sleep $((intento * 2))
  done
  echo "  ❌ $f"
  "${CURL[@]}" -v -T "$f" "$BASE$(url "$f")" 2>&1 | grep -E '^< [45][0-9][0-9]' | sed 's/^< /     servidor: /' | tail -3 || true
  return 1
}
for f in "${LISTA_SUBIR[@]+"${LISTA_SUBIR[@]}"}"; do
  subir "$f" || ERRORES=$((ERRORES+1))
  sleep 0.5
done
for f in "${LISTA_BORRAR[@]+"${LISTA_BORRAR[@]}"}"; do
  if "${CURL[@]}" -Q "DELE ${CARPETA}$f" "ftp://$SERVIDOR/" -o /dev/null 2>/dev/null; then echo "  ✕ $f"; else echo "  (ya no estaba) $f"; fi
done

if [ "$ERRORES" -gt 0 ]; then
  echo "⚠️  $ERRORES archivo(s) no se han subido. Vuelve a ejecutar ./publicar.sh para reintentarlo."
  exit 1
fi

echo "$HASTA" > "$REGISTRO"
echo "✅ Publicado: https://patuapps.es"
