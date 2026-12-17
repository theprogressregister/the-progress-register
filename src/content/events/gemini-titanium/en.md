---
title: "Google says its security model found 140 unknown flaws in Chrome"
deck: "Gemini Titanium is not public. It goes only to vetted partners, and every figure comes from Google."
figureCaption: "previously unknown flaws reported in Chromium's code"
---

## what

Google has presented Gemini Titanium, a model built to find software flaws and write the patches for them. Chrome's security team used CodeMender, its automated discovery and patching agent, to put Titanium through Chromium's C++ code: the model turned up 140 flaws nobody knew about, and 5 times as many verified flaws as competing models of its class, which Google does not name. Google says its patches were better than those of the other leading models it tested in more than 97% of cases. Titanium is not inside CodeMender yet; Google says it will be in the coming weeks.

The security firm Wiz tried it on systems it was authorised to attack. By its account the model went from a clue buried in a JavaScript file to a working bypass of an internal proxy, reaching cloud systems without credentials, in 15 minutes — where 370 hours of earlier agent runs had turned up nothing critical.

## why

Chrome's pipeline shipped more than 2,000 security fixes during 2026. A model that raises that rate matters, but the same skill runs backwards: whatever finds a flaw can exploit it. That is why Google is not releasing this one, and is handing it out through a tier that vets who gets in.

## unknown

Google has not said which versions of Chromium were affected, whether any of the 140 flaws reached builds people were running, or which models it measured itself against. Nobody outside its approved partners can run Titanium, so none of these numbers can be checked from outside.
