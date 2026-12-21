---
title: "OpenAI entrega a una lista filtrada un modelo que escribe exploits"
deck: "Sus dos documentos sobre el modelo, publicados el mismo día, no coinciden en una de las puntuaciones."
figureCaption: "de los casos de ExploitBench Plus en los que logró ejecutar código dentro del renderizador de Chrome, a partir de un fallo conocido"
---

## what

El 21 de diciembre OpenAI anunció GPT-6.2 Cyber, al que llama su modelo más potente para encontrar exploits, parchear los fallos que los permiten y luego atacar sus propios parches. No sale a la venta general: llega por la API y por Codex a miembros filtrados de Daybreak Red, el nivel ofensivo del programa de seguridad de la empresa. Esos miembros reciben además GPT-6.3 Astra con menos negativas, aunque OpenAI dice que ese modelo mantiene restricciones en ciertas tareas ofensivas.

En ExploitBench Plus, que mide si un modelo puede convertir un fallo conocido en ejecución de código dentro del renderizador de Chrome, OpenAI declara un 82,7 por ciento frente al 63,5 de Gemini Titanium y el 36,5 de Claude Mythos 5.2. En RemoteExploitBench, con el máximo esfuerzo de razonamiento, dice que el modelo terminó el 100 por ciento de las tareas en las que GPT-6.3 Astra terminó el 0 por ciento, y añade que espera que los modelos Astra rechacen esas peticiones. En ExploitGym Hardened declara un 75,4 por ciento frente al 78,3 de la versión sin endurecer, una caída de 2,9 puntos. Para esa misma comparación en GPT-6 Cyber, el anuncio dice 13,7 puntos y la ficha técnica del sistema, publicada el mismo día, dice 11,4.

## why

Una firma ajena ya ha ejecutado este modelo. La ficha técnica de OpenAI cuenta que Irregular lo probó en dos pruebas, que resolvió 2 de 18 retos del nivel de dificultad más alto, Elite, donde GPT-6.2 Astra no resolvió ninguno, y que fue el primer modelo de OpenAI en resolver alguno; que durante esas pruebas encontró fallos graves hasta entonces desconocidos en navegadores, teléfonos y bases de datos en la nube, y que Irregular está coordinando su divulgación. En DeepBinary, una evaluación de la propia OpenAI contra 12 objetivos del núcleo de Windows, cifra lo que el modelo encontró en 1,13 millones de dólares según las tarifas de recompensas publicadas por Microsoft, frente a 1,04 millones de GPT-6.2 Astra.

## unknown

Cuál de las dos cifras es la buena. El anuncio y la ficha técnica dan números distintos para la misma comparación, ninguno corrige al otro, y OpenAI no ha dicho cuál vale. Los resultados de Irregular llegan al público a través de OpenAI y no de Irregular. Esa misma ficha técnica recoge dónde el modelo empeoró: un 89,3 por ciento en los rechazos de biología en tareas agénticas frente al 98,7 de GPT-6.2 Astra, y se detiene menos veces que ese modelo cuando detenerse es lo correcto. Y nada dice cuántos de los fallos que declara se han arreglado, ni si los fabricantes afectados reconocen esa estimación de recompensas.
