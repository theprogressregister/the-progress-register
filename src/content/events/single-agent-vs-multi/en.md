---
title: "One tuned agent matched every team of agents"
deck: "On the newest models tested. On the older ones, the teams still won."
figureCaption: "cheaper at best, and as much faster"
---

## what

Five researchers at the University of Cambridge and Google Cloud AI Research put the assumption to a controlled test: that splitting a job across several agents, each with its own instructions and its own context window, beats tuning one. They compared both designs on reasoning, business automation, document research and software engineering, across four models.

On the two newest ones tested, Claude Sonnet 5 and Gemini 3.8 Flash, the single agent matched or beat every team in every benchmark, usually for less money — up to three times less — and with up to three times lower median latency. It also matched or beat teams designed by people and published as results, on four benchmarks. Teams won only on the older or weaker models, Sonnet 4.6 and Qwen3-235B, where a fresh context for each helper offsets stopping too early or stalling on long runs.

## why

Teams of agents are sold as the way to get more out of a model, and they cost more to run. The paper's reading is narrower than the headline: given the same compute at answer time, on these models no team beat the same workflow run in one context. The authors suggest tuning one agent first and adding more only when a controlled comparison shows they earn their keep.

## unknown

Only the authors have run this. The paper is 32 pages, posted without peer review, and one of the two laboratories involved makes a model in the comparison. It covers four models and four families of task, so it says nothing about the ones left out, and the finding is pinned to a moment: what changed is that the models got better at staying coherent over long runs, so the next model could move the answer again.
