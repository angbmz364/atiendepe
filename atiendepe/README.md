# AtiendePeru

Personalización de [DeskcommCRM](https://github.com/melgarafael/DeskcommCRM) (MIT, Rafael Melgaço) sin modificar su código.

| Ruta | Contenido |
|---|---|
| `marca/` | Nombre, color, logo, icono y CSS de los temas claro y oscuro |
| `ia/` | Instrucciones base de la IA en español |
| `sql/` | Cambios en la base de datos: textos, moneda, IA y marca |
| `original/` | Valores de fábrica, para comparar o volver atrás |
| `docs/pendientes-fork.md` | Textos que exigen cambiar el código |
| `aplicar.sh` | Aplica todo; se puede repetir sin duplicar nada |

## Aplicar un cambio

```bash
rsync -a --no-owner --no-group ./ root@SERVIDOR:/opt/atiendepe/
ssh root@SERVIDOR /opt/atiendepe/aplicar.sh
```

## Actualizar a una versión nueva del CRM

No usar el botón de actualizar de la pantalla: instala las imágenes oficiales, sin traducciones. El agente que lo ejecuta (`agent.sh`, en el crontab) está desactivado en el servidor.

1. En el fork: `git fetch upstream --tags`, `git merge vX.Y.Z` en la rama `atiendepe` y subir.
2. Buscar textos nuevos con `pnpm exec tsx atiendepe/herramientas/textos-sin-espanol.ts` y completar `traducciones.tsv`.
3. En el servidor, compilar `Dockerfile` (con `--build-arg NODE_HEAP_MB=8192`) y `Dockerfile.worker` como `atiendepe/app:X.Y.Z` y `atiendepe/worker:X.Y.Z`, ambos con `--build-arg APP_VERSION=X.Y.Z`.
4. `bash hostgator-setup-kit/update.sh --to vX.Y.Z` (hace copia de seguridad y migra la base).
5. Poner `APP_IMAGE` y `WORKER_IMAGE` de `.env` en las imágenes propias, `docker compose ... up -d app worker` y ejecutar `aplicar.sh`.

`aplicar.sh` manda sobre lo que se cambie en `/admin/marca`: los cambios de marca se hacen en `marca/`.

Este repositorio no guarda los datos de los clientes ni las claves. No sustituye a la copia de seguridad de la base de datos.
