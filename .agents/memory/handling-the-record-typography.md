---
name: Handling the Record typography system
description: All editorial type sizing for the handling-the-record artifact comes from 8 canonical CSS classes; components must not set font-family/font-size/line-height inline.
---

The `artifacts/handling-the-record` artifact uses a fixed set of canonical typography classes defined in `src/index.css`: `.hero-title`, `.chapter-title`, `.story-beat`, `.linked-story-beat`, `.body-copy`, `.method-note-body`, `.caption`, `.eyebrow`, `.inline-thread-link`.

**Rule:** components consume these via `className=`. Inline `style` may only set color, margin/padding, maxWidth, textAlign, fontStyle (italic), and per-case `opacity: 1` overrides where the default `.caption` opacity is too dim against dark backgrounds. Do NOT set `fontFamily`, `fontSize`, `letterSpacing`, `lineHeight`, `textTransform`, or `fontWeight` inline — change the class.

**Why:** the editorial brief requires a restrained NYT-style hierarchy with exact clamp ranges. One-off inline font clusters silently drift away from the system and flatten the hierarchy. A code review caught a half-finished sweep that left bespoke `fontFamily`/`fontSize` blocks in SubthreadPage, SubthreadsIndexPage, and Nav — they had to be re-swept.

**How to apply:**
- New components: pick the closest canonical class. If nothing fits, add a new class to `index.css` (don't inline a one-off).
- `.linked-story-beat` shares sizing with `.story-beat` so linked and non-linked beats read identically.
- `.inline-thread-link` uses `color: inherit` and `text-decoration-color: currentColor` so it works on both ivory and dark backgrounds — never hard-code a hover underline color.
- `.method-note-body` is intentionally same-size-or-slightly-larger than `.body-copy` (per spec), even though that looks inverted to a generic reviewer.
- Subtitles/decks that are smaller display serif (not titles, not body) are the one accepted exception — keep them as a small inline cluster using `var(--font-serif-display)` or `var(--font-serif-body)` so they stay theme-bound.
