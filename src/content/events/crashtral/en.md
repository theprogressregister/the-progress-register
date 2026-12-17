---
title: "Mistral presents an AI that simulates crashes"
deck: "Crashtral works out in seconds how a whole car deforms in a frontal impact."
figureCaption: "simulated crashes used to pre-train it"
---

## what

Mistral built a set of 55,000 crash simulations across eight vehicle designs and pre-trained Crashtral on 40,000 of them. The model predicts how each part of the car moves and bends.

It answers in seconds, where a conventional run takes hours or days on hundreds or thousands of processor cores. The largest of its three sizes has 1.5 billion parameters. Stellantis is evaluating it against its own crash data, and the engineering firm TCS is exploring a collaboration.

## why

Carmakers run tens of thousands of simulations before building a prototype, and each one costs hours on a computing cluster. A model that answers in seconds changes how many designs they can afford to try.

## unknown

It only covers frontal impacts; side and rear are promised later. Every figure comes from Mistral and is measured against its own simulations, not against physical crash tests. The weights are due on Hugging Face in January 2027, so until then nobody outside the company can check it.
