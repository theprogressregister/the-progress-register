# Puesta en marcha

Lista de altas. Todas las cuentas se crean con **theprogressregister@gmail.com**,
nunca con el correo personal: así el proyecto se puede traspasar entero algún día.

Verificación en dos pasos con app (no SMS) en las cuatro.

## Orden

### 1. X — `@TheProgressReg`

Primero, porque es lo único que no se puede reservar: un dominio libre sigue libre
mañana, un apodo de X no.

- Nombre: `The Progress Register`
- Descripción: `The living record of human progress`
- Si está, coger también `@ProgressRegistr` como defensa.

### 2. GitHub — usuario `theprogressregister` ✔

Cuenta creada. Falta el repositorio:

- **Público**, llamado `the-progress-register`.
- **Vacío**: sin README, sin `.gitignore` y sin licencia, o el primer envío chocará.
- Rama por defecto `main`, la que GitHub propone. El workflow publica desde ahí y
  la rama local ya se llama igual.
- Público porque el plan gratuito solo permite exigir aprobaciones en repositorios públicos.

**Para que Claude pueda subir el trabajo** hace falta una llave SSH. Claude genera el par
en `~/.ssh` y Alfonso pega la mitad pública en *Settings → SSH and GPG keys → New SSH key*.
La mitad privada no sale del PC, no aparece en el chat y no entra en el repositorio.

**Y después, proteger `main`** en *Settings → Branches*: exigir una propuesta antes de
fusionar. Así ni Claude puede escribir en `main` aunque quiera, que es lo que pide la regla.

### 3. Cloudflare

Cuenta gratuita en `dash.cloudflare.com/sign-up`, y dentro tres cosas.

**El proyecto.** No hace falta crearlo a mano: el workflow lo crea en el primer
despliegue si no existe. Si se crea a mano, es *Workers & Pages* → *Create application* →
**Upload your static files**, llamado `the-progress-register`. Lo que **nunca** se usa es
*From Git repository*: conectado, Cloudflare construye el sitio por su cuenta y choca con
el workflow, que ya lo construye y lo sube con Wrangler.

**El `Account ID`.** Está en la dirección del panel: `dash.cloudflare.com/<account-id>`.
También aparece en la barra lateral de *Workers & Pages*.

**El token.** *My Profile → API Tokens* → *Create Token* → **Create Custom Token**, con
un solo permiso: *Account* → **Cloudflare Pages** → **Edit**. La plantilla «Edit Cloudflare
Workers» también suele valer, pero concede de más; el permiso de Pages es el mínimo que
hace falta. El token se enseña una sola vez.

### 4. Dominio

`theprogressregister.com` y `theprogressregister.org`, en **Cloudflare Registrar**:
vende a precio de coste, unos 10-11 $ al año cada uno, sin subida al renovar.

Hasta entonces la web vive en `the-progress-register.pages.dev` y todo funciona igual.

### 5. Bluesky — después del dominio

Se crea la cuenta y luego se cambia el identificador al propio dominio:
`@theprogressregister.com`. Mejor que cualquier apodo, y demuestra que la cuenta es la web.

## Qué se configura en GitHub

En *Settings → Secrets and variables → Actions*:

| Dónde | Nombre | Qué es |
| --- | --- | --- |
| Secrets | `CLOUDFLARE_API_TOKEN` | El token de Cloudflare con permiso sobre Pages. |
| Secrets | `CLOUDFLARE_ACCOUNT_ID` | El identificador de cuenta de Cloudflare. |
| Variables | `SITE_URL` | La dirección definitiva, con `https://` y sin barra final. |

Los dos secretos los pega Alfonso. Claude no los pide por el chat, no los guarda en
ningún archivo y no puede leerlos: por eso no puede publicar en redes por error.

Mientras `SITE_URL` no exista, la web se construye contra `the-progress-register.pages.dev`.
Al crearla, el siguiente despliegue ya usa el dominio en las direcciones canónicas,
en el mapa del sitio, en `robots.txt` y en las imágenes sociales.
