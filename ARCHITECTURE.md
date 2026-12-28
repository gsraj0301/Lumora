# Lumora — Architecture

## Overview
Lumora is a static HTML/CSS/JS learning site (no build step) that teaches prompt/context engineering and the Model Context Protocol (MCP). Each course is a folder under `courses/<course-id>/` with `dashboard.html`, `lesson.html`, and `data/lessons.js` plus per-module `data/module-N.js`. Shared rendering lives in `js/` and `css/`.

## Directory layout
- `index.html` — landing page with course cards and roadmap/footer links.
- `courses/<course-id>/` — one course; includes `dashboard.html`, `lesson.html`, `data/lessons.js`, `data/module-1.js`…`module-4.js`.
- `js/` — shared course engine, dashboard, challenges, widgets.
- `css/` — shared and course-specific styles.

## Course data model
Each lesson (`lesson-01` … `lesson-16`) has:
- `id`, `title`, `difficulty`, `estimatedTime`, `description`, `available`
- `stages[]` — each stage has `type` (discover/understand/learn/case-study/explore/challenge/complete), `title`, `objective`/`problem`, optional `gate` + `gateMessage`, `success`, `questions`/`cases`/`decisions`/`comparisons`, optional `code`, `takeaways`, `skills`, `nextLesson`.
- `lessons.js` maps course id → title/short title/level/time/prerequisites/module map/loader.

## Stage types and widgets
Registered in `js/lesson-engine.js`:
- `discover`, `understand`, `learn`, `explore`, `challenge`, `complete` — core lesson stages.
- `case-study` — Project Atlas fictional scenario renderer.
- Custom stage types registered via `LUMORA.registerStageType()` in `js/context-widgets.js` and `js/mcp-widgets.js`.

## Answer evaluation
Challenge stages use deterministic browser-side rubric matching in `js/lesson-engine.js` (`validateChallengeAnswer`). No live backend; no external LLM calls for evaluation.

## Project Atlas
Wholly fictional student-club workspace used as the MCP case study: launch Thursday 18 June at 14:00 in Room B2, poster deadline Friday 12 June, decisions D-04/D-05, docs getting-started/testing, pending tasks.

## Testing
- Serve locally via `python3 -m http.server` (e.g. port 8765).

## Conventions
- No comments added to code unless asked.
- Keep MCP isolated from Context Engineering assets.
- Do not commit unless explicitly asked.
