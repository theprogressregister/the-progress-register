---
title: "Anthropic ships Opus 5.6 and blocks whole fields of mathematics with it"
deck: "Without the filters, the company says, the model would cross its own chemical and biological threshold."
figureCaption: "on the FrontierCode 2.0 coding benchmark, as Anthropic reports it"
---

## what

On 21 December Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 at the same prices as the models they replace: 4 and 20 dollars per million input and output tokens for Opus, 2 and 10 for Sonnet. Sonnet 5.6 becomes the default model on the free plan. Anthropic reports 57.6 per cent for Opus 5.6 on FrontierCode 2.0, a coding benchmark, against 47.3 for Opus 5.5 and 44.1 for GPT-6.3 Astra. In the same table, on AutomationBench 1.5, Gemini 4 Neon beats it: 71.0 per cent against 63.0.

The company writes that it held back the general release of Opus 5.6, and that without safeguards the model meets CB-2, the threshold in its Responsible Scaling Policy for supplying the scarce expertise a well-resourced team would need to build a novel chemical or biological weapon. Five classifiers ship with the models. The broadest is for cryptography: Anthropic says it will trigger on most research in cryptography, number theory, complexity theory and quantum algorithms, and on some work in adjacent fields like algebraic geometry and combinatorics, redirecting those questions to Opus 5.5 and Sonnet 5.5. Biology blocks on Opus 5.6 are answered by Claude Opus 5, and a pretraining classifier, which the company puts at fewer than 0.1 per cent of sessions, falls back to Opus 5.5.

## why

A laboratory saying its newest model would cross its own weapons threshold without filters is making a claim about the filters, not only about the model. What anyone can buy is the filtered version, and on the wording of the cryptography classifier the filter now reaches across a large part of pure mathematics. Anthropic grants the cost: it writes that the safeguards are conservative, that they may stop some users doing valuable work, and that it would rather start too strict and narrow them later. On the pretraining block it goes further, saying it has been criticised since announcing that restriction last week and that it is sympathetic to the complaint that Anthropic's own AI research should face limits too.

## unknown

What the outside testers found. Anthropic names the UK AI Security Institute, 10a Labs, Frontier Design Group and METR among the evaluators of Opus 5.6, and then notes in a footnote that none of them reviewed the announcement or the system card and that they do not necessarily agree with its claims. Two rows of its benchmark table come from Artificial Analysis, a firm outside the company, but the page does not say who ran FrontierCode 2.0. And nothing published says how CB-2 was measured, how often the classifiers stop work they should allow, or how often they let something through.
