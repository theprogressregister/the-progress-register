---
title: "Google credits a team of agents with eight mathematical results"
deck: "Experts checked them, says Google, or Lean 4 did. Which of the eight got which kind of check is not in the post, and only one names the mathematicians who did it."
figureCaption: "the provable factoring bound, where it had sat since 1992"
---

## what

Google Research has detailed Cogentic, a system that sets several Gemini-based agents on open mathematical problems the way a research group divides work, and has listed eight results it says came out of it over recent months, across number theory, algorithmic economics, game theory, learning theory, combinatorics and complexity.

Two are in number theory. The best *provable* time for splitting a whole number into its primes had not moved from L_N[1/2] since 1992, while the method used in practice is only believed, not proved, to reach L_N[1/3]; the system is credited with closing that gap, and separately with a first deterministic algorithm below exponential time and with breaking a twelve-year barrier for discrete logarithms in one family of fields. Working with the number theorist Carlo Pagano, it is credited with settling the first new exact case since 1971 in a set of averages predicted by Cohen and Lenstra. Two more are in game theory: a polynomial-time algorithm for a 1/5-approximate equilibrium of any two-player game, against 1/3 before, which Google calls the largest improvement in nearly twenty years, and a result on how slowly a classic learning model converges. The other four are in learning theory, combinatorics and complexity, among them a case of the Erdős–Hajnal conjecture and a bound on reconstructing a graph from its pieces.

The faster factoring algorithm does not factor anything faster. Google says so itself: in practice it is much slower than the methods in use, and the advance is in what can be proved rather than in what it can do. The eight are a selection, with a catalogue kept on a project page, so the number is a floor.

## why

The day before, a paper argued that one well-tuned agent matched teams of agents on the newest models, and for less money; this register has that entry too. Here a team of agents is credited with eight results across six fields. Neither claim has been settled by anyone outside the group that made it, and the question of which shape of system does this work better is not decided by either.

## unknown

Which of the eight got which kind of check. Google writes that the results "are either verified by human experts or formally machine-checked end-to-end in Lean 4", and never says which were which: of the eight, only a case of the Erdős–Hajnal conjecture names the mathematicians who verified it, Junehyuk Jung and Joonkyung Lee. A write-up is linked for each result, but the post does not say which carry a Lean proof. It says nothing at all about peer review or journals, so nothing can be concluded either way from its silence, and it gives no compute cost and no run time. On three of the items — the Erdős–Hajnal paths, the convergence result and the deterministic factoring algorithm — the post says humans were working on the same ground at the same time, and credits Tung H. Nguyen with having proved the general case of the paths first; the entry's headline bound is next door to one of those three.
