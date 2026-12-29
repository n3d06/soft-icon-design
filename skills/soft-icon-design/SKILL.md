---
name: soft-icon-design
description: Design an original SVG icon set with a soft, rounded, thin-stroke look, from the first few pilot icons to a full library with a searchable gallery, sprite and JS module. Use this whenever someone wants icons drawn, redrawn, softened, extended or made consistent, says an icon feels too sharp, heavy or different from the rest, shows a screenshot and wants "icons that feel like this", or asks for an icon library, icon pack or icon font of their own. Also for requests in Vietnamese such as "vẽ icon", "thiết kế bộ icon", "bo mềm icon", "làm thư viện icon". Not for picking an existing icon package, app logos or illustrations.
---

# Soft icon design

Good icon sets are mostly consistency. One grid, one stroke and a handful of radii, applied without exception, do more than any clever drawing. This skill gives you those rules, a way to work with the person, and tools to catch what the eye misses.

Work in this order: understand the look, draw a small pilot, adjust it together, then expand. Drawing a hundred icons before anyone has agreed on the corner radius means redrawing a hundred icons.

## 1. Understand the look

If there is a reference, put into words what makes it feel that way, since "soft" can come from different things:

- stroke width relative to size (1.5 px at 18 px is light, 2 px is firm)
- round caps and joins
- how large the outer corner radii are, and whether tips are pointed or curved
- proportions: a sidebar icon in a landscape frame feels different from one in a square frame
- how much is left out
- colour: warm off-white on dark grey looks softer than pure white

Small screenshots hide details. Say what you cannot see, and offer variants instead of guessing silently.

### Style may be borrowed, drawings may not

A thin rounded stroke is a style, and anyone may use it. The files and drawings of a particular set belong to someone. So:

- Draw from the rules below and from the real object, not by tracing or converting someone's SVG or font.
- Do not extract icons or fonts from a website or app. A file with no licence is not free to use: without one, all rights stay with its owner.
- If the person wants an existing set, check its licence and tell them. A project's own licence often excludes its bundled icons; look for a separate notice.
- For less universal objects, choose your own metaphor (an open book rather than the same row of leaning books). A magnifier or a trash can will resemble every other one, and that is fine.

## 2. Fix the rules

Defaults that work well for a soft interface set. Change them if the reference calls for it, but then change them for all icons.

| Rule | Value |
|---|---|
| Grid | `viewBox="0 0 18 18"` |
| Stroke | 1.5, `stroke-linecap="round"`, `stroke-linejoin="round"`, no fill |
| Colour | `currentColor` only |
| Drawing area | paths stay within 2 to 16, usually 2.75 to 15.25 |
| Outer corners | radius 2.25 to 3 |
| Small inner boxes | radius 1 to 1.75 |
| Pointed tips (chevrons, code brackets) | arc of radius about 1.5 |
| Gap between parallel strokes | 3.5 centre to centre, never under 3 |
| Dots | filled circle, radius 0.8 to 1.1, `stroke="none"` |

The width on screen is `stroke × shown size ÷ grid`: a 24-grid set with stroke 2 shown at 18 px is also 1.5 px. Keep this in mind when comparing sets.

Read [references/geometry.md](references/geometry.md) before drawing. It has the shared frames, the formula for soft tips, and optical corrections.

## 3. Draw a pilot of about 12

Take the icons the person actually needs, often the ones in their screenshot. Without such a list: menu, sidebar, back, forward, plus, search, folder, book, plug, more, chat, code. This mix covers frames, circles, diagonals, tips and dots, so it shows whether the rules hold.

Copy `assets/starter/` to a folder of the person's choosing. Its `icons.mjs` holds all drawings, and `node build.mjs` writes `dist/` (single SVG files, sprite, JS module, gallery). It has no dependencies.

Show the pilot three ways, because each reveals other problems:

1. large (about 54 px), for the shapes;
2. at 16, 18, 24 and 32 px, for legibility;
3. in a realistic menu next to text, for weight and rhythm.

Say which icons you think are weakest. It invites useful feedback and is usually right.

## 4. Adjust together

Feedback is often short ("the sidebar is off", "softer"). Turn it into geometry:

- **"Not like the reference"**: compare proportions first, then radii, then details. Offer two or three labelled variants (A, B, C) side by side if the reference is unclear.
- **"Softer"**: larger radii at tips and corners, not a thinner stroke.
- **"Lighter"**: a thinner stroke, detached inner marks, fewer details.
- **"Too busy"**: remove a stroke before making anything smaller.

Show before and after next to each other, large and at real size. When one icon changes, change its relatives too: softening `back` without `forward` leaves a pair that does not match.

## 5. Expand to a library

[references/inventory.md](references/inventory.md) lists about 130 useful icons by group, with a construction hint for the tricky ones. Agree on the scope if the person has not said; "a full library" for an interface is about 100 to 150.

- Reuse frames: every file icon shares one file outline, every folder one folder. Define them once as constants and add the inner mark.
- Draw in families (all arrows, all files, all circles) so that siblings match.
- Give every icon a plain name and search words in the person's language.
- Keep names stable once delivered.

## 6. Check with tools and with your eyes

```
node build.mjs
node <skill>/scripts/check.mjs dist/svg
```

The script measures every drawing including its stroke, and reports what is clipped, off centre, or breaks the rules on colour, caps, joins and stroke width. A reported offset can be intended: a play triangle or a tag is allowed to sit a little to one side.

Then look. Take a screenshot of the gallery with any browser that is available, at normal size and again larger, and go through it row by row. The script cannot see that two strokes merge into a blob at 16 px, that a gear looks like a flower, or that one icon is heavier than its neighbours. If no browser is available, say that the icons were not checked visually.

## 7. Deliver

Hand over the gallery, the SVG files and the source with its build script, so the set can grow. Put them where the person will keep them, not only in a temporary folder.

Say honestly what was tested. Mention an icon font only as a choice: it needs strokes turned into outlines first, which fixes the stroke width, while SVG keeps it adjustable. If the set will be shared, ask which licence it should have; that decision is theirs.
