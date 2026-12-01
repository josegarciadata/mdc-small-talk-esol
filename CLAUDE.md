# CLAUDE.md

Static site with interactive English conversation classes for the MDC Small Talk club (ESOL, low-intermediate adults). The owner is the volunteer teacher; talk to them in Spanish.

## Classroom constraints (shape every class)
- Fewer than 10 students who already know each other: no self-introduction activities.
- Students' phones only: no projector, no printer. Everything must work on a phone screen.
- No teacher mode: it was removed on purpose. Don't add teacher notes, timers or teacher-only UI.
- Build **one class at a time**, only when asked. Never build or publish future classes or the roadmap.
- Before planning a new class, read `planning/roadmap.md` (local only, gitignored): it has the candidate topics and the feedback from past classes.

## Making a class
1. `node tools/new-lesson.js <n> <slug> <YYYY-MM-DD> "<Title>" "<Título>" <emoji>`
2. Fill `lessons/NN-slug.js`. Remove template blocks the class doesn't use. Ask which blocks the teacher wants; class 1 used only Warm-up, Words and Talk time.
3. Content rules: simple English (A2), Spanish only in `es` fields, short sentences, sentence frames with `___`, and no frames with symbols that read badly aloud (for example "=").
4. Use emojis that render on iPhone and Android. Cultural content should reflect the students' countries; ask the teacher, and never put student details in this public repo.

## Before publishing
- `node tools/check-lessons.js` must pass.
- Smoke-test in a browser on a 390px viewport (Playwright is available via the npx cache).
- `node tools/bump-version.js` whenever CSS/JS/lesson files change. Phones cache files for about 10 min.
- Add the class to the table in `README.md`.
- Commit, push to `main`, and wait until GitHub Pages serves the new version before giving links.

## Code
- Plain HTML/CSS/JS, no build step, no framework, and it must also work from `file://`.
- Keep the JS compatible with older phones: no optional chaining and no newer DOM APIs without a fallback.
- `localStorage` access always goes through `App.Store`, which handles try/catch.
- New activity types go in `js/activities.js` as `A.<type> = function (a, ctx) { ... }`, with an example in `lessons/_template.js` and checks in `tools/check-lessons.js`.
