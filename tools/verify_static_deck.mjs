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
assert.match(html, /Marginson,\s*S\.,\s*(?:&|&amp;)\s*Rhoades,\s*G\.\s*\(2002\)/, "APA-style citation footer text must be present");
assert.match(html, /Institute of International Education\.\s*\(2025\)/, "current IIE citation must be present");

assert.match(css, /scroll-snap-type:\s*y\s+mandatory/, "deck must use vertical scroll snap");
assert.match(css, /\.citation-footer/, "citation footer styles are required");
assert.match(css, /prefers-reduced-motion/, "reduced-motion handling is required");

assert.match(js, /ArrowDown|ArrowRight|PageDown|PageUp/, "keyboard navigation handlers are required");
assert.match(js, /sourceDrawer/, "source drawer behavior is required");
assert.match(js, /IntersectionObserver/, "active slide tracking is required");

console.log("Static deck verification passed.");
