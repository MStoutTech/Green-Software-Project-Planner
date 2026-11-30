# Green Software Project Kanban

Reference document for a developer-facing Kanban board organised around a sustainable project lifecycle. It lists only practices that are specifically green or sustainable and commonly deprioritised. Sources: the W3C [Web Sustainability Guidelines](https://www.w3.org/TR/web-sustainability-guidelines/) (Group Note Draft, 16 October 2026), the Green Software Foundation [Green Software Patterns](https://patterns.greensoftware.foundation/) catalogue, and [Susty Icons](https://sustyicons.com/why-use-susty-icons/), checked 25 November 2026.

## Priority marks

| Mark | Meaning |
| --- | --- |
| **◆ CORE** | Do it on every project. The card does not clear the stage without it. |
| **◇ IF** | Do it only when the matching flag is set on the card. When the flag is absent, record the one-line reason it does not apply. |
| **○ STRETCH** | Do it where the team has leverage — region choice, budget, vendor influence. Recorded as a known gap, not a failure. |

## Applicability flags

Set these on each card at intake. They pull the `◇ IF` items in or leave them out.

`ui` · `data` (any persistent store) · `ai` (build-time or runtime) · `k8s` · `media` (images, video, animation) · `auth` (accounts, personal data) · `traffic` (public, high-volume) · `third-party` (vendors or services outside the team's control)

## How the sources map onto the stages

The two sources are cut differently, and the difference is what makes them work together. The WSG is organised by role — User Experience, Web Development, Hosting and Infrastructure, and Business and Product — with testable success criteria under each guideline, a separate Impact Ratings supplement scoring guidelines by people, planet and prosperity impact over a stated timeframe, and conformance claimable at success-criterion, guideline, section or full level. The Green Software Patterns catalogue is organised by lifecycle — Requirements, Architecture, Design, Development and Operations — with 53 patterns (Requirements 3, Architecture 11, Design 1, Development 25, Operations 13), each a named change with a proposed solution and an instruction to measure the impact after applying it. So the WSG supplies the criteria that tell you what good looks like at each stage and can be tested; the patterns supply the specific change and the stage it belongs to. The WSG's Business and Product criteria and the Requirements patterns land in Ideation & Requirements; Hosting and Infrastructure criteria and the Architecture patterns land in Architecture; the single Design pattern is too thin to carry a stage, so Design leans on the WSG User Experience section; Web Development criteria and the 25 Development patterns cover Development and Testing & optimisation; Hosting and Infrastructure criteria and the 13 Operations patterns cover Deployment and Operations & maintenance. Three gates have no dedicated pattern set and must be written from the team's own criteria: Testing & optimisation, Deployment and Retirement & reuse. WSG conformance rules also constrain reporting: a claim needs a date, the guidelines title with its URI, and the list of criteria met, and partial improvement must not be presented as evidence of total sustainability — that is greenwashing.

## Stage 1 — Ideation & Requirements

◆ CORE
- [ ] Score the request with RICE (Reach, Impact, Confidence, Effort) and attach the result
- [ ] Apply YAGNI: name the features deliberately not being built
- [ ] Answer three questions in writing: do we need it, do we need to build it or can it be sourced, does it need AI to build or to run
- [ ] Record the energy and security consequence of sourcing rather than building: third-party processing, encryption overhead, trust boundary
- [ ] Declare the measurement plan before design freezes — metric, baseline, target, tool, reporting destination
- [ ] Name the source of every emissions number: the measurement tool, the vendor disclosure or the model used (CO₂.js, SCI), and mark estimates as estimates
- [ ] Record the region and any published energy data for each service or supplier the numbers depend on
- [ ] Write down what data will not be collected
- [ ] Declare redundancy and availability targets as a deliberate energy cost, since replicas and failover draw power permanently

◇ IF
- [ ] `ai` — justification for a model at all; model card; where inference runs; prompt and data governance
- [ ] `auth` — retention schedule and the energy cost of encryption acknowledged as a trade-off
- [ ] `third-party` — request region, energy data and procurement evidence from the vendor, and mark it verified or unverified
- [ ] `traffic` — expected request volume and peak profile, which decides caching and hosting strategy

○ STRETCH
- [ ] Set a carbon budget per user journey, or an SCI-style intensity target in gCO₂e per functional unit

## Stage 2 — Architecture and technology selection

◆ CORE
- [ ] Choose serverless, managed service, container or self-hosted, and record the energy rationale
- [ ] Select the region closest to the user base and note its grid intensity if known
- [ ] Design stateless: no session affinity, idempotent handlers, retries that do not duplicate work
- [ ] Queue non-urgent processing off the request path
- [ ] Scale logical components independently rather than as one unit
- [ ] Define cache boundaries at design time: what is cached, where, for how long, invalidated how
- [ ] Add circuit breakers and backpressure so failure degrades instead of amplifying retries
- [ ] Map the data flow: what is stored, transmitted, duplicated and expired
- [ ] Budget dependencies: count them, inspect transitive weight, and check maintenance and release cadence so the stack runs for years rather than months
- [ ] Match instance and hardware type to measured load, not to peak-plus-headroom
- [ ] Record hosting region and any published PUE or energy figures for each chosen service

◇ IF
- [ ] `ai` — edge inference where latency and transport cost justify it; right-sized accelerators and instance types; on-demand execution instead of always-warm endpoints; orchestration capped to the minimum model calls; pre-trained models and transfer learning over training from scratch; efficient ML framework and inference runtime chosen explicitly; training and inference data stored in formats optimised for sequential read
- [ ] `k8s` — autoscale on demand metrics such as queue depth or concurrency rather than CPU alone
- [ ] `data` — storage format and compression chosen for read and write cost, with a TTL on every table
- [ ] `traffic` — CDN and edge caching in the design; server-side rendering for high-traffic templates
- [ ] `ui` — framework weighed by bundle size and hydration cost, not familiarity
- [ ] `third-party` — exit plan if the vendor disappears, changes terms or raises emissions

○ STRETCH
- [ ] Carbon-aware routing between regions for batch or deferrable workloads

## Stage 3 — Design

◆ CORE
- [ ] System-first typography: limit families and weights, subset fonts, use the system stack where possible
- [ ] SVG icons only — inline or sprite, never icon fonts; apply the icon practice below
- [ ] Dark mode shipped as a user preference, with any energy claim made only where it has been measured
- [ ] Lite or low-data mode
- [ ] Media policy fixed before components are built: modern formats (AVIF or WebP), responsive `srcset`, lazy by default, no GIF, no autoplay video
- [ ] Accessibility built into the component, not audited later: semantic markup, visible focus order, native controls over custom widgets, and respect for `prefers-reduced-motion`
- [ ] Page-weight and interaction budget set per template
- [ ] Copy edited for payload: shorter text, no duplicated wording, no decorative filler
- [ ] Specify behaviour for slow networks and low-end devices, not the designer's laptop

### SVG icon practice

The constraint is byte count and rendering cost, not file format. An icon's cost is the number of drawing commands the browser must parse and rasterise, multiplied by the number of icons on screen.

◆ CORE
- [ ] Stroke-first: one stroked path using `stroke-width`, `stroke-linejoin` and `stroke-linecap`, rather than filled "outline" shapes that trace both sides of a line and duplicate the geometry
- [ ] Whole-number coordinates: no decimal places, except a single `.5` where the geometry genuinely requires it — excess precision adds bytes and forces renderer work that cannot improve accuracy
- [ ] Simpler paths: quadratic beziers where they fit, redundant points removed, and complex component shapes reused instead of redrawn where the transformation is simple
- [ ] Only visual attributes that affect appearance — no translate-by-zero, no baked-in rotation used once; accessibility attributes (`aria-label`, `title`, `role`) stay
- [ ] One grid and one viewBox across the whole set so icons align and scale predictably at small sizes and can be bulk-styled, packed and replaced without visual drift

◇ IF
- [ ] `ui` `traffic` — sprite sheet: `<symbol>` definitions in one external file, cached once and reused across pages, instead of separate linked SVG image files downloaded per instance
- [ ] `ui` — generate weight, colour and size variants from a single source so the set stays consistent and unique symbol IDs are not duplicated

○ STRETCH
- [ ] Use a set already built to these constraints — Susty Icons publishes an average of about 200 bytes per icon against sets that run to multiple kilobytes (the project's own figure; its formal test results were still pending)

◇ IF
- [ ] `media` — poster frames and captions instead of autoplay; bitrate ladder defined
- [ ] `ui` — progressive enhancement for maps, charts and interactive widgets
- [ ] `auth` — forms that avoid repeated submission and validation round trips

○ STRETCH
- [ ] A low-carbon mode that drops imagery and third-party scripts on request

## Stage 4 — Development

◆ CORE
- [ ] No work on the request path that can be deferred, cached or precomputed
- [ ] Flatten critical request chains; async network calls instead of synchronous blocking ones
- [ ] Set a request-count budget per page and per journey and audit against it
- [ ] Keep the DOM small and main-thread work low; animate with CSS transforms rather than JavaScript
- [ ] Remove unused CSS and JavaScript; tree-shake; delete dead components
- [ ] Compress transmitted data (Brotli or gzip), compress stored data, reduce payload size
- [ ] Serve static assets with long-lived immutable cache headers
- [ ] Resize and optimise images, serve modern formats, defer offscreen images
- [ ] Terminate TLS at the border gateway so backend compute is not spent on handshakes
- [ ] Keep deployed environments to the minimum the work needs — idle environments draw power
- [ ] Track only the data declared in Stage 1
- [ ] Server-side render high-traffic pages

◇ IF
- [ ] `ai` — tight, direct prompts; right-sized and energy-efficient models; a split of a cheap model to gather and a stronger one to reason; agent orchestration capped so no unnecessary model calls occur; the AI Fluency frame applied (Delegation, Description, Discernment, Diligence) with a 20-60-20 split of planning, working and review
- [ ] `ai` — batch or cache identical inference requests rather than re-running them
- [ ] `ui` — reuse already-optimised components rather than rebuilding them per feature

○ STRETCH
- [ ] A shared library of optimised components so the next card starts ahead

## Stage 5 — Testing & optimisation

◆ CORE
- [ ] Measure on a throttled network and a low-end device — the client device carries most of the energy, and a fast laptop hides it
- [ ] Measure payload weight, request count and main-thread time per template
- [ ] Estimate energy and carbon per request or per journey, recording the tool and the date
- [ ] Turn performance and weight budgets into CI checks so regressions fail the build
- [ ] Compare against the Stage 1 baseline and record the delta

◇ IF
- [ ] `ai` — measure tokens, model calls and inference time per task; compare model sizes on the real workload
- [ ] `media` — measure delivered bytes per image or video variant
- [ ] `data` — measure query cost, indices actually used, and storage growth

○ STRETCH
- [ ] Test on older hardware and slower networks that represent the actual audience

## Stage 6 — Deployment

◆ CORE
- [ ] Host with scale-to-zero or on-demand capacity rather than always-on
- [ ] Configure CDN and cache headers correctly; immutable assets; HTTP/2 or HTTP/3
- [ ] Deploy only changed artifacts, cache build dependencies, and skip rebuilds of unchanged output
- [ ] Serve media through an image CDN with responsive variants; never upscale
- [ ] Confirm the environment count and its idle cost before going live

◇ IF
- [ ] `traffic` — static generation at build time; drop client hydration where interaction is not needed
- [ ] `ai` — route inference to the lowest-carbon region available
- [ ] `media` — pre-generate the bitrate ladder instead of transcoding on demand
- [ ] `third-party` — verify the CDN and host region pinned in the live configuration, not just the contract

○ STRETCH
- [ ] Deploy in a region chosen for grid intensity where latency permits

## Stage 7 — Operations & maintenance

◆ CORE
- [ ] Monitor request volume, allocated versus actual CPU, and storage growth
- [ ] Right-size compute against average and peak utilisation measured separately
- [ ] Scale applications and Kubernetes workloads down or to zero when idle
- [ ] Delete or auto-expire unused storage, snapshots, logs and orphaned volumes
- [ ] Remove unused assets and unused services from the estate
- [ ] Extend service life: update dependencies and keep the running system alive rather than forcing a rewrite or hardware replacement
- [ ] Shed low-priority traffic under load instead of scaling up to serve it
- [ ] Keep circuit breakers active in production
- [ ] Keep AI off the runtime hot path unless a model genuinely belongs there

◇ IF
- [ ] `k8s` — scale on the demand metric that matters (queue depth, concurrency); time-shift cron jobs to low-carbon hours
- [ ] `ai` — carbon-aware scheduling and region selection for batch inference; optimise power draw for edge inference
- [ ] `data` — storage utilisation review and retention enforcement check
- [ ] `third-party` — annual necessity review; terminate unused seats and services

○ STRETCH
- [ ] Publish a sustainability statement with dates, metrics and the criteria met

## Stage 8 — Retirement & reuse

◆ CORE
- [ ] Set a decommission date and own it
- [ ] Redirect or retire DNS and traffic so residual requests stop
- [ ] Decide archive versus delete per data set and record the decision
- [ ] Shut down environments, projects, service accounts, scheduled jobs and paid seats
- [ ] Delete backups and replicas, not just the primary
- [ ] Reuse what remains valuable: components, content, hardware, licences
- [ ] Measure the saving — energy, cost, seats, storage — and record it

◇ IF
- [ ] `ai` — retire fine-tuned models, embedding stores and inference endpoints
- [ ] `third-party` — confirm contract exit and data deletion in writing
- [ ] `data` — verify retention obligations before deletion

○ STRETCH
- [ ] Open-source the reusable parts so the next project starts ahead
