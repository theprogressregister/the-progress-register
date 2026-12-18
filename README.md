# The Progress Register

Registro diario de avances en IA, ciencia y tecnología, en inglés y español.
Web estática (Astro), sin servidor ni base de datos. Las reglas editoriales están en [CLAUDE.md](CLAUDE.md).

## Poner en marcha

Hace falta **Node 22**. Si el `node` del sistema es más antiguo, cualquier orden se puede
lanzar con el envoltorio del proyecto:

```bash
./scripts/with-node.sh npm install
./scripts/with-node.sh npm run dev
```

| Orden | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local en http://localhost:4321 |
| `npm run build` | Construye la web en `dist/` |
| `npm run check` | Comprueba el contenido (idiomas, cifras, enlaces, repeticiones) |
| `npm run check -- --no-links` | Igual, sin tocar la red |
| `npm run new -- <id>` | Crea el esqueleto de una noticia |
| `npm run social` | Enseña lo que se anunciaría en X y Bluesky, sin publicar |
| `npm run social -- --ids <id> --post` | Lo publica de verdad (hacen falta las claves) |

## Qué hay dentro

```
src/content/events/<id>/   una carpeta por noticia: data.json, en.md, es.md
src/data/                  medidas, correcciones generales y textos del método
src/lib/                   reloj, formato, esquema y comprobaciones (JS puro, sin compilar)
src/components/            el diseño, portado del prototipo
scripts/check.mjs          el comando de comprobación
```

## Direcciones

| Dirección | Qué es |
| --- | --- |
| `/` · `/es/` | Portada en cada idioma |
| `/events/<id>` · `/es/events/<id>` | Ficha permanente |
| `/rss.xml` · `/es/rss.xml` | RSS |
| `/events.json` | Todo el registro en JSON (CC BY 4.0) |
| `/embed/clock` | Reloj mínimo para insertar en otras webs |
| `/og/<idioma>/<id>.png` | Imagen social de 1200 × 630 |
| `/sitemap-index.xml` | Mapa del sitio |

## Publicación

GitHub Actions comprueba cada propuesta y publica en Cloudflare Pages al fusionarla en `main`.
Hacen falta dos secretos del repositorio, `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`,
y una variable `SITE_URL` con la dirección definitiva.

Después del despliegue, el mismo workflow anuncia en X y en Bluesky **solo las fichas que
añade esa fusión**, en un hilo de dos mensajes: el inglés y el español colgando de él. Si
faltan las claves de una red, se la salta y lo dice; si una red falla, el despliegue ya está
hecho y no se toca. Las claves están en [docs/puesta-en-marcha.md](docs/puesta-en-marcha.md).
