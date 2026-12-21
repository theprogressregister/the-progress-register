# Puesta en marcha

Lista de altas. Todas las cuentas se crean con **theprogressregister@gmail.com**,
nunca con el correo personal: así el proyecto se puede traspasar entero algún día.

Verificación en dos pasos con app (no SMS) en las cuatro.

## Orden

### 1. X — `@TheProgressReg` ✔

Cuenta creada el 18 de diciembre de 2026, con el nombre `The Progress Register`.
Nació como `@ProgressRegistr` y se renombró el mismo día, con la cuenta aún a cero.

- Descripción: `The living record of human progress`
- `@ProgressRegistr` quedó libre al soltarlo. Cogerlo con una segunda cuenta es defensa
  barata contra alguien que quiera confundir, pero no corre prisa y no hace falta para nada.

**La API de X ya no es gratis.** No hay plan gratuito ni suscripción: se compran créditos
por adelantado con una tarjeta y cada llamada los va descontando. Precios leídos en la
tabla de X el 18 de diciembre de 2026:

| Acción | Coste |
| --- | --- |
| Publicar un mensaje | 0,015 $ |
| Publicar un mensaje **con un enlace** | 0,200 $ |

El enlace cuesta trece veces más que el mensaje entero, y aquí todos lo llevan: el enlace
es el objeto del asunto. Con dos fichas al día y los dos idiomas salen cuatro mensajes,
0,80 $ al día, unos 24 $ al mes. X regala 20 $ al guardar la primera tarjeta y comprar los
primeros créditos, e iguala la primera recarga automática hasta 50 $.

Si eso se hace caro, la salida no es dejar de publicar: es **un mensaje al día por idioma**
en vez de uno por ficha, que son 0,40 $ al día. Es un cambio en `scripts/social.mjs`, no en
la cuenta.

**Las claves**, cuando se decida pagar, se sacan en `console.x.com` con la sesión del
proyecto iniciada:

1. Crear un proyecto y dentro una app.
2. En *User authentication settings*, poner los permisos en **Read and write** **antes** de
   generar nada. Generadas en solo lectura, publicar falla y hay que rehacerlas.
3. En *Keys and tokens*, generar las dos parejas: *API Key and Secret* y *Access Token and
   Secret*. Las cuatro se enseñan una sola vez.

La tarjeta y los créditos los pone Alfonso: Claude no mete datos de pago en ningún sitio.
Las cuatro claves van a los secretos de GitHub, en la tabla de abajo. No se pegan en el chat
ni se guardan en ningún archivo del repositorio.

**Bluesky es gratis y publica lo mismo**, así que conviene encenderlo primero y decidir lo
de X sin prisa. El paso de anuncio se salta solo la red cuyas claves falten.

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

**Dos interruptores más**, en *Settings → General*, para que la propuesta del día pueda
entrar sola: **Allow auto-merge** y **Automatically delete head branches**. El primero
permite decirle a GitHub «fusiona esto en cuanto `check` pase»; el segundo borra la rama al
fusionar y evita el choque de nombres del 21 de diciembre de 2026, cuando ya existía una
rama `noticias/2026-12-21` y la del día tuvo que llamarse `-2`.

Ninguno de los dos afloja la protección: `main` sigue exigiendo propuesta y sigue exigiendo
`check` en verde. Qué se fusiona solo y qué no lo decide `scripts/fusionar.mjs`.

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
*Settings → Privacy and security → App passwords → Add App Password*, o directamente
`bsky.app/settings/app-passwords`. Se puede revocar sola sin tocar la cuenta, y es lo único
que se guarda en GitHub.

La API de Bluesky no cuesta dinero: ni créditos, ni tarjeta, ni plan. Es
`com.atproto.server.createSession` para entrar con la *app password* y
`com.atproto.repo.createRecord` para publicar, que es justo lo que hace `scripts/social.mjs`.

**Para saber si la clave sigue valiendo** sin esperar a la próxima ficha: pestaña *Actions*
del repositorio → *Comprobar redes* → *Run workflow*. Entra en Bluesky y sale sin publicar
nada. Verde, funciona; rojo, el motivo está en el registro. Conviene pasarlo cada vez que se
cambie la contraseña o el identificador.

**Si una ficha sale en la web pero no en Bluesky**, el botón de al lado la rescata:
*Actions* → *Anunciar lo que falte* → *Run workflow*. Le pregunta a la propia cuenta qué
enlaces ha dicho ya y publica los que falten de lo escrito en las últimas tres semanas. Si no
falta nada, no hace nada. No puede repetirse: lo que ya está en la cuenta no vuelve a salir.

El rescate cuenta **por idioma, no por ficha**. Parece un detalle y no lo es: el 21 de
diciembre de 2026 Bluesky devolvió `UpstreamFailure` justo en el segundo mensaje de una
ficha, así que el inglés salió y el español no. Contando por ficha, aquella figuraba como
dicha y el rescate no la habría visto nunca. Ahora el español que falte se cuelga del
inglés que ya está, y el hilo queda como si no hubiera fallado nada.

Y antes de llegar a eso, el anuncio **reintenta** lo que suena a tropiezo pasajero
—`UpstreamFailure`, un 503, una conexión cortada— hasta tres veces, esperando 1, 2 y 4
segundos. Un rechazo de verdad, como una clave que no vale, falla a la primera: repetirlo
no lo arregla y solo retrasa el aviso.

El 20 de diciembre de 2026 hizo falta. Tres propuestas fusionadas seguidas, y cada fusión
cancelaba el despliegue de la anterior: la web quedó bien —la última lo sube todo— pero el
anuncio de las tres fichas se fue con la ejecución cancelada, porque cada una anuncia solo lo
suyo. Desde entonces los despliegues hacen cola en vez de cancelarse, y existe este botón.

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

Todos los secretos los pega Alfonso. Claude no los pide por el chat, no los guarda en
ningún archivo y no puede leerlos: por eso no puede publicar en redes por error.

Mientras `SITE_URL` no exista, la web se construye contra `the-progress-register.pages.dev`.
Al crearla, el siguiente despliegue ya usa el dominio en las direcciones canónicas,
en el mapa del sitio, en `robots.txt` y en las imágenes sociales.
