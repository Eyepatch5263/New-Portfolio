# AI Product Ops Research — Design & Delivery Plan

---

# Portfolio Redesign — Design & Delivery Plan

## Three stylistic approaches

### Theme Name: Field System
An airy, editorial portfolio built like a technical field notebook: cream paper, survey-grid lines, and cobalt annotations. It makes systems thinking feel deliberate, calm, and collectible.
**Probability:** 0.04

### Theme Name: Night Shift Studio
A dark, cinematic builder portfolio with saturated terminal-green signal lines and oversized product stills. It would feel intense, immersive, and unmistakably developer-native.
**Probability:** 0.08

### Theme Name: Product Atlas
A bright, sculptural portfolio that treats every project as a map of a product decision. It uses mineral colors, typographic scale shifts, and an asymmetric gallery to make technical work approachable.
**Probability:** 0.06

## Chosen approach: Field System

**Design Movement:** Contemporary editorial design fused with technical field notes and cartographic information design.

**Core Principles:** The work must lead; metrics should read as proof, not decoration; every section needs a distinct cadence; interface mechanics should look intentionally engineered without becoming a terminal-themed cliché.

**Color Philosophy:** Chalk `#F5F0E7` establishes a human, legible canvas. Near-black `#131720` gives technical precision. Cobalt `#2F5BEB` carries action, links, and information architecture. A single vermilion `#ED6845` flag highlights project impact and points of human attention.

**Layout Paradigm:** An asymmetric project atlas rather than a centered marketing landing page. A narrow information rail stabilizes the viewport while wide work panels break into the page as sequential case-study entry points.

**Signature Elements:** Coordinate-like section labels, small evidence stamps, hairline grid fragments, and cobalt route lines connecting information.

**Interaction Philosophy:** Interactions should reveal hierarchy and project depth. Work tiles lift into a case-study preview; the navigation tracks context. Any animation signals movement through a system, never decoration for its own sake.

**Animation:** Use 180–260ms custom ease-out transitions, subtle line-draw reveals, and concise project-card hover translations. Animate transform and opacity only, with reduced-motion support.

**Typography System:** Fraunces provides the human, editorial contrast in major display moments; Space Grotesk makes product titles compact and engineered; IBM Plex Mono is reserved for metadata, system labels, and tags. Avoid Inter.

**Brand Essence:** A systems-focused software engineer’s portfolio that makes technical decisions feel tangible to collaborators, founders, and hiring teams. Personality: precise, curious, grounded.

**Brand Voice:** Headlines are compact observations, not generic slogans. Project CTAs point toward proof. Example lines: “A system is only elegant when people can use it.” “Open the decision trail.”

**Wordmark & Logo:** A single-coordinate-style prismatic mark—a small tilted square inside an open orbit—paired with the exact `pratyush.works` wordmark in mono type; no generic default-font logo.

**Signature Brand Color:** Atlas cobalt `#2F5BEB`.

### Field System route extensions

Project-list pages will use an asymmetric “field catalog” with numbered work cards, a small project-type filter, and evidence-first summaries. Project detail pages will use a wide briefing header, a left-side project index, an outcome / constraint rail, and narrative blocks for the problem, decision, system, and next move. The current generated work visuals will anchor the three featured projects; minor projects will use graphic index fields rather than repeated image placeholders.

The writing index will use a compact research-library layout, retaining the repository’s engineering and technology categories and their original metadata. Article pages will feature a route-aware back link, reading metadata, clear content hierarchy, and a related-notes footer rather than a generic blog-card landing screen. All subpages will share the Field System wordmark, ink-and-chalk palette, cobalt action state, and the same clear route back to the portfolio root.

## Style Decisions

- Article pages remain **field reports** below the hero: every major source section receives a coordinate label, observation marker, evidence treatment, or route fragment.
- Cobalt is reserved for information, action, and source path; vermilion is reserved for cautions and human attention.
- Original repository titles and source content are retained. The library may use compact observational display labels, but it must not overwrite authored headlines or fabricate claims.
- Images, tables, diagrams, and code are always presented as annotated source artifacts rather than unframed generic blog media.

## Three stylistic approaches

### Theme Name: Evidence Ledger
Very warm editorial documentation with paper textures, hard rules, and signal colors. It makes the work feel auditable rather than decorative.
**Probability:** 0.07

### Theme Name: Control Room
Dark operations interface with live counters, dense panels, and sharp status colors. It frames the assignment as an always-on research system.
**Probability:** 0.03

### Theme Name: Field Notes
Human research notebook with generous margins, handwritten annotations, and a calm archive-like rhythm. It emphasizes judgment and discovery.
**Probability:** 0.09

## Chosen approach: Evidence Ledger

**Design Movement:** Swiss editorial design crossed with modern research operations: strict typographic hierarchy, visible evidence trails, and asymmetry used to make the reading path feel intentional.

**Core Principles:** Every claim gets a source; headline insights precede raw rows; visual density increases only where comparison is useful; human judgment is shown as part of the system rather than hidden behind automation.

**Color Philosophy:** Warm paper is the base because the page should feel like a working evidence ledger. Ink black carries trust and legibility. Signal orange marks gates, exceptions, and human attention. Cobalt blue marks agent-produced structure and confirmed paths.

**Layout Paradigm:** A left-anchored reading rail with staggered evidence blocks, a compact insight band, and an expandable research matrix. Avoid centered marketing composition; the page should feel like a field report pinned to a wall.

**Signature Elements:** Numbered evidence markers, orange correction strokes, cobalt pipeline connectors, and a recurring small square “proof” stamp.

**Interaction Philosophy:** Interactions reveal evidence and reduce uncertainty. Hovering or focusing on a row surfaces its source; filters narrow the matrix without hiding the headline; motion is brief and functional.

**Animation:** Use 180–240ms ease-out transitions for row highlighting, marker reveals, and section entrances. Stagger only grouped evidence cards. Respect reduced motion.

**Typography System:** Display: Space Grotesk, 700–800 for headlines. Body: IBM Plex Sans for dense explanatory text. Mono: IBM Plex Mono for counts, statuses, URLs, and agent logs. Headlines are sentence-case and compact; labels use small uppercase with generous tracking.

**Brand Essence:** A transparent research system that turns 100 app-integration questions into build-vs-outreach decisions for product and platform teams. Personality: rigorous, candid, operational.

**Brand Voice:** Headlines are decisive but qualified. CTAs and labels sound like an analyst leaving a useful trail. Example lines: “The fastest path is not the broadest API.” “Open the evidence, then decide.”

**Wordmark & Logo:** Use the generated interlocking loop-and-arrow symbol as a proof mark; pair it with the plain-text name “Ops Ledger” only in lockups, never as the primary graphic.

**Signature Brand Color:** Signal orange `#F26A3D` — used sparingly for gates, caveats, and human review.

## Research and verification decisions

The case study will show a runnable Python agent that starts from a 100-app seed list, fetches public documentation pages, asks a structured-output LLM to classify each app, validates schema and URL presence programmatically, and writes JSON/CSV outputs. A second verification pass re-fetches a stratified sample across categories and compares agent claims with official documentation. The page will clearly distinguish the illustrative run included in this case study from a production integration pipeline, and it will show misses instead of hiding them.
