---
name: Bulk font-size passes need direction-check
description: When doing a global typography legibility pass across many inline-styled components, every fontSize change must be classified as bump-up or floor-up — never edit blind. Inline `fontSize: "Xrem"` strings look identical whether they belong to a body paragraph, a nav link, or an eyebrow label.
---

The rule: before changing any `fontSize` value, read at least the parent element and the surrounding JSX (5–10 lines) to know whether it is **body narrative** (must be ≥17px / ~1.0625rem), a **caption/credit** (~11–12px / 0.72rem floor), a **small label/nav** (~11–13px), or a **display title** (leave alone). The same `clamp(1rem, 1.6vw, 1.15rem)` string can be either the main subthread body paragraph or a tertiary back-link — you cannot tell from the string.

**Why:** On the Handling-the-Record typography pass, I shrank `SubthreadPage` main `section.type === "text"` body from `clamp(1rem, 1.6vw, 1.15rem)` to `0.78rem` because I assumed the string at the top of the file was a back-link, when it was the primary narrative body for every subthread page. Architect review caught it, but only after the broken state was checkpointed.

**How to apply:**
- Safe to do as a sed/bulk operation: **flooring** small label/caption fontSizes (e.g. `s/0.(5|55|56|58|6|62|65)rem/0.72rem/`). These can only get more readable, never less, and the visual role of a sub-0.72rem fontSize is almost always a label.
- Never safe to do as bulk: **body clamp bumps**. Always individual edits with surrounding context read first.
- After any typography pass, ask the architect (`code_review` skill) to specifically verify "is any narrative body still below the brief's minimum?" — they will catch direction-reversal regressions you cannot see from a single screenshot.
- Brief's reference targets for this project: body ≥17–18px, captions ~12px, nav ~13px, editorial overlay `clamp(1.75rem, 3vw, 3.6rem)`.
