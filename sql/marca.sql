insert into public.platform_branding (id, app_name, accent_hex, accent_dark_hex, logo_path, logo_dark_path, favicon_path, seeded_from_env)
values (1, :'nombre', :'color', :'color', :'logo', :'logo', :'icono', false)
on conflict (id) do update set app_name = excluded.app_name, accent_hex = excluded.accent_hex,
  accent_dark_hex = excluded.accent_dark_hex, logo_path = excluded.logo_path, logo_dark_path = excluded.logo_dark_path,
  favicon_path = excluded.favicon_path, seeded_from_env = false, fallback_at = null, fallback_reason = null;

insert into public.platform_config (chave, valor) values ('APP_CUSTOM_CSS', :'claro'), ('APP_CUSTOM_CSS_DARK', :'oscuro')
on conflict (chave) do update set valor = excluded.valor, updated_at = now();
