# Ops Ledger — AI Product Ops Research

## Portfolio redesign route

The primary route `/` is now a redesigned version of **pratyush.works**, implemented as an editable React portfolio called **Field System**. It preserves the original site’s project, experience, blog, contact, social, and résumé context while replacing the layout and visual system. The prior AI Product Ops case-study page remains available at `/case-study`.

The key portfolio component is `client/src/pages/Portfolio.tsx`; its scoped styles are in `client/src/index.css`. Project artwork and the mark are served from managed static URLs and should remain referenced as-is. Run the local site with `pnpm install` followed by `pnpm dev`.

### Completed repository-backed routes

The provided `Eyepatch5263/Portfolio` repository was audited for its existing project and MDX content. The managed project now completes the page system with route-aware Field System templates:

| Route | Completed page type | Source-backed content |
| --- | --- | --- |
| `/projects` | Work index | Six projects from the repository project data |
| `/projects/:slug` | Project briefing | Featured and minor project records, including previously missing Feedback and Collage Generator briefs |
| `/blog` | Writing library | Three engineering and seven technology posts from the repository MDX frontmatter |
| `/blog/:slug` | Article field note | Dedicated reading template for each published post |

The central implementation is `client/src/pages/PortfolioRoutes.tsx`, with route styling in `client/src/portfolio-pages.css` and the final Field System refinement layer in `client/src/field-refinements.css`.

### Complete MDX reader

All eleven source MDX article bodies from the supplied repository now ship with the writing library and render directly in their article routes. The safe client-side reader supports the original prose, headings, lists, links, code fences, tables, Mermaid source blocks, and repository images; it treats MDX as source content rather than executable code. The reader implementation is in `client/src/components/MdxArticle.tsx`, the raw content map is in `client/src/content/articleBodies.ts`, and its Field System reading treatment lives in `client/src/mdx-reader.css`.

### Reading status

Every full article now calculates an estimated reading time from its normalized prose at 220 words per minute, excluding frontmatter, code fences, and Mermaid source blocks. `client/src/components/ArticleReadingStatus.tsx` tracks the article element’s real scroll range and updates both a fixed cobalt progress bar and a local percentage indicator; its responsive styling is in `client/src/reading-status.css`.

### Mermaid diagrams

Embedded Mermaid chart blocks now render as browser-side architecture diagrams through `client/src/components/MermaidDiagram.tsx`. Rendering uses Mermaid’s strict security mode, a Field System diagram frame, and an inspectable source fallback if a diagram cannot be drawn. The component dynamically loads Mermaid to avoid applying its runtime cost to routes that do not contain diagrams.

### Responsive MDX tables

The MDX reader now recognizes standard Markdown table separator rows even when they do not include whitespace after the opening pipe. On narrow screens, source tables transform into labelled records instead of retaining a clipped fixed-width grid; the mobile override is in `client/src/mdx-table-fix.css`.

A self-explanatory case study for the Composio AI Product Ops Intern take-home assignment. The live page is the primary deliverable; the research agent and seed list are included so the workflow can be inspected and rerun.

## What is included

`research_agent.py` takes the 100-app seed list, fetches the supplied documentation URLs in parallel, asks a structured-output model for normalized fields, and applies deterministic quality gates. It writes `research_output.json` with source URLs, confidence, and rows requiring review. `apps_seed.json` contains the 100 apps grouped into the ten assignment categories.

## Run locally

```bash
python3 -m pip install requests openai
export OPENAI_API_KEY=...
export OPENAI_API_BASE=...
python3 research_agent.py --input apps_seed.json --output research_output.json --workers 6
```

The agent is deliberately conservative. A page that does not establish credentials or access posture is marked for review rather than inferred as self-serve. In a production Composio implementation, the fetch/classify step would be connected to browser-use and the relevant Composio SDK/MCP tools, with rate limiting, retries, and provenance stored per claim.

## How to read the case study

The page leads with the cross-app patterns, then shows the agent workflow, the stratified verification sample, and an interactive 100-row matrix. The verification section reports a first-pass miss openly: NotebookLM was initially over-called as having a directly usable API and was corrected to an enterprise / adjacent Gemini path after a human check.

## Scope and honesty

The public documentation URLs are evidence of an API or developer surface, not proof that every developer can obtain production credentials for free. Access posture is therefore expressed as self-serve, trial, paid, admin, partner, or unclear and should be rechecked before a commercial integration decision.
