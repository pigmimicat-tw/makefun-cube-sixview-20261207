# Six-view cube solver

Entry for the [make.fun Rubik cube solver bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

Deterministic two-phase search across three cube axes and their inverse states. Each cube first gets a baseline solution. Six additional searches, capped at 1,500,000 nodes each, try to shorten it. Every accepted solution is replayed against the original cube. Search budgets count nodes, never elapsed time. Lookup tables are computed at runtime.

## Run

Requires Node.js 22.18 or newer. No dependencies or network access.

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Reads `<input>/<id>/cube.txt`, writes `<output>/<id>/solution.txt`.

## Validation, 2026-12-07

Local Node.js 22.22.0 on macOS, using the official kit's scorer:

| Dataset | Baseline score | Entry score | Solved |
| --- | ---: | ---: | ---: |
| Official practice | 585405 | 696723 | 10/10 |
| Additional generator set, seed 20261207 | 582655 | 665559 | 10/10 |
| Additional generator set, seed 20261208 | 600446 | 740589 | 10/10 |
| Additional generator set, seed 20261209 | 606434 | 757734 | 10/10 |

Additional sets use the official subject generator with a seeded LCG, not the official final draw. They are smoke tests, not statistically representative evidence. Each ten-cube candidate run took about 2.5 seconds locally; the hosted sandbox can be slower. Final instances are unknown and no ranking or reward is guaranteed.

## Attribution

`cube.mjs` and `twophase.mjs` are the official MIT-licensed make.fun two-phase baseline, derived from cubejs 1.3.2. LICENSE and NOTICE preserve upstream copyright and provenance. The multi-view search driver is this entry's addition.
