# Static Hybrid Presentation Website Design

## Objective

Build a static interactive presentation website for the topic:

**Balancing Internationalization and Local Academic Standpoints of Chinese Universities under the Double First-Class Initiative**

The site should function like a linear slide deck during a live presentation, while using subtle scrolling and infographic interactions to feel more polished than a normal slide export.

## Constraints

- Use plain `index.html`, `styles.css`, and `script.js`.
- No npm, build step, framework, bundler, or external app runtime.
- The site should open directly from the filesystem in a browser.
- The first implementation should prioritize a stable presentation flow over complex animation.
- Slide 9, the personal-experience section, must remain a placeholder for later iteration.
- Every slide must show its citation sources in APA-style author/date format at the bottom of the screen in small type.

## Content Source

Primary content comes from:

- `presentation_outline.md`
- `citations/citations_overview.md`
- Local citation source files under `citations/source_files/`

The website should use the revised 10-slide structure from `presentation_outline.md`.

## Experience Model

The site is a **hybrid static deck**:

- Each slide is a full-viewport section.
- Slides use vertical scroll-snap.
- Keyboard navigation supports `ArrowDown`, `ArrowRight`, `Space`, `PageDown` for next and `ArrowUp`, `ArrowLeft`, `PageUp` for previous.
- On-screen next/back controls are fixed but unobtrusive.
- A progress rail or slide counter shows the current position.
- A small "Sources" control opens a citation drawer for fuller source context.

This keeps the site linear enough for presenting while still allowing natural scrolling for readers.

## Slide Structure

Each slide should share a consistent structure:

- Slide eyebrow or section label.
- Main title.
- One primary visual or infographic.
- Short talking-point text.
- Small APA-style citation footer.

The citation footer is always visible, fixed within the slide content near the bottom, and should not overlap navigation. It can wrap to two lines on small screens.

## Slide Plan

1. **World-Class with Chinese Characteristics**
   - System-map visual connecting global metrics, national strategy, and local standpoints.
   - Citation footer: Marginson & Rhoades (2002); Altbach & Knight (2007); State Council of the PRC (2015).

2. **From Scale-Building to Discipline-Building**
   - Timeline from Project 211 to Project 985 to DFC 2015/2017/2022.
   - Citation footer: State Council of the PRC (2015); Liu (2018); State Council English Site (2022).

3. **A Five-Year Cycle of Prestige and Pressure**
   - Circular DFC cycle: selection, discipline construction, resource allocation, monitoring, warning/adjustment.
   - Citation footer: Ministry of Education, Ministry of Finance, & National Development and Reform Commission (2017, 2022); Han, Zha, & Xie (2023).

4. **Global, National, and Local Are Entangled**
   - Three-layer glonacal diagram with feedback arrows.
   - Citation footer: Marginson & Rhoades (2002); State Council of the PRC (2015); Chen et al. (2024).

5. **The Local Standpoint Counterweight**
   - Breaking Five Onlys before/after evaluation graphic.
   - Citation footer: CCP Central Committee & State Council (2020); Ministry of Education & Ministry of Science and Technology (2020).

6. **Reform Creates New Bottlenecks**
   - Friction map: STEM adaptation, HSS stagnation, domestic journal bottleneck.
   - Citation footer: Zhang et al. (2026); Gao & Wang (2024); Gao & Guo (2023); Zhao, Li, & Liang (2026).

7. **State Strategy vs. Market-Driven Decentralization**
   - U.S. vs. China comparison matrix with simple toggle or highlighted columns.
   - Citation footer: Bound et al. (2016); National Center for Science and Engineering Statistics (2024); State Higher Education Executive Officers Association (2025); Institute of International Education (2025).

8. **ZJU and the Dual Face of Internationalization**
   - Two-column case-study view: international-facing spaces and local/national-facing structures.
   - Citation footer: State Council of the PRC (2015); Li, Jiang, & Su (2022); Ministry of Education & Ministry of Science and Technology (2020).

9. **Making Sense of Experience Through Policy**
   - Placeholder field-notes slide.
   - Three muted cards: "U.S. student experience," "Mentoring international students," and "International student in China."
   - On-screen text should explicitly mark this as a reflection placeholder for later iteration.
   - Avoid finalized anecdotal claims in the first implementation.
   - Citation footer: Li, Jiang, & Su (2022); Bound et al. (2016); Institute of International Education (2025).

10. **Selective Internationalization, Not Retreat**
   - Final synthesis diagram: global tools, national filtering, local implementation, lived experience.
   - Citation footer: Marginson & Rhoades (2002); State Council of the PRC (2015); Ministry of Education & Ministry of Science and Technology (2020); Gao & Wang (2024); Institute of International Education (2025).

## Citation Drawer

The drawer is required in the first implementation.

Behavior:

- A fixed "Sources" button opens the drawer.
- Drawer lists slide-specific sources first.
- Each source uses short APA-style text plus a note such as "policy document," "empirical study," or "data source."
- Include a link or path reference when available.
- Drawer closes with Escape, close button, or backdrop click.

The drawer should enhance the visible citation footers, not replace them.

## Visual Design

Tone:

- Academic, modern, restrained.
- Clean and legible for a classroom or seminar presentation.
- More like a policy briefing interface than a marketing landing page.

Palette:

- Neutral background with high contrast text.
- Use three stable accent colors:
  - Global: blue or teal.
  - National/policy: red or deep rose.
  - Local/institutional: green or amber.
- Avoid heavy gradients, decorative blobs, and overly saturated single-hue styling.

Typography:

- Use system fonts or a safe local font stack.
- Large slide titles, compact body text.
- Citation footer should be small but readable.

Layout:

- No nested cards.
- Cards may be used for repeated items such as source chips, matrix cells, and field-note placeholders.
- Each slide should fit in one viewport on desktop without hiding the citation footer.
- Mobile should remain readable through stacked layouts and wrapped citation text.

## Interactions

Required:

- Keyboard next/previous navigation.
- Click next/previous navigation.
- Active slide tracking.
- Scroll-snap behavior.
- Citation drawer open/close.

Optional but valuable:

- Timeline active state changes as the slide enters view.
- Comparison matrix tabs or toggles.
- Subtle slide-enter animations that respect `prefers-reduced-motion`.

## Accessibility

- Use semantic sections with clear headings.
- Buttons must have accessible labels.
- Citation drawer should be focusable and closable by keyboard.
- Do not rely on color alone to communicate categories.
- Respect `prefers-reduced-motion`.

## File Plan

- `index.html`: slide markup, source drawer markup, fallback content.
- `styles.css`: slide layout, diagrams, responsive rules, citation footer styling.
- `script.js`: navigation, active slide observer, drawer behavior, toggles.

No external dependencies are required.

## Verification Plan

Manual verification is enough for the static build:

- Open `index.html` in a browser.
- Check keyboard navigation from first to last slide and back.
- Check scroll-snap behavior.
- Check that APA-style citation footers are visible on every slide.
- Check citation drawer open, close, Escape, and backdrop behavior.
- Check desktop and narrow/mobile widths for text fit and footer wrapping.
- Check that Slide 9 remains a placeholder.

## Deferred Iteration Items

- The exact personal reflection copy remains intentionally deferred.
- ZJU-specific institutional details can be deepened later after the placeholder version is working.
- If the site later needs charts from numeric data, they should be hand-coded with HTML/CSS rather than adding a charting library unless complexity increases.
