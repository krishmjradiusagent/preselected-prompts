# Claude Design prompt — MEL Prospecting Instructions templates

Paste the prompt below into Claude Design, attached alongside `wireframe.html`, `wireframe-animatic.html`, and `ui.html`.

---

Design the **AI Prospecting Instructions** section inside my existing MEL Prospecting screen in this Figma file. Integrate into the current page — do not redesign the rest of the form; the existing screen is the source of truth for chrome, spacing, and components (Radius UI 3.0 only).

The three attached files are the spec. `ui.html` is the target look, `wireframe.html` documents all 9 states, `wireframe-animatic.html` shows the interaction live.

What it is: four template chips above the existing Instructions textbox — **Communication style, My script, Follow-up workflow, Boundaries & handoff** (sparkle icon, pill shape). Chips **stack**: each click appends its template to the textbox; picked chips stay highlighted as provenance. Templates drop in with highlighted `[bracket tokens]` — each bracket is a **usable default**, not an empty slot: click to edit inline, Enter keeps the suggestion. Once all tokens resolve, it's plain editable text.

Rules: 240-char hard limit — live counter, amber at 220, red + save blocked over 240. Unfilled token at save → inline warning ("MEL will read [2 weeks] literally"), never a modal. Free-typed text and templates mix freely.

States to produce as variants: default (empty + chips), chip hover with template preview tooltip, one template inserted with pending tokens, token editing inline, two templates stacked, all filled (plain text, amber count), over limit, unfilled-token save warning.

Keep it dense and quiet — chip row 28px, body 13px, no new colors beyond the existing primary.
