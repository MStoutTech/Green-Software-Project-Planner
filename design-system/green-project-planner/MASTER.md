# Green Project Planner — design system review candidate

> **REVIEW CANDIDATE ONLY.** This constraint-compliant edition was manually curated after rejecting the off-topic generator output. It is not production CSS. Token and icon implementation remains blocked on user approval.

## Product and page direction

A calm, light-first kanban planner for one example software project moving through eight lifecycle stages. Make the current stage, its checklist, an illustrative impact readout, and a few relevant resources easy to scan. The board is the product—not a marketing or FAQ landing page. Keep labels plain, explanations short, and inapplicable conditional work visible with its reason.

### Required style brief

- **Shape:** cards and buttons have rounded corners; borders are thin (1px) lines, never heavy or filled.
- **Headings:** thick, chunky, pop-like, monospace. Headings carry the personality; body text stays quiet.
- **Icons and illustrations:** outline style only — hand-drawn, precise, "blueprint" or ink-drawing. No filled glyphs, no photographic imagery, no stock illustration.
- **Tone:** approachable for a beginner. A fun visual that shows design can also be sustainable, without becoming childish.
- **Finish:** clean with a techy feel. Restraint over decoration.

## Palette and contrast

The six supplied colors are the fixed base palette; generated colors are not substitutes:

| Color | Name | Base role |
|---|---|---|
| `#616A3F` | Dusty Olive | links, accent text on approved surfaces |
| `#848854` | Palm Leaf | dark-mode accent text; large text and borders on Azure Mist only |
| `#1D1C18` | Carbon Black | body text on approved surfaces and dark background |
| `#E4F8FA` | Azure Mist | light background and dark-mode text |
| `#B0AF6A` | Dry Sage | fill/border only; never text |
| `#D5F4B1` | Tea Green | light tinted surface |

Use these measured pairs and limits; do not infer new pairings by taste:

| Pair | Contrast | Permitted use |
|---|---:|---|
| Carbon Black on Azure Mist | 15.51:1 | body text |
| Carbon Black on Tea Green | 14.13:1 | body text |
| Carbon Black on Dry Sage | 7.46:1 | body text on a tinted surface |
| Dusty Olive on Azure Mist | 5.25:1 | links, accent text |
| Dusty Olive on Tea Green | 4.78:1 | links, accent text |
| Palm Leaf on Carbon Black | 4.57:1 | accent text in dark mode |
| Palm Leaf on Azure Mist | 3.39:1 | large text and borders only |
| Dusty Olive on Carbon Black | 2.96:1 | never text |
| Dry Sage on Azure Mist | 2.08:1 | never text; borders and fills only |
| Dusty Olive on Palm Leaf | 1.55:1 | never adjacent as states |
| Azure Mist on Tea Green | 1.10:1 | never adjacent as states |

Dry Sage is never a text color. Azure Mist and Tea Green are never two states of the same control; neither are Dusty Olive and Palm Leaf. Body text must meet 4.5:1 on every surface; focus indicators and visible borders must meet 3:1 against their adjacent background.

### Exact Task 7 token values

These are the plan's contrast-checked derived values, not alternatives. The Step 3 contrast test is the production verification gate.

| Token | Light | Dark (`prefers-color-scheme: dark`) |
|---|---|---|
| `--color-bg` | `#e4f8fa` | `#1d1c18` |
| `--color-surface` | `#f2fcfc` | `#2d2c28` |
| `--color-ink` | `#1d1c18` | `#e4f8fa` |
| `--color-muted` | `#3c3f2a` | `#c6c896` |
| `--color-line` | `#818650` | `#7d7c4d` |
| `--color-accent` | `#616a3f` | `#9baf78` |
| `--color-accent-soft` | `#dcf6d6` | `#313324` |
| `--color-warn` | `#b0af6a` | `#42412c` |
| `--color-info` | `#d1e2d9` | `#4b523e` |
| `--color-focus` | `#616a3f` | `#9baf78` |

| Token | Exact value |
|---|---|
| `--space-1` | `0.25rem` |
| `--space-2` | `0.5rem` |
| `--space-3` | `0.75rem` |
| `--space-4` | `1rem` |
| `--space-5` | `1.5rem` |
| `--space-6` | `2rem` |
| `--radius` | `12px` |
| `--radius-sm` | `6px` |
| `--border-thin` | `1px` |
| `--measure` | `68ch` |

Using the Task 7 Step 3 luminance formula, the minimum required body-text contrast is 4.74:1 in light mode and 4.70:1 in dark mode; minimum accent contrast is 5.25:1 and 5.85:1; focus contrast is 5.25:1 and 5.85:1. The light/dark page border ratios are 3.50:1 and 3.95:1. Do not weaken these pairs.

## Typography and implementation constraints

Use only the local font stacks already present in `src/styles/base.css`:

- Headings, numbers and statistics: `ui-monospace, "Cascadia Mono", "SF Mono", Consolas, "Liberation Mono", monospace`.
- All other text: `Verdana, "DejaVu Sans", "Bitstream Vera Sans", Geneva, Tahoma, sans-serif`.

No Google Fonts, webfonts, `@font-face`, `@import`, CDN, analytics, embed, iframe, preconnect, or automatic third-party request. No framework runtime, hydration, component library, animation library, or added runtime dependency. Keep the rendered interface static and use native HTML/CSS. External resource links, if used by the product, are user-initiated and open with `target="_blank" rel="noopener noreferrer"`.

Light is the default. Dark support is a `prefers-color-scheme: dark` preference, not a dark-only design or a JavaScript toggle. Provide a clearly visible `:focus-visible` indicator. Avoid motion; honor `prefers-reduced-motion` with the Task 7 rule: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }`.

## Board components

- Header: short example-project name and a clear planner identity.
- Stage navigation: all eight lifecycle stages; current stage is unmistakable and keyboard/focus states are visible.
- Impact readout: every emissions or efficiency number is explicitly labelled **Illustrative estimate**; never imply a measured result.
- Checklist: show applicable items, and keep each inapplicable `IF` item visible but disabled with its reason inline.
- Resources: compact, relevant cards; external destinations load only after a user follows a link.
- Use only outline SVG icons with `stroke="currentColor"`, `fill="none"`, simple whole-number geometry, and no external source.

## Green-software and content integrity

Every sustainability claim needs a date, the guidelines title with its URI, and the criteria met. Partial improvement must never be presented as total sustainability. Every emissions or efficiency number must be labelled as an illustrative estimate wherever it appears. Do not assert power savings, carbon reductions, or environmental benefits without the required evidence.

Pinned content counts remain eight stages; 113 checklist items distributed `14, 18, 21, 16, 9, 10, 14, 11`; 258 stage resources; 100 beyond-the-board resources; 358 resources total.

---

**Status:** review candidate only. Production tokens, icon sprite, CSS, tests, and checks await user sign-off.
