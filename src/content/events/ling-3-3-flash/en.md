---
title: "An open model keeps its size and gains eleven points"
deck: "Ling-3.3-flash has the same 560 billion parameters as the model it replaces and scores 41 on an index measured outside the company, against 30 before. The weights are published under an MIT licence."
figureCaption: "on the Artificial Analysis Intelligence Index, measured outside InclusionAI, against 30 for the model it replaces at the same size"
---

## what

On 25 December InclusionAI, the open-model group inside Ant Group, published Ling-3.3-flash on Hugging Face under an MIT licence, which allows commercial use. It is a mixture-of-experts model with 560 billion parameters in total and 25 billion active for each token, native to text, images and video, with a context window of 1 million tokens. The model card describes a hybrid-linear design: 72 transformer layers, of which 63 use one attention mechanism and 9 another in a ratio of seven to one, 512 routed experts with 8 active and 1 shared, a hidden size of 4,096 and a vocabulary of 157,184 entries. The repository history shows the weight files pushed on 24 December, with the model card, the serving recipes and a commit labelled for the day-zero release following on the 25th.

The claim worth checking is the one the company does not have to be believed on. Artificial Analysis, which runs its own evaluations, lists Ling-3.3-flash at 41 on its Intelligence Index, second of the 19 open-weight models it tracks above 150 billion parameters, where the median is 30. On the same index it lists Ling-3.2-flash, which has the same 560 billion parameters and the same 25 billion active, at 30. The company's own figures on the model card point the same way and go further: 19.1% to 39.0% on Terminal-Bench-Science, 18.5 to 37.1 on HLE Diamond, 64.4 to 78.7 on AutomationBench, and 24.8% to 38.0% of tasks meeting every requirement on a document-reasoning test. On a knowledge test the card reports the hallucination rate falling from 34.7% to 20.8% while accuracy rises from 31.8% to 34.0%. Artificial Analysis also measures what the model spends to get there: 195,000 output tokens per task against a median of 134,000 for that group of nineteen.

## why

Two numbers moved and one did not. The parameter count is unchanged, so the gain did not come from a bigger model, and the weights are published rather than served, so the gain is not locked behind an interface the company controls. That combination is what makes an open release worth recording: anyone with the hardware can run the same weights and get the same answers, which is also how the claim can be falsified. The eleven-point gap matters more than its size because it was measured by someone who did not train the model. Press releases are full of improvements at constant size; an outside index that ranks this one second among its nineteen peers is a different kind of statement.

## unknown

What it costs and how long it takes. Artificial Analysis records no price and no speed for this model because there is no public API to measure, so the cost per task, the latency and the output rate are all blank, where the model it replaces had all three. Running 560 billion parameters locally is not a single-card job. The company's own benchmark notes also say it changed the tests: it rewrote the scoring rubrics or the instructions for 32 of 87 tasks in one agent benchmark and fixed 28 of 108 in another, so those two figures are not comparable with anyone else's. Nothing outside the company has yet checked the multimodal claims — images and video are in the model card but not in the index that was measured — and no technical report has been published.
