# Green Software Planner

**Live app:** [Green Software Planner](https://mstouttech.github.io/Green-Software-Project-Planner/)

## Introduction

Green Software Planner is an interactive guide for developers who want to make more sustainable software choices. Its eight-stage kanban board follows a sample project from early requirements through operation and review. Use the checklist to explore options and see how different choices might affect a project's environmental impact.

The percentages come from authored estimates. Grid levels use an approximation based on local hour, not a live feed. Treat these numbers as prompts for investigation; measure your system before making sustainability claims.

## Features

### Eight-stage board

Move through eight stages of a sample software project. Each stage has a checklist, progress indicator, and resources related to its work. The example project is a neighborhood garden guide.

### Project intake and flags

Choose project attributes such as whether the project uses AI, handles personal data, or serves a particular region. The flags update the checklist to surface relevant considerations.

### Impact readout and confidence model

The impact readout groups estimated effects by data, compute, running time, energy, and avoided work. Measurement items contribute to coverage and confidence; checking more unmeasured items does not raise confidence.

**Notable pattern:** Confidence follows measurement coverage, not the number of checked boxes. The readout labels unverified, low, medium, or high confidence based on how much of the estimate is backed by measurement.

### Grid-aware bar

The grid-aware bar shows an approximate local grid level, with automatic and manual settings. Its level is an authored approximation based on local hour, not a live carbon-intensity feed.

### Emissions ticker

The small ticker cycles through page-transfer, energy, and emissions estimates. Transfer and request counts are based on the built HTML, JavaScript, CSS, SVG, PNG, and WebP assets, not measurements of actual visits; caching and network compression can differ. Energy is estimated from transfer, and carbon remains unmeasured until a sourced grid intensity is available.

Footer images load lazily when the browser considers them near the viewport. The build-based ticker and budget still count all of those assets, even when a visitor never scrolls to them.

The Website Carbon footer badge loads its script from unpkg and sends the current page URL to Website Carbon for an independently calculated, cached estimate. Its third-party requests and transfer are not included in the ticker or local build budget; its result can differ from the ticker and change over time.

When the badge cannot show a result, it displays the owner's reported previous result of 0.01g CO2/view and cleaner than 99% of pages tested. Its measurement date is unavailable; this manually maintained fallback is not a live estimate.

The Digital Beacon footer badge loads a script from Digital Beacon and sends the current page URL to its badge service for a separate, cached estimate. Its third-party requests and transfer are also excluded from the ticker and local build budget.

### Resource sheets

Open resources for the current board stage, or browse additional guidance in "Beyond the board." The footer also includes website flair and a warming-stripes graphic for Los Angeles.

**Notable pattern:** The footer is rendered once and kept in place when the board updates. This avoids rebuilding its links and graphic every time checklist state changes.

### Theme toggle

Switch between system, light, and dark themes. Your theme choice is saved locally in the browser.

## Tech Stack

- **Language:** TypeScript
- **Build tool:** Vite
- **Styles:** Plain CSS with custom properties
- **Tests:** Node.js built-in `node:test` runner
- **Deployment:** GitHub Actions and GitHub Pages
- **Page approach:** No UI framework, webfonts, or analytics

## Local Setup

Use the Node.js version in `.node-version`, then install dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Build the production site:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

Run the project's type, test, emissions, and budget checks:

```sh
npm run verify
```

To refresh `src/data/emissions-measured.json`, run:

```sh
npm run emissions
```

This command builds the site first, then measures the generated assets and writes the results to the JSON file. Run `npm run build` again to include the new figures in the deployed site. The values describe that build, not live traffic or hosting emissions.

## Packages / Dependencies

### Runtime

There are no runtime npm dependencies. The site uses browser APIs and its bundled application code.

### Build

- **vite** — serves the app during development and builds the production site.

### Tooling

- **typescript** — checks the TypeScript code.
- **@types/node** — supplies Node.js types for scripts and tests.
- **ui-ux-pro-max-cli** — design and interface reference tooling used during development.
