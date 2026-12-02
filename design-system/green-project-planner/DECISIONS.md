# Task 7 candidate decisions

## Required style brief

- **Shape:** cards and buttons have rounded corners; borders are thin (1px) lines, never heavy or filled.
- **Headings:** thick, chunky, pop-like, monospace. Headings carry the personality; body text stays quiet.
- **Icons and illustrations:** outline style only — hand-drawn, precise, "blueprint" or ink-drawing. No filled glyphs, no photographic imagery, no stock illustration.
- **Tone:** approachable for a beginner. A fun visual that shows design can also be sustainable, without becoming childish.
- **Finish:** clean with a techy feel. Restraint over decoration.

## Generator outcome and decision

The exact Step 1 query completed, but its output identified a **Developer Tool / IDE** with a **FAQ/Documentation Landing** pattern. The plan's one fallback query also completed and produced the same off-topic category/pattern. The raw generated `MASTER.md` was rejected at the user's direction; it is not retained as design guidance. This `MASTER.md` is manually curated as a constraint-compliant review edition, not regenerated output. No further generator retry.

## Required rejections and overrides

- Reject the generated Google Fonts URLs and CSS `@import`; use only the two local font stacks in `src/styles/base.css`.
- Reject **Dark Mode (OLED)** as the default and its “Light mode default” anti-pattern. The product is light-first, with dark support as a user preference.
- Reject the generated palette as the base. Preserve exactly `#616A3F` Dusty Olive, `#848854` Palm Leaf, `#1D1C18` Carbon Black, `#E4F8FA` Azure Mist, `#B0AF6A` Dry Sage, `#D5F4B1` Tea Green. Use only the plan's contrast-checked derived token values; the MASTER lists those exact values.
- The generated dark text pairs `#F8FAFC` / `#0F172A` (17.06:1), `#F8FAFC` / `#1B2336` (14.98:1), and `#94A3B8` / `#272F42` (5.21:1) pass on their named surfaces. The white modal did not specify a text color; applying its generated `#F8FAFC` foreground would yield 1.05:1. Reject that unresolved contrast treatment. Required final token pair minima are recorded in MASTER and checked by the plan's Task 7 test.
- Reject GSAP/ScrollTrigger, its plugin, and any framework, component, or animation library recommendation. Reject glow, large shadows, blur, layout-shifting transforms, and scroll reveal where they conflict with the restrained brief.
- Reject generic Heroicons/Lucide/Simple Icons recommendations because they do not guarantee outline-only artwork. Require outline-only icons; the prescribed sprite is inline SVG.
- Override the generated 2px secondary-button border to 1px. Retain the rounded-shape direction only within the style brief.
- Reject external font/runtime requests. No generated Google Fonts or GSAP request is permitted.
- Reject “power efficient”/OLED claims as unsupported green-software claims. Preserve the plan rule: any sustainability claim needs a date, guidelines title and URI, and criteria met; every emissions or efficiency number must be labelled as an illustrative estimate. Do not claim measured savings or total sustainability without evidence.

## Scope and approval gate

MASTER is a manually curated review candidate; `kanban-preview.html` is a throwaway visual companion sample. No production tokens, styles, icons, tests, or checks were created. Production implementation remains blocked on human approval.
