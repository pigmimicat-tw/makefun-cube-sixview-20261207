# Six-view cube solver

An entry for the [make.fun Rubik cube solver bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

Deterministic two-phase search over three axes and their inverse states. A verified baseline solution provides a fallback; bounded additional searches select a shorter verified solution. Search budgets count nodes, not elapsed time. All lookup tables are computed at runtime.

Uses the official MIT-licensed two-phase baseline; copyright and provenance are preserved in LICENSE and NOTICE. This entry includes code only, no conversation transcripts, credentials, or private user data.

## Run

Requires Node.js 22.18 or newer. No dependencies or network access.

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Reads each `<input>/<id>/cube.txt`, writes `<output>/<id>/solution.txt`.

Practice score and holdout verification are documented after local validation. Practice results do not guarantee a final ranking or reward.
