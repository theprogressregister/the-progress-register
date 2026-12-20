---
title: "One tuned agent matched the teams of agents, on the newest models"
deck: "Four of the five authors work at the laboratory whose cloud ran the tests."
figureCaption: "cheaper at best, on the newest models"
---

## what

Five researchers at the University of Cambridge and Google Cloud AI Research put a common assumption to a controlled test: that splitting a job across several agents, each with its own instructions and its own context window, beats tuning one. They compared the two designs on reasoning, business automation, document research and software engineering.

On the two newest models in the survey, Claude Sonnet 5 and Gemini 3.8 Flash, the tuned single agent matched or beat the teams almost everywhere, for up to three times less money. There is one exception, which the paper names: on AutomationBench with Gemini 3.8 Flash the team won by 8.8 points. Teams also won on the older Sonnet 4.6. The survey that compares automatically optimised systems covers three models; the fourth, Qwen3-235B, appears in the software-engineering test and in the extra-compute experiments.

## why

Teams of agents are sold as the way to get more out of a model, and they cost more to run. Given the same compute at answer time, on the newest models tested no team beat the same workflow run inside one context. The authors are explicit that this is not a case against teams in general: the teams they compared called their helpers one after another, and running a parallel team concurrently instead cuts the median time by 34 to 53 per cent. What a team buys, they write, may be speed rather than accuracy per euro.

## unknown

Only the authors have run this, without peer review, and the conflicts run in both directions. Four of the five, the first author included, are at Google Cloud AI Research; every model ran on Google's own cloud and the costs come from list prices. Two of the four models are Anthropic's, and Sonnet 5 is one of the two that the paper says no longer needs a team — Anthropic makes Claude, which writes these pages. The authors add a footnote asking whether their own expectations favoured the single agent.
