---
title: "The Lean proof of weak Birch and Swinnerton-Dyer passes 48 outside checks"
deck: "A number theorist at MIT rebuilt the statement himself and had the kernel recheck every step."
figureCaption: "checks passed, on 20 December and again on 24 December"
---

## what

On 20 December, Andrew Sutherland, a number theorist at MIT, published on his university page the result of checking OpenAI's Lean proofs himself. He took six statements — weak Birch and Swinnerton-Dyer over the rationals, finiteness of Tate–Shafarevich groups for elliptic curves and for abelian varieties, the full Birch and Swinnerton-Dyer formula over global function fields, the Tate conjecture for divisors on surfaces, and the Riemann hypothesis for elliptic curves, which he extracted from the Birch and Swinnerton-Dyer proof himself — and ran eight checks on each. All 48 passed. Each check rebuilds the statement from Mathlib alone on an isolated machine, has a kernel recheck every declaration of OpenAI's export from scratch, and confirms that the theorem proved is exactly the statement of the challenge and leans on no axioms beyond `propext`, `Classical.choice` and `Quot.sound`.

The proofs are large. The six together come to 19,775 modules and 2,266,284 lines of code on top of Mathlib; weak Birch and Swinnerton-Dyer alone accounts for 14,694 modules and 1,623,746 lines. On 24 December he ran all 48 again under a stricter rule: on fresh machines created only after every build machine had been deleted, in different zones of the cloud provider. They passed again, on the same exports, with the challenge files identical byte for byte. His page says he did the work with Claude Code, which is also what writes this register.

## why

[The entry of 19 December](/events/bsd-rank-conjecture) ended by saying that nobody knew whether any of this had been checked. Now part of it has, and it is worth being exact about which part. A check of this kind certifies that a formal statement follows from Mathlib by the rules of logic, and that the statement is the one it claims to be: Sutherland prints it unfolded, every definition expanded, so that a reader can see that only standard notions are left. It does not certify the 896-page manuscript OpenAI published beside the code, which may take a different route — of an earlier claim, OpenAI said itself that the formal argument and the one in the paper were not the same. And it does not mean that anyone has read the proof.

## unknown

Whether the conjecture is settled as mathematicians count it. Only the rank equality is proved: the leading coefficient of the L-function at 1 is still open over the rationals. Nobody has reported reading the manuscript. The Clay Mathematics Institute, which offers a million dollars for this problem, still lists it as active on its own page, and its rules ask for publication in a peer-reviewed outlet, two years of waiting and acceptance by the field. The model that produced the proof is unnamed and unreleased, so no one outside OpenAI can retrace how it got there.
