# Lumora — Memory

## Project context
Lumora is a static HTML/CSS/JS learning site teaching prompt engineering, context engineering, and the Model Context Protocol (MCP). No build step; no backend; all interactivity runs in the browser.

## Key files
- `index.html` — landing page
- `js/lesson-engine.js` — core lesson engine, stage rendering, progress/LocalStorage
- `js/lesson-page.js` — lesson-page init, sidebar, URL-param handling
- `js/course-dashboard.js` — dashboard rendering, progress bars
- `js/context-widgets.js` — context-engineering widgets
- `js/mcp-widgets.js` — MCP widgets
- `js/site.js` — navigation toggle
- `css/style.css`, `css/context-course.css`, `css/mcp-course.css`, `css/platform.css` — styles
- `courses/<course-id>/` — course folders with dashboard, lessons, data

## Data model
- Lessons: `lesson-01` … `lesson-16` with stages and rubric-based challenge evaluation
- Progress stored in `localStorage` under key `lumora_progress`

## Conventions
- No comments added to code unless asked.
- MCP isolated from Context Engineering assets.
- Do not commit unless explicitly asked.

## Recent changes
- Reverted all Groq/backend evaluation code; challenge answers use deterministic rubric matching only.
