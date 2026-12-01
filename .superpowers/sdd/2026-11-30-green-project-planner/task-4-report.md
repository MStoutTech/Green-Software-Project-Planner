# Task 4 Report

## TDD RED

Command: `node --test tests/impact.test.ts`

Result: FAIL as intended. `ERR_MODULE_NOT_FOUND` for `src/data/impact.ts`, confirming the test was exercising the missing Task 4 implementation.

## TDD GREEN

Commands:
- `node --test tests/impact.test.ts`: PASS, 17 tests.
- `npm.cmd run verify`: PASS. Typecheck passed; full suite passed 35 tests; Vite production build passed.

## Self-review

- Created exactly `src/data/impact.ts`, `src/model/impact.ts`, and `tests/impact.test.ts`.
- `ITEM_CATEGORY` contains exactly 113 entries, with stage distributions and all twelve overrides matching the brief.
- `combine` uses diminishing returns and clamps to `[0, 100)`.
- `estimate` separates measured coverage from reduction headline/category values and derives confidence from coverage.
- Unknown selected IDs contribute nothing.
- Pre-existing unrelated changes were not modified or staged.

## Round 1 Fix Report

Changed:
- `estimate` now uses own-property lookup before reading `itemCategory` and `overrides`, so inherited names such as `toString`, `constructor`, and `__proto__` are treated as unknown IDs and inherited overrides are ignored.
- Added focused regressions for inherited category names and inherited override lookup.

TDD RED:
- `node --test tests/impact.test.ts`
- 17 existing tests passed, 2 new inherited-property tests failed: inherited category names threw `Cannot read properties of undefined (reading 'push')`; inherited override lookup produced `NaN` bands.

TDD GREEN:
- `node --test tests/impact.test.ts`
- PASS, 19 tests.

## Round 2 Fix Report

Changed:
- Corrected the inherited-override test fixture by constructing a `Record<string, ImpactCategory>` with `Object.create(null)` and defining an own `toString` property with `"data"`.
- Kept `{}` as the overrides argument.

Verification:
- `node --test tests/impact.test.ts`
- PASS, 19 tests.
- `npm run typecheck`
- PASS, `tsc --noEmit` exited successfully with no diagnostics.
