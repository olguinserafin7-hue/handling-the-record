---
name: Sticky beat inline links
description: Inline thread/external links in StickyChapter must be re-wired for each beat-type render branch (text, quote, archive, image, ...). There is no shared wrapper that applies them by default.
---

**Rule:** Whenever StickyChapter renders any field on a beat that may carry `inlineThreadLink` or `inlineExternalLink` (typically `headline` or `body`), that branch must wrap the field through both `renderBodyWithInlineLink(...)` and `renderBodyWithExternalLink(...)` and pass a `handleInlineNavigate` that calls `saveMainThreadPosition` before navigation. Plain string interpolation drops the link without any TS error.

**Why:** Inline link support was retrofitted branch-by-branch in StickyChapter. The data model (`inlineThreadLink` / `inlineExternalLink` on every beat type) makes it look ambient, but each rendering branch is independent. A beat type whose branch was never updated will accept the link in data and silently render the bare text — caught only by visual QA. This bit the closest-images subthread link on the chapter-09 quote beat.

**How to apply:**
- Adding a new beat type, or a new field on an existing beat type that may carry the link: apply both helpers in that branch and add the `linked-story-beat` className when an inlineThreadLink is present (used for the dotted-underline-on-hover affordance).
- Authoring data with an `inlineThreadLink` / `inlineExternalLink`: visually confirm the link appears for that exact `beat.type` + field combo. The link word must occur in the target string; the external helper uses `lastIndexOf` (single match) and the thread helper uses `split` (every match becomes a link).
- `LightChapter` is a separate component; the same rule applies there independently.
