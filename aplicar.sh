#!/usr/bin/env bash
# Aplica la personalización de AtiendePeru sobre una instalación oficial de DeskcommCRM.
# Se ejecuta en el servidor, como root, y otra vez después de cada actualización.
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
CRM="${CRM_DIR:-/opt/deskcommcrm}"
# shellcheck disable=SC1091
source "$AQUI/marca/marca.env"

BD="$(docker ps --filter "label=com.docker.compose.project=$(basename "$CRM")-supabase" --filter "label=com.docker.compose.service=db" --format '{{.Names}}')"
[ -n "$BD" ] || { echo "No encuentro la base de datos del CRM" >&2; exit 1; }
sql() { local f="$1"; shift; docker exec -i "$BD" psql -U postgres -v ON_ERROR_STOP=1 -q -1 "$@" -f - < "$AQUI/sql/$f"; }
valor() { sed -n "s/^$2=//p" "$1" | tail -1 | tr -d "\"'"; }

echo "Textos y moneda"; sql espanol.sql
echo "Instrucciones de la IA"
sql ia.sql -v plataforma="$(cat "$AQUI/ia/plataforma.md")" -v precio="$(cat "$AQUI/ia/objecao-preco.md")" -v citas="$(cat "$AQUI/ia/agendamento.md")"

echo "Marca"
PUERTO="$(valor "$CRM/.runtime/supabase/.env" API_GW_HTTP_PORT)"
LLAVE="$(valor "$CRM/.runtime/supabase/.env" SERVICE_ROLE_KEY)"
# El nombre sale del contenido: el mismo archivo siempre sube a la misma ruta
subir() {
  local h ruta
  h="$(sha256sum "$1" | cut -c1-32)"
  ruta="platform/${h:0:8}-${h:8:4}-${h:12:4}-${h:16:4}-${h:20:12}.png"
  printf 'header = "Authorization: Bearer %s"\nheader = "apikey: %s"\n' "$LLAVE" "$LLAVE" |
    curl -fsS -K - -o /dev/null -X POST -H 'Content-Type: image/png' -H 'x-upsert: true' \
      --data-binary "@$1" "http://127.0.0.1:${PUERTO:-8000}/storage/v1/object/brand-logos/$ruta"
  printf '%s' "$ruta"
}
LOGO="$(subir "$AQUI/marca/logo.png")"; ICONO="$(subir "$AQUI/marca/icono.png")"
sql marca.sql -v nombre="$MARCA_NOMBRE" -v color="$MARCA_COLOR" -v logo="$LOGO" -v icono="$ICONO" \
  -v claro="$(cat "$AQUI/marca/claro.css")" -v oscuro="$(cat "$AQUI/marca/oscuro.css")"

# El .env es la reserva de la marca; solo se recrea la app si algo cambió
antes="$(sha256sum "$CRM/.env")"
cd "$CRM"
# shellcheck disable=SC1091,SC2034
set +u; PROJECT_DIR="$CRM"; source hostgator-setup-kit/_common.sh
set_env_var .env APP_NAME "$MARCA_NOMBRE"
set_env_var .env APP_ACCENT_HEX "$MARCA_COLOR"
set_env_var .env APP_LOCALE es
set_env_var .env DESKCOMM_IDIOMA_CLI es
if [ "$antes" != "$(sha256sum "$CRM/.env")" ]; then load_env .env; dc up -d app worker; fi
# Sin sesión, el CRM sigue el idioma del navegador: nginx pide siempre español
NGX=/etc/nginx/sites-available/deskcomm.conf
if [ -f "$NGX" ] && ! grep -q 'Accept-Language' "$NGX"; then
  sed -i '/proxy_set_header Host \$host;/a\    proxy_set_header Accept-Language es;' "$NGX"
  nginx -t -q && systemctl reload nginx
fi
echo "Listo"
