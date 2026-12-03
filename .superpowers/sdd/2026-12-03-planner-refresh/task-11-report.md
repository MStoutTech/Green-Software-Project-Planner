# Task 11: GitHub Pages deployment

## Result

Implemented repository-side Pages deployment for `/Green-Software-Project-Planner/`.
Commit: `1aa9e6e` (`Configure GitHub Pages deployment`).

## Changes

- Added `vite.config.ts` with base `/Green-Software-Project-Planner/`.
- Added `.github/workflows/deploy.yml` to build on pushes to `main` or manual dispatch, upload `dist`, and deploy with GitHub Pages actions.
- Added empty `public/.nojekyll`.
- Added smoke tests for the Vite base, workflow publication configuration, and `.nojekyll`.

## Verification

- TDD red: before adding the implementation, `node --test tests/smoke.test.ts` reported the expected missing `vite.config.ts`, deploy workflow, and `.nojekyll` failures.
- `npm.cmd run build`: passed; output used the configured project base. The build-generated change to `src/data/emissions-measured.json` was restored and excluded from the commit.
- `npm.cmd test`: 207 passed, 0 failed.
- Preview: started only `npm.cmd run preview -- --host 127.0.0.1`; `http://127.0.0.1:4173/Green-Software-Project-Planner/` returned HTTP 200, as did its generated JavaScript and CSS assets. Stopped the specific Vite process (PID `39208`) and confirmed port `4173` no longer had a listener. Port `5173` was not touched.
- `git diff --cached --check`: passed; commit contains only the four Task 11 implementation/test files.

## Scope and follow-up

No GitHub repository, remote, push, Pages setting, or publication was created or changed. The GitHub account is unavailable and no remote is configured; deployment therefore remains unverified on GitHub. The user must perform the GitHub-hosted setup and later live-data refresh steps from the task brief.

## Round 1 fix

- Added a smoke assertion requiring the exact `workflow_dispatch:` key; changed `.github/workflows/deploy.yml` to include the colon.
- RED: `node --test tests/smoke.test.ts` — `# tests 4`, `# pass 3`, `# fail 1`; workflow assertion failed because input had `workflow_dispatch` without `:`.
- GREEN: `node --test tests/smoke.test.ts` — `# tests 4`, `# pass 4`, `# fail 0`.
- Full suite: `npm.cmd test` — `# tests 207`, `# pass 207`, `# fail 0`.
- Fix commit: `eca208b` (`Fix workflow_dispatch YAML syntax`).
- No build, server, remote, or publication operation was performed for this fix.
