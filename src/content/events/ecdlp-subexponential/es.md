---
title: "Un artículo escrito por una máquina rebaja la cota de las curvas elípticas"
deck: "El servidor que lo aloja hace constar que ninguna persona lo ha entendido."
figureCaption: "la constante de Zhang, rebajada al día siguiente"
---

## what

Las curvas elípticas protegen las claves de Bitcoin y buena parte del tráfico de la web. Su seguridad descansa en una cuenta que cuesta deshacer: el mejor método general conocido, el rho de Pollard, necesita del orden de la raíz cuadrada del número de claves posibles.

El 16 de diciembre, Eike Kiltz depositó un borrador que afirma un tiempo de L[1/2, 2] sobre cualquier curva elíptica, mejorando el L[1/2, √12] que Kaiyi Zhang había afirmado el día anterior. El servidor etiqueta el texto como generado en su mayor parte por una máquina y hace constar que ninguna parte ha sido comprobada y entendida por una persona; la herramienta que nombra es OpenAI Codex 6.3. Kiltz firma además un artículo anterior, con otros siete autores de la Universidad del Ruhr en Bochum y del Instituto Max Planck de Seguridad y Privacidad, que llega a un tiempo subexponencial por otro camino, el de las redes de tensores booleanos. No son dos grupos que coincidan en la misma respuesta: hay un autor en los dos.

## why

Ninguno de los dos artículos dice que las claves en uso corran peligro, y ninguno dice que estén a salvo: cada uno habla solo de su propio método. Kiltz escribe que las constantes ocultas hacen hoy por hoy impracticable su ataque contra P-256 y secp256k1, y el grupo de ocho sitúa su cruce estimado con el rho de Pollard muy por encima de curvas en uso como P-256, P-521 y Ed25519. Lo que se movería, si las cotas se sostienen, es el suelo y no el riesgo: la raíz cuadrada dejaría de ser donde se para el mejor método conocido.

## unknown

Nadie de fuera ha comprobado ninguna de las dos afirmaciones. El artículo anterior sí trae una formalización en Lean 4, pero su propia documentación dice que el tiempo de ejecución no está modelado y que el teorema de contracción de OpenAI del que depende la velocidad no se enuncia ni se supone en ninguna parte: lo que la máquina comprueba es que el algoritmo funciona, no que sea rápido. La cota de Kiltz no tiene comprobación de ninguna clase. Y esto es una multitud, no un duelo: su propia lista de referencias cita varias afirmaciones de 2026 en la misma dirección, incluida una del mismo día con una constante de √6.
