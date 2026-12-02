# Task 12 report — green build gates

Status: complete. Task 12 only.

## Changes

- Added `scripts/check-budget.mjs`: recursively reads regular files in `dist/`, gzips each with `node:zlib`, totals `js`, `css`, `html`, and `other`, prints the size/request table, and exits non-zero when any specified limit is exceeded.
- Added `npm run budget`; extended `npm run verify` to run it after the build.
- Added the requested CI workflow using Node `22.18.0`, npm cache, typecheck, tests, build, and budget.
- Added `docs/green-checklist.md` with 36 CORE rows from Stages 3–6 (`s3`: 14, `s4`: 12, `s5`: 5, `s6`: 5). Each row cites implementation or test evidence and states gaps, unmeasured items, or host responsibilities without treating illustrative impact bands as measured carbon.
- Added the exact Task 12 structural check at `docs/superpowers/plans/checks/task12.sh`.

## RED / GREEN and verification evidence

- **RED:** Ran `bash docs/superpowers/plans/checks/task12.sh` before adding the deliverables. It failed for missing `scripts/check-budget.mjs`, `.github/workflows/ci.yml`, and `docs/green-checklist.md` (as expected). Because the checklist was absent, the check also reported an empty row count.
- **GREEN, fresh build:** `npm run build && npm run budget` succeeded. Build emitted 3 files: `index.html` 0.71 kB (gzip 0.41 kB), CSS 2.38 kB (gzip 0.96 kB), JS 111.27 kB (gzip 35.75 kB). Budget report: JavaScript 34.75 KB / 45 KB; CSS 0.94 KB / 8 KB; HTML 0.40 KB / 6 KB; other 0.00 KB; total 36.09 KB / 60 KB; 3 / 5 requests; `budget OK`.
- **Over-limit behavior:** Temporarily added a random 48 KiB JavaScript probe under `dist/`. `npm run budget` printed JavaScript 82.78 KB / 45 KB, total 84.13 KB / 60 KB, 4 / 5 requests, then `budget exceeded` and exit code 1. Removed the probe; final build output contains only the 3 generated files.
- **Task check:** `bash docs/superpowers/plans/checks/task12.sh` printed `task12 OK`.
- **Whole gate:** `npm run verify && bash docs/superpowers/plans/checks/task1.sh && bash docs/superpowers/plans/checks/task7.sh && bash docs/superpowers/plans/checks/task12.sh` succeeded. Typecheck passed; 109 tests passed, 0 failed; build succeeded; budget passed with the table above; structural checks printed `task1 OK`, `task7 OK`, and `task12 OK`.
- `git diff --check` was clean. Checklist count validation found 36 rows and 36 unique IDs.

## Self-review

- Limits are the brief’s exact 45 KB JavaScript, 8 KB CSS, 6 KB HTML, 60 KB total gzipped transfer, and 5 files; none were raised. Budget uses built assets, not source estimates.
- Every ordinary file under `dist/` is included recursively and assigned by extension; unrecognized extensions count toward `other` and total. Missing/unreadable `dist/` fails rather than reporting a false zero.
- CI has no deployment step. Checklist rows distinguish build-time gzip measurement from actual host compression, flag unmeasured runtime/device carbon or performance, and do not claim host configuration that this repository cannot prove.
- No dependencies, `.gitignore`, source documents, workbook, `docs/idea.html`, or unrelated worktree files were changed. The existing dev server was left running.

## Fix round 1 — T12-I1

Finding: `.mjs` and `.cjs` assets were categorized as `other`, bypassing the JavaScript-specific limit.

- **RED:** Created a temporary 12 KiB random `dist/budget-probe.mjs`, then ran `npm run budget`. Before the fix it reported JavaScript `34.75 KB / 45 KB`, Other `12.02 KB`, Total `48.12 KB / 60 KB`, 4 requests, and incorrectly printed `budget OK` (exit 0).
- **GREEN:** Classified `.js`, `.mjs`, and `.cjs` under `js`. With the same probe, `npm run budget` reported JavaScript `46.77 KB / 45 KB`, Other `0.00 KB`, Total `48.12 KB / 60 KB`, 4 requests, printed `budget exceeded`, and exited 1.
- Removed the temporary probe; verified `Test-Path 'dist\budget-probe.mjs'` returned `False`.
- Post-fix `npm run budget` on the real build: JavaScript `34.75 KB / 45 KB`, CSS `0.94 KB / 8 KB`, HTML `0.40 KB / 6 KB`, Total `36.09 KB / 60 KB`, 3 requests; `budget OK`.
- Post-fix `npm run verify` passed: typecheck, 109 tests (109 pass, 0 fail), build, and budget. `bash docs/superpowers/plans/checks/task12.sh` printed `task12 OK`.
- Fix is limited to extension classification. Deferred Task 12 minors were not changed.
