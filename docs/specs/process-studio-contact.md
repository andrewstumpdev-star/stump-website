# Stump Website — Process, Studio & Contact Brief

Dec 2, 2026 · @Andrew

Rough copy for the last three pages, built in the same pass as the Homepage and Work briefs. A focused copy pass on every line follows once these are live.

## Process (replaces Intelligence)

**Setup.** Rename property-analysis.html to process.html; nav "Intelligence" → "Process". Redirect /property-analysis.html, /intelligence.html and /advisory.html to /process.html (301), replacing the two existing redirects. Update sitemap.xml and the homepage "More about our process →" link. Update contact links that use ?interest= values so they still work.

**Hero**

- Label: Process
- Heading: How a project moves.
- Line: Each phase ends with something clear in hand. Start where your project is, and continue when you're ready.

**The five phases.** Content per phase is below; how it's shown is the continuous line drawing that follows the table. Use the same five names as the homepage. Don't claim every project follows this path; present it as how a complete project moves.

| Phase | What happens | What you receive | Start here when… |
| --- | --- | --- | --- |
| 1. Understand | We look at what the property allows and what the owner needs from it: zoning, site conditions, cost and potential. | A property assessment, sized to the question (see below). | You own or are buying a property and aren't sure what's possible. |
| 2. Define | We document existing conditions and compare project options side by side, each with a cost range. | Site documentation and an options comparison. | You know you want to build but haven't settled on what. |
| 3. Design | The chosen direction becomes a complete, priced scope, reviewed at each step. | Concept, layout and scope reviews, each tying the design to the budget. | You have a clear project and want it designed and priced. |
| 4. Permit | We prepare the build documents, secure approvals and price the work with our trades. | A complete permit set, a final construction budget and a contract. | You have a design and need it permitted and priced to build. |
| 5. Build | We build to the final detail and hand over the home with everything documented. | Progress updates throughout, then a turnover package. | Your project is permitted and ready to build. |

**Presentation: one continuous line drawing**

The five phases are shown as a single unbroken pen line that draws a house as the visitor scrolls, never lifting the pen. Each phase adds its part of the drawing, so by the end the sketch is complete. The message, without saying it: one continuous process, nothing dropped between steps. No comparison to other firms or to the usual way.

| Phase | What the line draws | Carries forward to the next phase |
| --- | --- | --- |
| Understand | The ground line and slope of the site, a tree, the property edges | What the property allows, the owner's goals, a budget range |
| Define | The footprint and plan outline sitting on the site | The chosen option, the scope, the existing conditions, a budget target |
| Design | Walls and roofline rising from the plan: the house in elevation | The approved design, scope decisions, an updated estimate |
| Permit | Dimension lines, a few construction details and a section cut | The permit set, the final budget, the schedule, the contract |
| Build | Finished details: windows, siding lines, a door, a person at the entry | The finished home, as-builts, warranties, and what we learned for next time |

- **Style:** thin charcoal line on the warm off-white background, hand-drawn feel, like a quick pencil sketch on site. One SVG path. No color fills, no icons, nothing that reads like a board game or an infographic.
- **Desktop:** the drawing sits on one side and fills in as the page scrolls; the phase cards sit beside it. Hovering a phase name on the line highlights that part of the drawing and opens its card.
- **Phones:** the drawing stacks above the cards. Each card opens as it scrolls into view or on tap. No hover-only content.
- **Each card:** phase name, the question it answers, two sentences on what happens, what you receive, and a small "Carries forward:" line.
- **Questions:** Understand — What could this property become? · Define — What exactly are we building, and for what budget? · Design — What will it look and feel like? · Permit — Is it approved, priced and ready? · Build — Is it built the way it was imagined?
- **Build approach:** SVG with stroke-dasharray / stroke-dashoffset tied to scroll position; no heavy animation library. With reduced motion or no JavaScript, show the finished drawing and all cards open.
- **Drawing source:** Claude Code drafts the path as a placeholder; Andrew or Hailey can replace it with a traced hand sketch later. Keep the five segment break points marked in the SVG so a new drawing drops in without code changes.

**Property assessments (inside phase 1).** Three short cards replace the full product listings. Keep the full current text available behind a "Details" expand on each card, minus pricing lines, turnaround promises and agent/lender targeting.

- **Stump Report:** a quick look at a property's risks and constraints: zoning, hazards, title and physical conditions.
- **Development Brief:** what a property could become, with each path laid out by cost, time and value.
- **Feasibility Study:** a detailed study of one defined project, with a full budget, schedule and financial model.

**Earning trust phase by phase.** One short paragraph: "Each phase is its own agreement. You see the work and the numbers before you decide on the next step, so you're never committed to more than you've seen."

