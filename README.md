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

## Después de actualizar el CRM

La actualización puede devolver algunos textos a su versión de fábrica. Vuelve a aplicar la personalización:

```bash
cd /opt/deskcommcrm && bash hostgator-setup-kit/update.sh
/opt/atiendepe/aplicar.sh
```

`aplicar.sh` manda sobre lo que se cambie en `/admin/marca`: los cambios de marca se hacen en `marca/`.

Este repositorio no guarda los datos de los clientes ni las claves. No sustituye a la copia de seguridad de la base de datos.
