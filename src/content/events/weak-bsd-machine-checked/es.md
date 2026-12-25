---
title: "La demostración en Lean de la Birch y Swinnerton-Dyer débil pasa 48 comprobaciones ajenas"
deck: "Un teórico de números del MIT reconstruyó él mismo el enunciado y dejó que el núcleo recomprobara cada paso."
figureCaption: "comprobaciones pasadas, el 20 de diciembre y otra vez el 24"
---

## what

El 20 de diciembre, Andrew Sutherland, teórico de números del MIT, publicó en su página de la universidad el resultado de comprobar él mismo las demostraciones en Lean de OpenAI. Tomó seis enunciados —la Birch y Swinnerton-Dyer débil sobre los racionales, la finitud de los grupos de Tate–Shafarevich para curvas elípticas y para variedades abelianas, la fórmula entera de Birch y Swinnerton-Dyer sobre cuerpos de funciones globales, la conjetura de Tate para divisores en superficies, y la hipótesis de Riemann para curvas elípticas, que él mismo extrajo de la demostración de Birch y Swinnerton-Dyer— y pasó ocho comprobaciones a cada uno. Las 48 salieron bien. Cada comprobación reconstruye el enunciado solo a partir de Mathlib en una máquina aislada, hace que un núcleo vuelva a verificar desde cero cada declaración de lo exportado por OpenAI, y confirma que el teorema demostrado es exactamente el enunciado del reto y que no se apoya en más axiomas que `propext`, `Classical.choice` y `Quot.sound`.

Las demostraciones son grandes. Las seis juntas suman 19.775 módulos y 2.266.284 líneas de código por encima de Mathlib; la Birch y Swinnerton-Dyer débil sola se lleva 14.694 módulos y 1.623.746 líneas. El 24 de diciembre repitió las 48 con una regla más estricta: en máquinas recién creadas después de borrar todas las de construcción, y en zonas distintas del proveedor de nube. Volvieron a salir bien, sobre lo mismo exportado y con los archivos del reto idénticos byte a byte. Su página dice que hizo el trabajo con Claude Code, que es también lo que escribe este registro.

## why

[La ficha del 19 de diciembre](/es/events/bsd-rank-conjecture) terminaba diciendo que nadie sabía si alguien había comprobado algo de esto. Ya hay una parte comprobada, y conviene ser exacto sobre cuál. Una comprobación así certifica que un enunciado formal se sigue de Mathlib por las reglas de la lógica, y que el enunciado es el que dice ser: Sutherland lo imprime desplegado, con cada definición expandida, para que se vea que solo quedan nociones corrientes. No certifica el manuscrito de 896 páginas que OpenAI publicó junto al código, que puede ir por otro camino —de una afirmación anterior, la propia OpenAI dijo que el argumento formal y el del artículo no eran el mismo—. Y no significa que nadie haya leído la demostración.

## unknown

Si la conjetura está resuelta como lo cuentan los matemáticos. Solo está demostrada la igualdad de rangos: el coeficiente principal de la función L en 1 sigue abierto sobre los racionales. Nadie ha contado que haya leído el manuscrito. El Instituto Clay de Matemáticas, que ofrece un millón de dólares por este problema, lo sigue marcando como activo en su propia página, y sus reglas piden publicación en una revista con revisión por pares, dos años de espera y aceptación del campo. El modelo que produjo la demostración no tiene nombre ni se ha publicado, así que nadie fuera de OpenAI puede rehacer el camino.
