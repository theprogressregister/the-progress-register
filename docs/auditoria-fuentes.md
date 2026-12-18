# Auditoría de fuentes del corpus importado

Las 30 fichas vinieron del prototipo. Al comprobarlas una a una contra sus
propias fuentes aparecieron errores de bulto, así que conviene dejar por escrito
qué se ha arreglado y qué sigue flojo.

## Arreglado

| Ficha | Qué pasaba | Qué tiene ahora |
| --- | --- | --- |
| `crashtral` | Cifras de un agregador que no coinciden con Mistral ni con el artículo | Anuncio de Mistral + arXiv 2612.04257 |
| `alexnet` | Solo Wikipedia | Artículo de NeurIPS 2012 + arXiv del reto ImageNet |
| `alphago` | Solo Wikipedia | Nature 16961 + Google DeepMind |
| `alphafold-2` | Solo Wikipedia | DeepMind + resultados de CASP14 + Nature |
| `chatgpt` | Solo Wikipedia | Anuncio de OpenAI |
| `gpt-4` | Solo Wikipedia | OpenAI + informe técnico en arXiv |
| `openai-o1` | Solo Wikipedia | Anuncio de OpenAI |
| `openai-riemann-paper` | Las tres fuentes eran el mismo agregador | El PDF en el repositorio de OpenAI + el código + la página de comprobación de Sutherland |
| `nucleo-rna` | Agregador y un mensaje de X | Repositorio del código + CASP17 + el mensaje del autor |
| `jacobian-conjecture` | Wikipedia + una sola fuente real | Archive of Formal Proofs + el artículo de Gao |
| `prime-gap-168` | Agregador sobrando | IACR + Universidad de Illinois |
| `nsa-warning` | Citaba a Axios sin enlazarlo | Axios + Scripps News |
| `alphafold-kinome` | Agregador sobrando | Google DeepMind |
| `helios-error-correction` | Única fuente un repaso anual de *Interesting Engineering* | Nota de prensa de Quantinuum + arXiv 2612.02257 |
| `dwarf-planet` | Única fuente Anthropic | Anthropic + la ficha del objeto en el Minor Planet Center |
| `colossus-3` | *Singularity Tracker*, que es un agregador | AZ Family + ABC15, dos televisiones locales con reportería propia |
| `unit-distance` | *Effortless Math*, que no es una fuente seria | OpenAI + el artículo de los nueve matemáticos que rehicieron la construcción |
| `cryptography-flaws` | Única fuente el comunicado conjunto | El comunicado + CyberScoop |

Seis de esos diez primeros son **grandes saltos**: son los que mueven el reloj,
así que eran justo los que peor sostenidos estaban.

Las cuatro que quedaban flojas se arreglaron el 18 de diciembre de 2026. Lo que se
aprendió buscándolas:

- **`dwarf-planet`.** El objeto está catalogado por la Unión Astronómica Internacional
  como `2010 WD81`, con órbita calculada y la primera observación de TESS fechada el 3 de
  diciembre de 2019. Eso es externo y es firme, pero solo confirma que el objeto existe y
  por dónde va. El diámetro de 700-900 km sigue siendo estimación de Anthropic y nada más,
  y la ficha ahora lo dice. Se queda en `rev`, que es lo correcto.
- **`unit-distance`.** La fuente que faltaba era la mejor posible: nueve matemáticos
  —Alon, Bloom, Gowers, Litt, Sawin, Shankar, Tsimerman, Wang y Wood— publicaron en
  `arXiv:2605.20695` una versión condensada y rehecha a mano de la construcción de la
  máquina. Eso es exactamente la comprobación externa que exige el `ok` y el gran salto,
  y hasta hoy la ficha no la citaba.
- **`colossus-3`.** Fuera el agregador, dentro una segunda televisión local con
  reportería propia. Sigue faltando el expediente de la comisión del condado de Cochise
  como fuente documental; la prensa local coincide en el 7-2 y en los 6 GW.
- **`cryptography-flaws`.** Añadido CyberScoop. Sigue en `by` y sigue siendo `candidate`,
  y así debe quedarse: las empresas no publican el método, así que nadie de fuera puede
  comprobar el hallazgo, solo recoger que lo afirman.

## La discrepancia de fecha, resuelta

No había tal discrepancia: eran dos hechos distintos.

- El **19 de julio de 2026** es la fecha del anuncio de Alpöge. Lo cita así la lista de
  referencias de `arXiv:2607.22198`: «L. Alpöge, An explicit counterexample to the Jacobian
  conjecture, announcement, July 19, 2026».
- El **20 de julio** es la fecha de *envío* de la formalización al Archive of Formal Proofs,
  que su propia ficha etiqueta como «Submission». Es la fecha de la demostración
  formalizada, no la del hallazgo.

La ficha usa el 19, que es el día del anuncio, y está bien.

## La regla que faltaba

El comprobador tiene ahora una lista de dominios que **nunca** son fuente original
(Wikipedia, agregadores, Substack, Medium, X, Reddit, Hacker News). Si una ficha se
apoya solo en ellos, avisa. Habría cazado las once de arriba.

La regla 5 de `CLAUDE.md` ya no dice solo que las cifras coincidan entre idiomas:
dice que cada cifra se lee en la fuente original y que, si solo existe de segunda
mano, no se publica.

## Lo que esto enseña

El comprobador detectaba enlaces rotos y cifras que no cuadran entre idiomas, pero no
detectaba lo más peligroso: una cifra copiada de un agregador que nadie contrastó con el
original. Eso solo lo caza leer la fuente. Merece la pena que la tarea diaria lo exija
de forma explícita.
