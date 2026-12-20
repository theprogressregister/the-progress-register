---
title: "A model's claim on Birch and Swinnerton-Dyer, merged in forty-five seconds"
deck: "OpenAI calls these manuscripts raw research data, not finished papers."
figureCaption: "lines added, and approved in forty-five seconds"
---

## what

On 19 December, OpenAI added four manuscripts to its public mathematics repository. The first claims the rank conjecture of Birch and Swinnerton-Dyer for every elliptic curve over the rationals: that the rank of the curve equals the order of vanishing of its L-function at 1. The other three claim the Riemann hypothesis for those curves and their symmetric powers, the finiteness of Tate–Shafarevich groups for abelian varieties over number fields, and the Tate conjecture for divisors in positive characteristic.

The author is not a person. The repository says its manuscripts come from an unnamed internal OpenAI model, and the company writes that they are best understood as raw research data rather than polished academic papers, at different stages of checking. The change arrived as one request touching 23,659 files, with about 3.8 million lines added, opened and merged by OpenAI's own accounts forty-five seconds apart.

## why

Birch and Swinnerton-Dyer is one of the seven Millennium Prize problems, each carrying a million dollars from the Clay Mathematics Institute. OpenAI is not claiming all of it: the repository states that the rank result over the rationals leaves the leading coefficient undetermined in general, and points to an earlier paper of its own that gives the full formula in Selmer coranks zero and one. Over global function fields, it says, the paper on the Tate conjecture does yield the whole formula, together with finiteness of Tate–Shafarevich groups for every abelian variety.

## unknown

Whether any of it has been checked. Of the new files, 23,600 are Lean, but the engineer who posted them writes that he compared the theorem headings against the solutions and did not run Lean himself. The formalisation also stops short of what the manuscripts claim: the higher symmetric powers are outside it, and the Tate result is machine-checked only for smooth projective schemes of dimension at most two over finite fields. Even a check that had been run would certify that the written statement follows from the written steps, not that anyone understands why.
