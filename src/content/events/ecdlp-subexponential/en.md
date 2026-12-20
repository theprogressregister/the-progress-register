---
title: "A machine-written paper lowers the bound on elliptic-curve keys"
deck: "The server that hosts it records that no person has understood it."
figureCaption: "Zhang's constant, improved the next day"
---

## what

Elliptic curves protect Bitcoin keys and much of the web's traffic. Their safety rests on a sum that is slow to reverse: the best general method known, Pollard's rho, needs about the square root of the number of possible keys.

On 16 December, Eike Kiltz deposited a preprint claiming a running time of L[1/2, 2] on any elliptic curve, improving the L[1/2, √12] that Kaiyi Zhang had claimed the day before. The server labels the text as primarily machine-generated and records that no part of it has been checked and understood by a person; the tool named is OpenAI Codex 6.3. Kiltz also signs an earlier paper, with seven co-authors from Ruhr University Bochum and the Max Planck Institute for Security and Privacy, that reaches a subexponential time by another route, through Boolean tensor networks. These are not two groups converging on the same answer: one author is in both.

## why

Neither paper says the keys in service are in danger, and neither says they are safe: each speaks only about its own method. Kiltz writes that large hidden constants currently make his attack impractical against P-256 and secp256k1, and the group of eight puts its estimated crossover with Pollard's rho far beyond deployed curves such as P-256, P-521 and Ed25519. What would move, if the bounds hold, is the floor rather than the risk: the square root would no longer be where the best known method stops.

## unknown

Nobody outside has checked either claim. The earlier paper does carry a Lean 4 formalisation, but its own documentation says the running time is not modelled and that the OpenAI contraction theorem the speed rests on is neither stated nor assumed: what the machine checks is that the algorithm works, not that it is fast. Kiltz's bound has no check of any kind. And this is a crowd rather than a duel — his own reference list cites several claims from 2026 in the same direction, including one from the same day with a constant of √6.
