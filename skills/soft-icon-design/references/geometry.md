# Geometry for soft icons

All numbers are for an 18 × 18 grid and a stroke of 1.5. For another grid, multiply by `grid / 18`.

## Contents

1. Placing strokes
2. Shared frames
3. Soft tips
4. Arcs and mirroring
5. Optical corrections
6. Frequent faults

## 1. Placing strokes

A stroke of 1.5 reaches 0.75 to each side. With its centre on .75 or .25 its edges land on whole pixels at 18 px, so long straight lines are crisp: `2.75`, `15.25`, `3.25`, `14.75`. For a single line through the middle, use 9 and accept slight softness; symmetry matters more.

Leave at least 1.5 of empty space between the edges of two strokes. That is 3 between their centres; 3.5 is better.

## 2. Shared frames

| Frame | Shape |
|---|---|
| Circle | `<circle cx="9" cy="9" r="6.25"/>` |
| Square | `<rect x="2.75" y="2.75" width="12.5" height="12.5" rx="3"/>` |
| Landscape (window, terminal, sidebar) | `<rect x="2" y="3.5" width="14" height="11" rx="2.5"/>` |
| Portrait (phone) | `<rect x="4.75" y="2" width="8.5" height="14" rx="2.25"/>` |
| File | `M10.25 2.5h-4A2.25 2.25 0 0 0 4 4.75v8.5a2.25 2.25 0 0 0 2.25 2.25h5.5A2.25 2.25 0 0 0 14 13.25v-7Z` plus the fold `M10.25 2.5V5a1.25 1.25 0 0 0 1.25 1.25H14` |
| Folder | `M2.75 6A2.25 2.25 0 0 1 5 3.75h1.9c.6 0 1.15.25 1.55.7l.75.8c.28.3.7.5 1.1.5H13A2.25 2.25 0 0 1 15.25 8v4A2.25 2.25 0 0 1 13 14.25H5A2.25 2.25 0 0 1 2.75 12Z` |

The circle and the square have the same width on purpose. A landscape frame is wider and lower, so its area stays similar.

A detached inner mark looks lighter than a line that touches the frame. For a sidebar: `M5.5 6.75v4.5` inside the landscape frame.

## 3. Soft tips

`stroke-linejoin="round"` only rounds the outside of a corner by half the stroke. A chevron drawn with a plain corner still looks sharp. Replace the corner with an arc:

1. Choose the chord `c`, the distance between the two points where the arc begins and ends. 2.1 looks soft, 0.7 only takes the edge off.
2. With `t` the angle by which the direction turns, the radius is `r = c / (2 · sin(t / 2))`. For a right-angled chevron `r = 0.707 · c`, so `c = 2.1` gives `r = 1.485`.
3. The arc bulges past its chord by `r · (1 − cos(t / 2))`. An arrow's shaft ends there.

A soft chevron to the left, and its arrow:

```
M10.75 4.5 7.3 7.95a1.485 1.485 0 0 0 0 2.1l3.45 3.45
M15 9H4M7.75 4.5 4.3 7.95a1.485 1.485 0 0 0 0 2.1l3.45 3.45
```

For the arrow, the chord is at x = 4.3 and the bulge is 0.435, so the tip is at 3.865 and the shaft goes to 4.

Use the same radius for all chevrons, arrows and code brackets. Small arrowheads inside other icons may use about 1.

## 4. Arcs and mirroring

`a rx ry rotation large sweep dx dy`: sweep 1 turns clockwise on screen. A quarter circle from a line going right to one going down is `a2 2 0 0 1 2 2`.

If an arc's radius is too small for its end points, the renderer enlarges it silently and the corner no longer runs smoothly into the lines. For a quarter circle both `dx` and `dy` must equal the radius.

To mirror left and right: replace absolute x by `18 − x`, negate relative dx, and flip every sweep flag.

## 5. Optical corrections

- **Triangles** (play) look off centre when their box is centred. Move the mass, not the box: about 0.5 towards the tip.
- **Circles** look smaller than squares of the same width. Keep the difference small, or let the circle reach 0.25 further.
- **Diagonals** look heavier. Leave a little more room around them.
- **Dots** in a row need a radius of about 1.1 to match a 1.5 stroke; dots inside a frame need 0.8 to 1.
- **Lines of different length** (menu) feel more relaxed than equal ones, if the design wants that.

A soft gear is easier to calculate than to draw: take 32 points at `r = 5.65 + 0.85 · cos(8a)` and join their midpoints with quadratic curves, using the points as controls. Add a circle of radius 2.1. A larger amplitude gives clearer teeth.

## 6. Frequent faults

- The frame is almost square where the object is wide, so the icon looks like something else.
- Corner radii are so large that a box turns into a blob: 3 is the limit for a 12.5 frame.
- A detail works at 54 px and closes up at 16 px. Remove it.
- Two icons use a different version of the same frame.
- A dot inherits the stroke and becomes twice as large. Set `stroke="none"`.
- A hard-coded colour does not follow the theme.
