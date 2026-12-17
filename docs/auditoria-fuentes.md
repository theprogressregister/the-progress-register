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

Seis de esos diez primeros son **grandes saltos**: son los que mueven el reloj,
así que eran justo los que peor sostenidos estaban.

## Sigue flojo, pendiente de decidir

- `dwarf-planet` — única fuente Anthropic. Está en `rev`, así que no infringe la regla 2,
  pero un hallazgo astronómico debería poder citar al observatorio o al artículo.
- `colossus-3` — *AZ Family* (televisión local, sí es original) y *Singularity Tracker*,
  que es un agregador. Falta el trámite de la comisión de Arizona como fuente.
- `unit-distance` — OpenAI más *Effortless Math*, que no parece una fuente seria.
- `cryptography-flaws` — única fuente el comunicado conjunto de Anthropic y OpenAI.
  Está en `by`, así que cumple, pero es un `candidate`: convendría una voz externa.

## Una discrepancia de fecha sin resolver

El contraejemplo de la conjetura de Jacobi: Gao lo fecha el **19 de julio de 2026** y
el Archive of Formal Proofs el **20**. La ficha usa el 19. Las dos fuentes son buenas;
hace falta el anuncio original de Alpöge para zanjarlo.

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
