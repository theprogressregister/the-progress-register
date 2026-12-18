# Puesta en marcha

Lista de altas. Todas las cuentas se crean con **theprogressregister@gmail.com**,
nunca con el correo personal: así el proyecto se puede traspasar entero algún día.

Verificación en dos pasos con app (no SMS) en las cuatro.

## Orden

### 1. X — `@ProgressRegistr` ✔

Cuenta creada el 18 de diciembre de 2026, con el nombre `The Progress Register`.

Se cogió el apodo de reserva. El primero del plan, **`@TheProgressReg`, seguía libre** ese
mismo día. X deja cambiar el apodo en *Settings → Your account → Account information →
Username* sin perder nada, y con la cuenta recién hecha no hay nada que perder. Decisión
pendiente de Alfonso: cambiarlo, o quedarse con el que hay.

- Descripción: `The living record of human progress`

**Para que la web pueda anunciarse sola** hacen falta cuatro claves de la API de X. Se sacan
en `developer.x.com`, con la cuenta del proyecto ya creada y la sesión iniciada:

1. Crear un proyecto y dentro una app. El plan gratuito llega de sobra: permite 500 mensajes
   al mes y aquí salen tres al día como mucho.
2. En *User authentication settings*, poner los permisos en **Read and write**. Si se dejan
   en solo lectura, la publicación falla y hay que regenerar las claves.
3. En *Keys and tokens*, generar las dos parejas: *API Key and Secret* y *Access Token and
   Secret*. Las cuatro se enseñan una sola vez.

Van a los secretos de GitHub, en la tabla de abajo. No se pegan en el chat ni se guardan en
ningún archivo del repositorio.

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
El cambio se hace en *Settings → Account → Handle → I have my own domain*, y Bluesky pide
poner un registro `TXT` en el DNS de Cloudflare para comprobar que el dominio es tuyo.

**Para publicar sola** hace falta una *app password*, que no es la contraseña de la cuenta:
*Settings → Privacy and security → App passwords → Add App Password*. Se puede revocar sola
sin tocar la cuenta, y es lo único que se guarda en GitHub.

## Qué se configura en GitHub

En *Settings → Secrets and variables → Actions*:

| Dónde | Nombre | Qué es |
| --- | --- | --- |
| Secrets | `CLOUDFLARE_API_TOKEN` | El token de Cloudflare con permiso sobre Pages. |
| Secrets | `CLOUDFLARE_ACCOUNT_ID` | El identificador de cuenta de Cloudflare. |
| Variables | `SITE_URL` | La dirección definitiva, con `https://` y sin barra final. |
| Secrets | `X_API_KEY` | *API Key* de la app de X. |
| Secrets | `X_API_SECRET` | *API Key Secret* de la app de X. |
| Secrets | `X_ACCESS_TOKEN` | *Access Token* de la app de X, con permiso de escritura. |
| Secrets | `X_ACCESS_SECRET` | *Access Token Secret* de la app de X. |
| Variables | `BLUESKY_HANDLE` | El identificador, `theprogressregister.com`. No es secreto. |
| Secrets | `BLUESKY_APP_PASSWORD` | La *app password* de Bluesky, nunca la contraseña. |

Las redes son opcionales y van por separado: si faltan las claves de X, se publica solo en
Bluesky, y al revés. Sin ninguna de las dos, la web se publica igual y el paso se salta.

Los dos secretos los pega Alfonso. Claude no los pide por el chat, no los guarda en
ningún archivo y no puede leerlos: por eso no puede publicar en redes por error.

Mientras `SITE_URL` no exista, la web se construye contra `the-progress-register.pages.dev`.
Al crearla, el siguiente despliegue ya usa el dominio en las direcciones canónicas,
en el mapa del sitio, en `robots.txt` y en las imágenes sociales.
