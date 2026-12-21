---
title: "Google atribuye a un equipo de agentes ocho resultados matemáticos"
deck: "Los comprobaron expertos, dice Google, o los comprobó Lean 4. Cuál de los ocho pasó cuál de las dos no está en el anuncio, y solo uno dice quiénes lo hicieron."
figureCaption: "la cota demostrable de factorización, donde llevaba desde 1992"
---

## what

Google Research ha detallado Cogentic, un sistema que pone a varios agentes basados en Gemini sobre problemas matemáticos abiertos repartiéndose el trabajo como lo haría un grupo de investigación, y ha enumerado ocho resultados que dice haber sacado de ahí en los últimos meses, repartidos entre teoría de números, economía algorítmica, teoría de juegos, teoría del aprendizaje, combinatoria y complejidad.

Dos son de teoría de números. El mejor tiempo *demostrable* para descomponer un número entero en sus primos no se movía de L_N[1/2] desde 1992, mientras que del método que se usa en la práctica solo se cree, sin demostrarlo, que llega a L_N[1/3]; al sistema se le atribuye haber cerrado ese hueco, y aparte un primer algoritmo determinista por debajo del tiempo exponencial y haber roto una barrera de doce años para los logaritmos discretos en una familia de cuerpos. Trabajando con el teórico de números Carlo Pagano, se le atribuye haber cerrado el primer caso exacto nuevo desde 1971 en un conjunto de medias que predijeron Cohen y Lenstra. Otros dos son de teoría de juegos: un algoritmo en tiempo polinómico para un equilibrio aproximado a 1/5 en cualquier juego de dos jugadores, frente a 1/3 antes, que Google llama la mayor mejora en casi veinte años, y un resultado sobre lo despacio que converge un modelo clásico de aprendizaje. Los otros cuatro están en teoría del aprendizaje, combinatoria y complejidad, entre ellos un caso de la conjetura de Erdős-Hajnal y una cota para reconstruir un grafo a partir de sus trozos.

El algoritmo de factorización más rápido no factoriza nada más rápido. Lo dice la propia Google: en la práctica es mucho más lento que los métodos que se usan, y el avance está en lo que se puede demostrar, no en lo que hace. Los ocho son una selección, con un catálogo que se mantiene en una página del proyecto, así que la cifra es un suelo.

## why

El día antes, un artículo defendía que un solo agente bien afinado igualaba a los equipos de agentes en los modelos más nuevos, y por menos dinero; este registro tiene también esa ficha. Aquí un equipo de agentes firma ocho resultados en seis campos. Ninguna de las dos afirmaciones la ha cerrado nadie ajeno a quien la hizo, y cuál de las dos formas de montar el sistema trabaja mejor no lo decide ninguna.

## unknown

Cuál de los ocho pasó cuál comprobación. Google escribe que los resultados «están verificados por expertos humanos o comprobados formalmente de principio a fin en Lean 4», y nunca dice cuáles fueron cuáles: de los ocho, solo un caso de la conjetura de Erdős-Hajnal dice quiénes lo verificaron, Junehyuk Jung y Joonkyung Lee. Hay un documento enlazado por cada resultado, pero el anuncio no dice cuáles llevan demostración en Lean. De revisión por pares y de revistas no dice absolutamente nada, así que de su silencio no se deduce nada en ningún sentido, y no da ni coste de cómputo ni tiempo de ejecución. En tres de los ocho —los caminos de Erdős-Hajnal, el resultado de convergencia y el algoritmo determinista de factorización— el anuncio dice que había humanos trabajando en lo mismo a la vez, y atribuye a Tung H. Nguyen haber demostrado antes el caso general de los caminos; la cota que encabeza esta ficha está pared con pared con uno de esos tres.
