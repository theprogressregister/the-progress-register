---
title: "OpenAI gives a model that writes exploits to a vetted list"
deck: "Its two documents on the model, published the same day, disagree on one of the scores."
figureCaption: "of ExploitBench Plus cases where it got code running in Chrome's renderer, from a known flaw"
---

## what

On 21 December OpenAI announced GPT-6.2 Cyber, which it calls its strongest model for finding exploits, patching the bugs behind them and then attacking its own patches. It is not on general sale: it goes through the API and Codex to vetted members of Daybreak Red, the offensive tier of the company's security programme. Those members also get GPT-6.3 Astra with fewer refusals, though OpenAI says that model keeps restrictions on certain offensive tasks.

On ExploitBench Plus, which tests whether a model can turn a known flaw into code execution inside Chrome's renderer, OpenAI reports 82.7 per cent against 63.5 for Gemini Titanium and 36.5 for Claude Mythos 5.2. On RemoteExploitBench, at maximum reasoning effort, it says the model finished 100 per cent of the tasks where GPT-6.3 Astra finished 0 per cent, and adds that it expects the Astra models to refuse those requests. On ExploitGym Hardened it reports 75.4 per cent against 78.3 on the unhardened version, a fall of 2.9 points. For the same comparison on GPT-6 Cyber, the announcement says 13.7 points and the system card, published the same day, says 11.4.

## why

An outside firm has now run this model. OpenAI's system card reports that Irregular tested it on two benchmarks, that it solved 2 of 18 challenges in the top Elite difficulty tier where GPT-6.2 Astra solved none, the first OpenAI model to solve any, and that during the testing it found previously unknown high-severity flaws in browsers, phones and cloud databases, whose disclosure Irregular is coordinating. On DeepBinary, OpenAI's own evaluation against 12 Windows kernel targets, it prices what the model found at 1.13 million dollars using Microsoft's published bounty rates, against 1.04 million for GPT-6.2 Astra.

## unknown

Which of the two numbers is right. The announcement and the system card give different figures for the same comparison, neither corrects the other, and OpenAI has not said which stands. Irregular's results reach the public through OpenAI rather than through Irregular. The same system card records where the model got worse: 89.3 per cent on agentic biology refusals against 98.7 for GPT-6.2 Astra, and it stops less often than that model when stopping is the right call. And nothing says how many of the flaws it reports have been fixed, or whether the vendors concerned recognise the bounty estimate.
