# LifeStart Japan v1.0 Beta 4.3 — Design 2.0

Base: v1.0 Beta 4.2 Preview. This is a visual/frontend update, not a new content review or a release candidate.

## Changes
- Replaced the original decorative SVG hero with a locally stored, AI-generated illustrative landscape (`assets/life-spring.webp`, not a documentary photograph). Four new original SVG guide illustrations and a mountain-themed inline logo. No external fonts, tracking, or asset hosting.
- Reuses the existing search form and its listeners; moves it into the hero on the home route and restores it on other routes.
- Mobile: five persistent dock links and three visible header shortcuts. No More menu; all eight principal views remain accessible. Desktop: all eight nav links. Safe-area padding and opaque fallback for browsers without backdrop-filter.
- Four curated topic lists reuse the existing task index and result cards. Featured guides use existing task details. Medical/support and disaster links open existing guides; no separate emergency center or regional database was added.
- New text localized in seven existing languages; new text is draft translation. Existing guide data and tool formulas unchanged. Existing storage keys and task IDs unchanged. Beta notice and noindex remain.
- Motion is limited to short entry, hover and tap feedback; respects prefers-reduced-motion.

## Checks actually performed
- All JavaScript files: `node --check`.
- `node tests/qa-logic.cjs`: 95,064 assertions/checks, including 2,304 recommendation combinations.
- `node tests/beta4-content.cjs`: 41 guides and 85 definitions in each of en, ko, vi, my.
- Chromium/Playwright inline rendering with local images embedded and mock localStorage. 7 languages × 4 viewport widths (320, 390, 768, 1440) × 11 routes (home, planner, guide, tools, words, phrases, apps, favorites, about, privacy-policy, feedback) = 308 layout checks. No document-wide horizontal overflow; eight visible main nav links across header and dock; no page errors detected.
- Targeted interactions: featured guide opens and expands address guide; check and bookmark persist during language switch; search after moving the same form; admin topic contains 11 task results; topic clears on normal search; fixed-colon hours/minutes inputs; mock-storage retention during page changes.
- The admin topic and main layout were tested after moving primary cards above progress. Final project version label changes checked via targeted tests.

## Limits / next actions
- Browser environment blocks navigation to local file and synthetic HTTP origins, so screenshots and interaction checks used inlined source/assets and simulated storage. No real GitHub Pages deployment, browser reload persistence, Safari/iOS safe-area behavior, or physical-device testing performed. Test online on own devices after upload.
- New copy and earlier translated guides have not received independent native-speaker review. No new policy review in this release. Keep Beta notice, official links, and noindex until ready. Separate full emergency support, PWA, location-based guides and speech features are not included.
- New images are illustrative; generated landscape is not evidence of a specific real location.
