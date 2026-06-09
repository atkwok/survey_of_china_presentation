import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles.css", "utf8");
const js = readFileSync("script.js", "utf8");

const slideMatches = [...html.matchAll(/<section class="slide\b/g)];
assert.equal(slideMatches.length, 11, "index.html must contain exactly 11 slide sections");

const citationMatches = [...html.matchAll(/class="citation-footer"/g)];
assert.equal(citationMatches.length, 11, "each slide must contain one citation footer");

assert.match(html, /id="sourceDrawer"/, "source drawer markup is required");
assert.match(html, /data-slide="9"[\s\S]*reflection placeholder/i, "slide 9 must remain a reflection placeholder");
assert.match(html, /Balancing Internationalization and Local Academic Standpoints of Chinese Universities under the Double First-Class Initiative/, "slide 1 title must match requested topic");
assert.match(html, /connector-global[\s\S]*connector-national[\s\S]*connector-local/, "slide 1 must use explicit system-map connector lines");
assert.match(html, /<article class="timeline-item" role="button" tabindex="0" data-timeline-toggle/, "slide 2 timeline cards must be the clickable detail toggles");
assert.doesNotMatch(html, />Details<\/button>/, "slide 2 must not use separate Details buttons");
assert.doesNotMatch(html + css, /Click anywhere to close/i, "timeline modal must not show click-to-close helper text");
assert.match(html, /timeline-1995-detail[\s\S]*<ul>[\s\S]*timeline-1998-detail[\s\S]*<ul>[\s\S]*timeline-2015-detail[\s\S]*<ul>[\s\S]*timeline-2022-detail[\s\S]*<ul>/, "each timeline modal must contain bullet-point details");
assert.match(html, /Only papers[\s\S]*Only titles[\s\S]*Only academic credentials[\s\S]*Only awards[\s\S]*Only projects/i, "slide 5 must list the five onlys");
assert.match(html, /<img[\s\S]*Zhejiang University/i, "slide 8 must include a Zhejiang University image");
assert.match(html, /data-slide="11"[\s\S]*Full Source List/i, "slide 11 must provide a full source list");
assert.match(html, /Marginson,\s*S\.,\s*(?:&|&amp;)\s*Rhoades,\s*G\.\s*\(2002\)/, "APA-style citation footer text must be present");
assert.match(html, /Institute of International Education\.\s*\(2025\)/, "current IIE citation must be present");

assert.match(css, /scroll-snap-type:\s*y\s+mandatory/, "deck must use vertical scroll snap");
assert.match(css, /\.citation-footer/, "citation footer styles are required");
assert.match(css, /--slide-text-min:\s*20px/, "non-citation slide text must define a 20px minimum");
assert.match(css, /\.timeline-detail[\s\S]*position:\s*fixed/, "timeline details must expand as modal-style panels");
assert.match(css, /\.timeline-detail[\s\S]*width:\s*min\(1100px,\s*calc\(100vw - 96px\)\)/, "timeline modal must be large and nearly fill the screen");
assert.doesNotMatch(css, /@media\s*\(max-width:\s*980px\)[\s\S]*\.timeline-detail\s*\{[\s\S]*position:\s*static/, "timeline modal must remain viewport-fixed in narrow presentation windows");
assert.match(css, /\.timeline-item\.is-expanded[\s\S]*transform:\s*none/, "expanded timeline cards must not transform the fixed modal containing block");
assert.match(css, /:hover/, "hover focus effects are required");
assert.match(css, /prefers-reduced-motion/, "reduced-motion handling is required");

assert.match(js, /ArrowDown|ArrowRight|PageDown|PageUp/, "keyboard navigation handlers are required");
assert.match(js, /sourceDrawer/, "source drawer behavior is required");
assert.match(js, /IntersectionObserver/, "active slide tracking is required");
assert.match(js, /timeline-toggle/, "timeline detail toggle behavior is required");
assert.match(js, /timelineDetails/, "timeline modal panels must be clickable to close");
assert.match(js, /getClosestSlideIndex/, "source drawer must refresh from the closest visible slide before opening");
assert.match(js, /deck\.scrollTop/, "slide navigation must use the deck scroll container");

console.log("Static deck verification passed.");
