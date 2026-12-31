# Calculation verification

Both cases use invented measurements and a common datum. Elevations are centreline values, not high-side or low-side pipe rim levels. Lengths are axial; diameters are internal/nominal drilled diameters.

## Case A — vertical pile

Inputs: top elevation 10 m, pile length 12 m, socket length 2 m, cut-off and pour top 8 m, rebar top 8.5 m, bottom clearance 0.25 m, stock 13 m, casing ID 1 m, socket diameter 0.5 m, allowance 10%.

Manual checks:
- Steel toe = 10 − 12 = −2 m.
- Socket bottom = −2 − 2 = −4 m.
- Rebar bottom = −4 + 0.25 = −3.75 m.
- Cage length = 8.5 − (−3.75) = 12.25 m. Geometric stock surplus = 0.75 m.
- Pour length = 8 − (−4) = 12 m.
- Casing filled length = 10 m and socket filled length = 2 m.
- Gross concrete volume = π/4 × (1² × 10 + 0.5² × 2) = 8.247 m³; with 10% allowance = 9.071 m³.

## Case B — inclined pile (default demonstration)

Inputs: top 12 m, inclination 15° from vertical, steel length 18 m, overall drilled length 21 m, cut-off/pour top 9 m, rebar top 9.15 m, clearance 0.25 m, stock 20 m, casing ID 0.600 m, socket diameter 0.450 m.

Let c = cos(15°) = (√6 + √2)/4 ≈ 0.965925826.

| Output | Independent calculation | Expected |
|---|---|---:|
| Socket length | 21 − 18 | 3.000 m |
| Steel toe | 12 − 18c | −5.387 m |
| Socket bottom | 12 − 21c | −8.284 m |
| Rebar bottom | 12 − (21 − 0.25)c | −8.043 m |
| Rebar length | 21 − (12 − 9.15)/c − 0.25 | 17.799 m |
| Stock surplus | 20 − rebar length | 2.201 m |
| Pour length | 21 − (12 − 9)/c | 17.894 m |
| Gross concrete | π/4 × (0.6² × (pour length − 3) + 0.45² × 3) | 4.688 m³ |

## Automated checks

The regression script compares the app engine to the independent calculations above (absolute tolerance 1e−8) and checks reverse-solving for pile length and top elevation, zero socket, a pour ending inside the socket, and rejection of invalid angle, socket length and pour elevation. These checks passed.

## Scope

The tests verify mathematical consistency under the stated simplified geometry. They do not establish suitability for a project, construction safety, structural capacity, or compliance with project specifications. Independent review by a qualified engineer and project-specific checks remain necessary.
