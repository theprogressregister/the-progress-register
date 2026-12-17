---
title: "Google dice que su modelo de seguridad encontró 140 fallos desconocidos en Chrome"
deck: "Gemini Titanium no es público. Solo llega a socios examinados, y todas las cifras son de Google."
figureCaption: "fallos desconocidos hasta ahora encontrados en el código de Chromium"
---

## what

Google ha presentado Gemini Titanium, un modelo hecho para encontrar fallos de software y escribir los parches que los tapan. El equipo de seguridad de Chrome usó CodeMender, su agente automático de descubrimiento y parcheo, para pasar a Titanium por el código en C++ de Chromium: el modelo sacó 140 fallos que nadie conocía, y 5 veces más fallos verificados que los modelos rivales de su categoría, a los que Google no nombra. Google dice que sus parches fueron mejores que los de los otros modelos punteros que probó en más del 97% de los casos. Titanium todavía no está dentro de CodeMender; Google dice que lo estará en las próximas semanas.

La empresa de seguridad Wiz lo probó sobre sistemas que tenía permiso para atacar. Según cuenta, el modelo pasó de una pista enterrada en un archivo JavaScript a saltarse un proxy interno y llegar a sistemas en la nube sin credenciales, en 15 minutos, donde 370 horas de agentes anteriores no habían encontrado nada crítico.

## why

El proceso de Chrome publicó más de 2.000 arreglos de seguridad durante 2026. Un modelo que suba ese ritmo importa, pero la misma habilidad funciona al revés: lo que encuentra un fallo puede aprovecharlo. Por eso Google no lo publica y lo reparte por un nivel que examina a quien entra.

## unknown

Google no ha dicho qué versiones de Chromium estaban afectadas, si alguno de los 140 fallos llegó a las versiones que la gente usaba, ni contra qué modelos se midió. Nadie fuera de sus socios aprobados puede ejecutar Titanium, así que ninguna de estas cifras se puede comprobar desde fuera.