**Partnership note.** Move the current Selective Partnership block here, short: "Some properties are worth more than a single project. When there's a clear path to creating value, we also partner with owners and investors." Link: Discuss a partnership → contact.

**Remove:** "Decision-support artifacts", "public access points into the same internal development intelligence", "No open-ended discovery calls", pricing and turnaround lines, and all agent/lender/listing-package targeting.

## Studio (replaces Philosophy)

**Setup.** Rename philosophy.html to studio.html; nav "Philosophy" → "Studio". Redirect /philosophy.html → /studio.html (301). Update sitemap.xml.

**What this page is for.** Who we are and how we see. Other pages cover the work and the process; this one shows the design sensibility and the people behind it. It should feel softer and more open than the rest of the site: more space, more images, fewer words. Like a sketchbook, not a portfolio and not a list of principles.

**Rules for this page**

- No design-principles list, no numbered points, no rules we follow on every house. Each home has its own feel; the page shows a point of view, not a formula.
- No size language ("small", "selective", "boutique"). The word Studio does that work.
- Images carry most of the meaning. Text appears in short passages, never long blocks.

**Structure, top to bottom**

1. **Hero.** Label "Studio" over the current bathroom window photo. No tagline. At most one short line, to be written in the copy pass.
2. **How we see.** One short paragraph in our own voice about the sensibility that runs through the work: function first, natural light, honest materials, openness, and the Santa Cruz culture it comes from. Placeholder copy below; final wording comes in the copy pass.
3. **Sketchbook.** A loose, free-flowing run of images with no captions or with one- or two-word captions: material details, light in a room, a joint, a corner, a texture, a sketch or drawing. Varied sizes and staggered placement rather than a uniform grid; generous white space. Start with the best existing photos (bathroom window, kitchen, hallway, courtyard and exterior details from the Live Oak home, using the renamed files) plus 19 Barker details; add sketches and drawings later.
4. **Why Santa Cruz.** A short passage on why we live and build here and how the place shapes the work: the coast, the light, the slopes, the local character. Replaces "The Market"; no market, hold-period or asset-value language.
5. **Why we design and build.** A short passage on the reasoning behind one integrated practice: the people who design it are the people who build it, so ideas survive into the finished home. Said plainly, never with a title like "master builder", never comparing against or criticizing other professions. Replaces "How We Develop / Integrated operation. Aligned incentives."
6. **Who we are.** Andrew and Hailey with the current photos. Personal and design-forward: how each came to this work and what each brings. Andrew's bio leads with building and design and can mention learning the craft in a family of designers and builders; drop "acquisition strategy" and "development intelligence system". Hailey's leads with design direction, materials and finishes.
7. **Credentials.** One quiet line: California General Contractor License #1142485 · Santa Cruz, California · Since 2017.
8. **End.** "Have a property or project in mind? Let's talk." → Contact. Remove "Explore Development Intelligence →".

**Placeholder copy for "How we see"** (rough; replaced in the copy pass): Every home we make is different, shaped by its site and the people who live in it. What carries through is how we see it: rooms that work well, light that moves through them, materials that feel honest, and a sense of openness we owe to the place we live.

**Remove:** "Small by design. Selective by conviction.", The Market section, "Integrated operation. Aligned incentives.", "a Stump Development property is a defined product", and the investor wording in Andrew's bio.

## Contact

Keep the layout and the form. Change:

- Heading: Start a conversation. (keep)
- Line: Tell us about your property or project, whether it's an idea, a remodel, a new home or a question about what's possible. We'll get back to you with a clear next step.
- Dropdown "I'm interested in", in this order: Designing and building a project · A remodel or addition · Understanding what my property allows · Permitting help · A partnership or investment · Something else. Map old ?interest= values to the closest new option so existing links still preselect.
- Field label: Property address (optional). Drop "or APN"; placeholder "123 Example St, Santa Cruz".
- Message placeholder: Tell us what you have in mind.
- Remove "If the project fits our model".
- Keep the phone number and direct email block. Email stays officestumpdev@gmail.com until the domain address exists.

## Sitewide and open questions

- Final nav on every page: Work · Process · Studio · Contact. Update header, mobile menu and footer links.
- The sitewide header logo fix is in the Work brief; build it in the same pass.
- Every page title and meta description gets updated to match its new name (full search work comes later).

* [ ] Andrew's bio: add or cut details (years building, background) in the copy pass.
* [ ] "Husband-and-wife team": keep or remove.
* [ ] Partnership now appears on both the homepage and Process. Keep both or drop the homepage one.
* [ ] Phase names still to confirm (same question as the homepage brief).
