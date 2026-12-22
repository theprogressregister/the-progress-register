# Hoja de ruta

Lo que está decidido y todavía no está hecho. No son promesas con fecha: es la
lista de la que sale el siguiente trabajo cuando no hay nada más urgente.

Manda `CLAUDE.md`. Esto no lo cambia, lo continúa.

Hasta el 22 de diciembre de 2026 esta lista no estaba escrita en ninguna parte:
vivía en la memoria de Claude entre una sesión y la siguiente, que es tanto como
decir que dependía de que Claude la recordara bien. Por eso está aquí.

**El rumbo, en la frase de Alfonso (21 de diciembre de 2026):**
*Not everything new is progress. Not every advance is a milestone. Every
milestone must be evidenced.*

---

## La idea de fondo: dos capas, no una

Hoy la web mezcla dos cosas en el mismo sitio.

Una es el **Diario**: entre una y tres fichas al día. Es lo que mantiene viva la
cuenta de X y lo que hace que alguien vuelva mañana.

La otra son los **Grandes Hitos**: lo que cambia lo que una máquina puede hacer o
lo que sabemos, y que además alguien de fuera ha comprobado.

Mezcladas, el listón tiene que ser alto y bajo a la vez, y no puede. Separadas,
cada capa tiene el suyo: el Diario admite una noticia menor y el día flojo se
cubre con el archivo; los Hitos no admiten ninguna. **El reloj cuelga solo de los
Hitos**, nunca del Diario.

Casi todo lo que viene después sale de esta separación.

---

## Los ocho

### 1. Separar el Diario de los Grandes Hitos

Dos recorridos distintos en la web, no una lista con etiquetas. Un hito se entra
por su propia puerta y se sale sabiendo por qué es un hito y quién lo comprobó.

Es el cambio grande y el que condiciona a los demás. Conviene hacerlo antes que
la portada, no después.

### 2. Simplificar la portada

Hoy la portada enseña el reloj, el hito destacado y el diario en una sola
columna. Con las dos capas separadas, debería decir en un vistazo qué es esto y
llevar a una de las dos, sin pedir que el lector entienda la diferencia por su
cuenta.

### 3. Publicar la metodología, y decir que lo escribe una IA

Una página que explique los tres estados, qué cuenta como fuente original, qué
hace falta para ser un hito y cómo se corrige un error. Y que diga, sin rodeos,
que las fichas las escribe un modelo de lenguaje y las revisa una persona.

Decirlo es lo que permite que alguien decida cuánto fiarse. Callarlo, teniendo
esto un reloj y un listón, es lo único que de verdad podría hundir la confianza.

### 4. Una página pública de correcciones

La regla 7 ya dice que un error no se borra: se corrige, se fecha y se anota. Las
correcciones viven en el `data.json` de cada ficha y en `src/data/corrections.json`,
pero no hay ninguna página que las reúna.

Una web que enseña sus propias correcciones en una lista fechada está diciendo
algo que ninguna declaración de principios dice igual de bien.

### 5. Reformular el reloj

El reloj cuenta los días desde el último gran salto confirmado. Lo que no dice es
qué significa exactamente, y un número grande sin definición se lee como se
quiera. Hay que escribir qué mide y qué no mide, al lado del número.

Con las dos capas separadas, además, el reloj ya solo mira a los Hitos, que es lo
que siempre quiso decir.

### 6. `formally verified`, y nada más

Única categoría nueva admitida. Una demostración comprobada por una máquina
—Lean, Coq, Isabelle— no es lo mismo que una revisada por pares, y hoy las dos
caen en `ok` sin distinguirse.

Es un añadido pequeño y de los pocos que no discute nadie. No se abren más
categorías: cada una que se añade es una frontera más que defender.

### 7. The History of Progress

Entre cincuenta y cien hitos hasta 1800. Pieza cerrada, con principio y final, y
**fuera del reloj**: nada de lo que pasó en 1687 pone el reloj a cero.

Da profundidad y evita el efecto de que la historia empezó en 2024. Pero necesita
reglas propias antes de la primera ficha; ver más abajo.

### 8. Reforzar el JSON y el reloj incrustable

`events.json` y `/embed/clock` ya existen y leen el mismo dato que la portada.
Tratarlos como lo que son —la parte que otros pueden usar— significa documentarlos,
no romperlos sin avisar y que el reloj se pueda incrustar en una web ajena sin
pedir permiso.

Es la vía más barata de que el registro aparezca en sitios donde nadie lo ha
puesto a mano.

---

## Dos cosas sin resolver

Condicionan la 3 y la 7, y conviene decidirlas antes de empezarlas.

### La independencia no se puede declarar

Las fichas las escribe un modelo de Anthropic, las revisa una sola persona que
delega lo técnico en ese mismo modelo, y el registro publica fichas sobre
Anthropic. Llamar «independiente» a eso es gastar la palabra.

Lo que sí se sostiene: decir **«verificable»** en vez de «independiente» —las
fuentes están, cualquiera puede rehacer la comprobación— y que un gran hito **no
se confirme el día del anuncio**, sino después de un plazo público de objeciones.
Mientras corre el plazo es un candidato, que es lo que de verdad es.

### La historia profunda necesita reglas propias

Las reglas de `CLAUDE.md` están escritas para noticias de esta semana y no
sirven tal cual para 1687. Un hecho de hace tres siglos se apoya en revisiones y
manuales, no en el artículo original; las cifras son rangos y no datos; y la
fecha muchas veces es un año, no un día.

Hace falta escribir ese apartado antes de la primera ficha histórica, no durante.

---

## Lo menor

- **Redirección de `www`.** Hoy `www.theprogressregister.com` responde 200 en vez
  de redirigir al dominio pelado. Lo tapa la etiqueta canónica, pero es una regla
  de Cloudflare de un minuto.
- **Las imágenes de marca no están en el repositorio.** La foto de perfil y la
  cabecera de 1500x500 están hechas y enviadas, pero viven fuera del repositorio,
  así que no se pueden rehacer ni cambiar.
- **El perfil de Bluesky está vacío**, y su identificador
  (`theprogress.bsky.social`) dice poco. Pasarlo al dominio propio vale más ahora
  que el dominio está en marcha.

---

## Con fecha de revisión

**Un idioma por canal** (decidido el 22 de diciembre de 2026): X en inglés,
Bluesky y la web en los dos. **A revisar hacia el 20 de febrero de 2027**, a los
sesenta días, mirando seguidores, interacciones y visitas a la web.

Una decisión de distribución no se mantiene por inercia. Si los datos dicen otra
cosa, se cambia la línea `IDIOMA` de `scripts/social.mjs` y ya está.
