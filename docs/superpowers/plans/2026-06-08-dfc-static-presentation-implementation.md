# DFC Static Presentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a plain HTML/CSS/JS hybrid slide-deck website for the Double First-Class presentation, with visible APA-style citation footers on every slide and a required citation drawer.

**Architecture:** The presentation is a static document: `index.html` contains all slide markup and citation data, `styles.css` owns layout/visuals/responsive behavior, and `script.js` owns keyboard navigation, active-slide state, comparison toggles, and drawer interactions. A Node-based verification script checks core structural requirements without adding runtime dependencies to the website.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js built-in modules for verification only.

---

## File Structure

- Create `index.html`: All ten slides, source drawer, fixed navigation controls, and semantic structure.
- Create `styles.css`: Scroll-snap deck layout, infographic components, citation footer styling, responsive behavior, and reduced-motion handling.
- Create `script.js`: Slide navigation, progress tracking, active state updates, source drawer behavior, Escape/backdrop close, and comparison toggles.
- Create `tools/verify_static_deck.mjs`: Dependency-free verification script for slide count, citation footers, placeholder slide, and required controls.

---

### Task 1: Add Static Verification Script

**Files:**
- Create: `tools/verify_static_deck.mjs`

- [x] **Step 1: Create the verification script**

Create `tools/verify_static_deck.mjs` with this content:

```javascript
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("script.js", "utf8");

const slideMatches = [...html.matchAll(/<section class="slide\b/g)];
assert.equal(slideMatches.length, 10, "index.html must contain exactly 10 slide sections");

const citationMatches = [...html.matchAll(/class="citation-footer"/g)];
assert.equal(citationMatches.length, 10, "each slide must contain one citation footer");

assert.match(html, /id="sourceDrawer"/, "source drawer markup is required");
assert.match(html, /data-slide="9"[\s\S]*reflection placeholder/i, "slide 9 must remain a reflection placeholder");
assert.match(html, /Marginson,\s*S\.,\s*&\s*Rhoades,\s*G\.\s*\(2002\)/, "APA-style citation footer text must be present");
assert.match(html, /Institute of International Education\.\s*\(2025\)/, "current IIE citation must be present");

assert.match(css, /scroll-snap-type:\s*y\s+mandatory/, "deck must use vertical scroll snap");
assert.match(css, /\.citation-footer/, "citation footer styles are required");
assert.match(css, /prefers-reduced-motion/, "reduced-motion handling is required");

assert.match(js, /ArrowDown|ArrowRight|PageDown|PageUp/, "keyboard navigation handlers are required");
assert.match(js, /sourceDrawer/, "source drawer behavior is required");
assert.match(js, /IntersectionObserver/, "active slide tracking is required");

console.log("Static deck verification passed.");
```

- [x] **Step 2: Run verification to confirm it fails before implementation**

Run:

```bash
/Users/atkwok/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node tools/verify_static_deck.mjs
```

Expected: fails with `ENOENT` for `index.html`, because the site files do not exist yet.

---

### Task 2: Build `index.html`

**Files:**
- Create: `index.html`

- [x] **Step 1: Create semantic slide markup**

Create `index.html` containing:

- `<!doctype html>` and `lang="en"`.
- `<link rel="stylesheet" href="styles.css">`.
- A fixed progress rail, previous/next controls, and "Sources" button.
- A `<main id="deck" class="deck">` with exactly ten `<section class="slide" data-slide="N">` elements.
- Each slide includes an eyebrow, title, primary visual area, talking points, and exactly one `<p class="citation-footer">`.
- Slide 9 includes visible text saying `Reflection placeholder`.
- A `<aside id="sourceDrawer">` with slide-specific APA-style sources.
- `<script src="script.js"></script>` before `</body>`.

- [x] **Step 2: Check key content in the file**

Run:

```bash
rg -n "data-slide=\"9\"|Reflection placeholder|citation-footer|sourceDrawer|World-Class with Chinese Characteristics" index.html
```

Expected: matches for slide 9 placeholder, citation footers, source drawer, and the first slide title.

---

### Task 3: Build `styles.css`

**Files:**
- Create: `styles.css`

- [x] **Step 1: Create responsive deck styles**

Create `styles.css` containing:

