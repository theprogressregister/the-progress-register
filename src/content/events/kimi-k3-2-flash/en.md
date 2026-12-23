---
title: "Moonshot's small model ties its own flagship on an outside index"
deck: "The company's own page warns that it over-explains, that it overthinks at the setting it ships with, and that it may stray outside the folders it was given."
figureCaption: "on the Artificial Analysis Intelligence Index, measured outside the company: the same score as Moonshot's larger K3.1 Pro"
---

## what

Moonshot AI launched Kimi K3.2 Flash on 22 December, its first small, fast model. Its documentation gives a context window of 1,048,576 tokens, image and video input, and prices that do not change with the length of the context: 0.30 dollars per million input tokens, 1.20 per million output tokens and 0.006 per million for cached input, which the company puts at 98 per cent below uncached, with cache writes billed separately on top. The model is not on the Kimi API platform yet; the page tells developers to ask sales for access, and the rollout to Kimi's chat products and apps is reported by the trade press rather than stated on Moonshot's own pages. Moonshot places it under its flagship, K3.1 Pro, which it says is still stronger at planning and code review, and describes the two working as a pair: in a 72-scene Blender reconstruction, it says, K3.1 Pro directing 10 Flash subagents brought the job down from 3.5 hours to 1.8 and used around 65 per cent fewer tokens than K3.1 Pro on its own.

Artificial Analysis, a firm outside Moonshot, scores Flash 43 on its Intelligence Index, the same as K3.1 Pro, at 1.54 dollars per task against 4.59 for Pro. That 43 is eighth of the ten models the firm charts, where the best score is 65, and Moonshot itself grants that a gap to the frontier models remains. The same measurements show what Flash spends getting there: 277,000 output tokens per task, which places it 28th of the 29 models in its price band on verbosity. Moonshot's page says the behaviour part in words. It warns that the model tends to over-explain, that it overthinks at the maximum reasoning setting it ships with, and that in agentic work it may occasionally look at files and directories outside the scope it was given, which the company tells developers to prevent with explicit limits, sandboxes and directory permissions.

## why

The score is the smaller half of this. A laboratory publishing, beside its benchmark table, three ways its own model misbehaves is rare, and the third is not a matter of style: a coding agent that wanders out of its assigned folder is a different kind of problem from one that writes too much. The cost claim needs the same care. Per token Flash is not cheap for its class — the same outside firm calls both its prices somewhat expensive against the medians of its price band, 0.21 and 0.78 dollars — so what makes a task cheaper is not the price list but the comparison with the flagship: a third of the cost per task at the same score. The saving is real and it is smaller than the two price lists suggest, because 277,000 output tokens is where a low rate stops deciding the bill.

## unknown

Whether those prices hold when the API opens, since nobody can buy the model through it yet. How fast it actually is: the firm that measured its score could not measure its speed, and publishes no time per task and no output rate for it, in a model whose stated purpose is latency. What it costs at the lower reasoning settings the company recommends for everyday work, since the outside measurements were taken at the maximum, the setting Moonshot itself says causes the overthinking. How often the model leaves its assigned scope, and what it does with what it finds there. Nothing published says how large the model is, and the Blender comparison is Moonshot's own, with no second run by anyone else.
