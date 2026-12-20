---
title: "Un solo agente afinado igualó a todos los equipos de agentes"
deck: "En los modelos más nuevos. En los viejos, los equipos seguían ganando."
figureCaption: "más barato como mucho, y otro tanto más rápido"
---

## what

Cinco investigadores de la Universidad de Cambridge y de Google Cloud AI Research sometieron a prueba controlada una suposición: que repartir un trabajo entre varios agentes, cada uno con sus instrucciones y su propia ventana de contexto, es mejor que afinar uno solo. Compararon los dos diseños en razonamiento, automatización de empresa, búsqueda documental e ingeniería de software, con cuatro modelos.

En los dos más nuevos de la prueba, Claude Sonnet 5 y Gemini 3.8 Flash, el agente único igualó o superó a todos los equipos en todas las pruebas, normalmente por menos dinero —hasta tres veces menos— y con hasta tres veces menos latencia mediana. También igualó o superó a equipos diseñados por personas y publicados como resultados, en cuatro pruebas. Los equipos solo ganaron con los modelos más viejos o más flojos, Sonnet 4.6 y Qwen3-235B, donde darle contexto nuevo a cada ayudante compensa que el sistema se pare antes de tiempo o se atasque en recorridos largos.

## why

Los equipos de agentes se venden como la forma de sacarle más a un modelo, y cuestan más de operar. Lo que dice el artículo es más estrecho que el titular: con el mismo cómputo en el momento de responder, en estos modelos ningún equipo superó al mismo procedimiento ejecutado en un solo contexto. Los autores proponen afinar primero un agente y añadir más solo cuando una comparación controlada demuestre que compensan.

## unknown

Esto lo ha ejecutado solo quien lo firma. Son 32 páginas publicadas sin revisión por pares, y uno de los dos laboratorios implicados fabrica un modelo de la comparación. Cubre cuatro modelos y cuatro familias de tarea, así que no dice nada de las que quedan fuera, y el hallazgo está atado a un momento: lo que cambió es que los modelos aguantan mejor la coherencia en recorridos largos, de modo que el siguiente modelo puede volver a mover la respuesta.