- CSS custom properties for neutral background, text, and global/national/local accent colors.
- `html { scroll-snap-type: y mandatory; }`.
- `.slide` as a min-height full-viewport section with `scroll-snap-align: start`.
- Fixed navigation controls and progress rail.
- Infographic styles for system map, timeline, cycle, glonacal layers, before/after model, friction map, comparison matrix, ZJU split view, reflection cards, and synthesis flow.
- `.citation-footer` pinned near the bottom of each slide content, with small readable type.
- Responsive rules for narrow screens.
- `@media (prefers-reduced-motion: reduce)` to disable transitions and smooth scrolling.

- [x] **Step 2: Check required styles are present**

Run:

```bash
rg -n "scroll-snap-type|citation-footer|source-drawer|prefers-reduced-motion|comparison-grid|reflection-card" styles.css
```

Expected: matches for all required styling hooks.

---

### Task 4: Build `script.js`

**Files:**
- Create: `script.js`

- [x] **Step 1: Create deck interactions**

Create `script.js` containing:

- A slide list from `document.querySelectorAll(".slide")`.
- `goToSlide(index)` that scrolls the target slide into view and clamps bounds.
- Keyboard handling for next/previous slide keys.
- Fixed next/back button click handlers.
- `IntersectionObserver` to update current slide, slide counter, progress rail, active nav dot, and drawer source list.
- Source drawer open/close handlers, including Escape and backdrop click.
- Comparison toggle handlers for Slide 7.

- [x] **Step 2: Check required interaction hooks are present**

Run:

```bash
rg -n "goToSlide|IntersectionObserver|sourceDrawer|ArrowDown|comparison" script.js
```

Expected: matches for navigation, active tracking, source drawer, keyboard handling, and comparison behavior.

---

### Task 5: Run Static Verification and Manual Smoke Checks

**Files:**
- Verify: `index.html`
- Verify: `styles.css`
- Verify: `script.js`
- Verify: `tools/verify_static_deck.mjs`

- [x] **Step 1: Run automated static verification**

Run:

```bash
/Users/atkwok/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node tools/verify_static_deck.mjs
```

Expected: `Static deck verification passed.`

- [x] **Step 2: Inspect generated file sizes**

Run:

```bash
wc -l index.html styles.css script.js tools/verify_static_deck.mjs
```

Expected: files are non-empty and focused.

- [x] **Step 3: Verify the static HTML in a browser**

Run a temporary local server for browser verification:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Expected: browser opens `http://127.0.0.1:8000/index.html`. Direct `file://` navigation was blocked by the in-app browser policy, but the delivered site remains plain static HTML/CSS/JS.

- [x] **Step 4: Manual browser checks**

Check:

- Arrow keys move forward and backward.
- Vertical scroll-snap lands on slide boundaries.
- Every slide has a small APA-style citation footer at the bottom.
- Sources drawer opens, updates for the current slide, and closes via Escape and backdrop.
- Slide 9 visibly remains a reflection placeholder.
- Desktop slide views keep citation footers visible within each viewport without overlap.

---

### Task 6: Commit Static Site Implementation

**Files:**
- Stage: `index.html`
- Stage: `styles.css`
- Stage: `script.js`
- Stage: `tools/verify_static_deck.mjs`
- Stage: `docs/superpowers/plans/2026-06-08-dfc-static-presentation-implementation.md`

- [x] **Step 1: Review git status**

Run:

```bash
git status --short
```

Expected: only the static-site implementation files and plan are changed.

- [x] **Step 2: Commit implementation**

Run:

```bash
git add index.html styles.css script.js tools/verify_static_deck.mjs docs/superpowers/plans/2026-06-08-dfc-static-presentation-implementation.md
git commit -m "Build static DFC presentation deck"
```

Expected: commit succeeds on `codex/static-dfc-presentation`.

---

## Self-Review

- Spec coverage: Tasks cover static files, ten slides, citation footers, required source drawer, keyboard navigation, scroll snap, placeholder Slide 9, responsive behavior, and verification.
- Placeholder scan: The only intentional placeholder is Slide 9's reflection placeholder, required by the spec.
- Type consistency: The plan consistently uses `index.html`, `styles.css`, `script.js`, `tools/verify_static_deck.mjs`, `.slide`, `.citation-footer`, and `sourceDrawer`.
