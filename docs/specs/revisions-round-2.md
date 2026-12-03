# Stump Website — Revisions Round 2

Dec 3, 2026 · @Andrew

Changes from Andrew's review of the PR #6 preview, for Work, Process and Studio. Copy in quotes is approved unless marked draft. Build on the PR #6 branch.

## Work

**1. Hero becomes a general intro.** The hero is about Stump's work in general, not 19 Barker. Label "Work", one line (draft): "Homes designed and built across Santa Cruz County, from new construction to historic renovation." Same header-photo treatment as the other pages.

**2. 19 Barker section, no photos.** Directly below the hero. Two columns on desktop, stacked on phones: left = "19 Barker Court", the facts row and a one-line description; right = heading "How 19 Barker meets our standard" and a numbered list of the six standards (01–06, title plus copy). Remove all six standards images and annotation lines.

| # | Title | Copy |
| --- | --- | --- |
| 01 | Site and context | The lot slopes, so the house steps with it. A split-level plan keeps the home low to the street and follows the grade instead of fighting it. Its simple forms draw on the working buildings of the Santa Cruz coast, like the marine labs out on the West Side bluffs. *(draft)* |
| 02 | High-performance structure | An engineered mat slab and retaining wall system anchor the house to the hillside. Above it, ZIP sheathing forms a continuous weather and air barrier, with every seam and penetration sealed, so the home stays dry, quiet, and efficient to heat and cool. |
| 03 | Designed to be built and lived in | Prefabricated scissor trusses frame the whole roof. Without heavy posts and beams, construction stays simple and low-waste, and the vaulted ceilings come with a sealed, unvented roof built in. On the entry level, the kitchen, living and dining rooms open into one bright space. The primary suite and the lower-level bedroom and bath are set apart as quieter, private places. |
| 04 | Efficiency | A single electric heat pump runs both the radiant floor heating and the hot water. Radiant heat warms the house evenly and quietly, without blowing air or dust around. Rooftop solar supplies most of the power, and gas is used only where it's wanted. |
| 05 | Materials that last and age well | A standing-seam metal roof is built to last for decades. Thermally modified wood siding is a natural material that's meant to weather with the coast, paired with stucco and concrete for strength and permanence. Behind it all, the weather barrier does the real work of protecting the home. |
| 06 | Refined through practice | This house builds on details and methods that have earned their place on past projects, kept because they perform. What we learn here, from cost and schedule to the smallest detail, carries forward into the next one. |

Remove every mention of "all-electric", "no gas line" and "exposed timber roof framing" anywhere on the site; none are true.

**2b. Add the two 19 Barker renderings.** Place them at the top of the 19 Barker section, above the title, facts and standards list: side by side on desktop, stacked on phones, full content width. No captions, or one small "Rendering" label. Source files are in Google Drive › P\_012\_19 Barker Ct › 01 Drawings: IMG\_3102.PNG (file ID 1uxpJQ9gi5jGeaY46IKhCRms3LgbLds-E) and IMG\_3103.PNG (file ID 18Z\_EsLcHYV9RAPDeOV-QaNi2btjt7F\_U). If you can't reach Drive, ask Andrew to drop them into the repo. Export as web-size JPG or WebP (about 2400px wide), strip metadata, and name them barker-rendering-1 and barker-rendering-2.

**3. Follow the Build grouped by phase.** Replace the dated feed with chapters in build order, for example Grading, Foundation, Framing, Sheathing and Roof (then later phases as they happen). Each chapter: a phase title, one short line, and 3–4 photos in order. Captions optional and short. Restructure data/follow-the-build.json into phases, each with title, line and photos; new weekly photo picks are added to the current phase. Use only phases that have real photos.

**4. Completed Projects.**

- Live Oak home copy: "A new home designed and built from the ground up, with clean lines and natural materials. Built on a tight budget, it shows that thoughtful design and a high level of efficiency don't require a high price."
- Live Oak photos: go back to the earlier gallery selection. The lead photo must be a finished, moody shot, not one that looks unfinished. Keep a consistent style across the set. The front photo may return only with the house number "30" cropped out.
- 510 Lincoln copy: "A historic downtown building, converted from two units to three legal units. The added unit greatly improved the property's cash flow, while its historic details were carefully preserved. Our partner now holds it as a rental property."

## Process

**1. Hero copy:** "How a project moves. Each phase ends with something clear in hand, and the intent, budget, and schedule carry forward unbroken from one phase to the next. Start where your project is, and continue when you're ready." Remove the intro line below it ("how a complete project moves from the first look at the property to the finished home").

**2. The line draws the Stump symbol.** Replace the house drawing: the scroll-drawn line now traces the outline of the Stump symbol and finishes as the logo. Source: assets/logos/v10/STUMP-Symbol-Charcoal.svg, which is a single closed path, so it draws as one continuous line that never lifts. Draw it in the same charcoal, thin stroke, no fill while drawing; when the stroke completes, fade the fill in so it lands as the solid symbol. Split the path length into six equal segments, one per phase, tied to scroll position with smoothing so it never jumps at any scroll speed. Keep it at a size where the outline reads clearly, not oversized. With reduced motion or no JavaScript, show the finished solid symbol.

**3. Six phases, one structure.** Add Closeout as phase 6. Every phase uses the same layout as Understand: number and title as a clear header, the question, a paragraph on what happens (ending with why it matters for the next phase), then "Tools we use". Remove "Start here when…", "What you receive" and the "Carries forward" label from every phase. Add clearer visual separation between phases (more space or a thin rule).

| # | Phase | Question | Paragraph | Tools we use |
| --- | --- | --- | --- | --- |
| 01 | Understand | What could this property become? | We look at what the property allows and what the owner needs from it: zoning, site conditions, cost and potential. What we learn here becomes the foundation for defining the project. | Stump Report · Development Brief · Feasibility Study (compact cards, smaller than now, with the Details expand) and "Ask about an assessment →" |
| 02 | Define | What exactly are we building, and for what budget? | We document existing conditions and work through the project's goals, needs, and constraints, setting a clear scope and budget before design begins. Knowing what's there and what's needed means design starts from facts. *(draft closing line)* | Existing conditions survey and drawings · Project scope and design basis |
| 03 | Design | How will it feel, and how will it function? | Working within the constraints and goals set in Define, we explore design strategies, compare options with their costs, and refine one direction into a complete design. That design becomes the basis for the drawings that get it permitted and built. | Concept review · Layout review with a planning budget · Scope development package |
| 04 | Permit | Is it approved, priced, and ready? | The finished design becomes a complete set of build documents that gets the project approved and guides the crews who build it. We price the work with our trades and set the schedule and contract, so construction starts with no open questions. *(draft)* | Build documents review · Permit application and plan-check responses · Trade bids and final budget · Construction contract |
| 05 | Build | Is it built the way it was imagined? | When the earlier phases are done well, construction becomes the careful assembly of decisions already made. We work with skilled crews and trades we trust, who know the standard we hold and build to it, from the first footing to the last finish. | Construction schedule · Progress updates |
| 06 | Closeout | Is everything in place for the life of the building? | We hand over the finished building as it was intended, along with a clear record of what was built, including drawings, warranties, and product information, so the owner knows what they have and how to care for it. | As-built drawings · Warranties and product information · Care guide |

Tool names avoid architectural phase labels on purpose; never use "architect" wording. Where a tool is a document Stump already produces (Stump Report, Development Brief, Feasibility Study), keep its name.

**4. Keep** the "Phase by phase" paragraph as is.

**5. Partnership copy:** "Some owners have a property they know could be more, but aren't sure how to get there. Some investors want to put capital into real estate, but don't know where to start. In both cases, we can help find the opportunity and develop it together. If that sounds like you, we welcome the conversation." Link: Contact.

## Studio

Studio becomes a short, personal page about Andrew and Hailey. Structure, top to bottom:

1. **Header:** the same background header photo as every other page (it's missing on Studio now). Label "Studio".
2. **Bathroom image:** the large bathroom window photo scrolls up below the header, kept at its current large, blown-up size (Andrew likes it as is), with the intro paragraph set beside or over it (readable on phones).
3. **Who we are:** Andrew and Hailey, each with photo and bio, set over the Stump background image instead of horizontal bars. No panels or boxes behind the text. Instead, lay one soft, even light wash over the background image across this whole section (a light overlay on the image itself, not boxes), just strong enough that charcoal text reads directly on it. Keep the image visible through the wash. Check contrast meets WCAG AA over the busiest part of the image at desktop and phone widths; strengthen the wash only as much as needed. Fix the photo alignment: each portrait lines up cleanly with the top of its bio block, the two pairs share the same grid and spacing, and the portraits keep their circular or soft shape. Stack on phones.
4. **Credentials:** one quiet line: California General Contractor License #1142485 · Santa Cruz, California · Since 2017.
5. **End:** "Have a property or project in mind? Let's talk." → Contact.

**Remove:** the sketchbook collage, "How we see", "Why Santa Cruz" and "Why we design and build" sections.

**Intro paragraph:**

"Stump is a design and build studio founded by Andrew and Hailey Barker. Santa Cruz is where they chose to put down roots and raise their three kids, drawn by its natural beauty and its sense of community. Together they bring two very different creative backgrounds to every project, and a shared belief that a home should be thoughtfully conceived and carefully made."

**Andrew Barker, Founder**

"Andrew spent his early years in the Santa Cruz surf community. Curious about how things work, he taught himself to shape surfboards in his parents' garage before going on to shape for Pearson Arrow. There he learned that a design is only as good as how it performs, and that the real understanding comes from building it yourself.

He earned a BFA from San Jose State University with a focus in pictorial arts. That training shaped how he thinks about composition, color, and expression, and gave him the freedom to approach problems from unexpected angles.

After graduating, he joined BARC Architecture, the family firm his father led for 40 years and his brother now runs, and eventually led its design-build team before starting Stump Development. Today he leads design and serves as general contractor on every project."

**Hailey Barker, Co-Founder, Interior Design**

"Hailey grew up as a competitive dancer in Southern California and came to the Bay Area to dance professionally, later teaching and choreographing. Dance gave her an eye for line, proportion, and movement that most people never learn to see. A calling to help people led her to a sociology degree from San Francisco State University and a credential from San Jose State University. She brings that same attention to how people move through and live in a space to her work at Stump, where she leads interior design and material selections, shaping how each home looks, feels, and comes together."

## Homepage

**"How a project moves" gets a sixth phase**, matching the Process page. Add after 05 Build:

| # | Phase | What happens | Deliverable |
| --- | --- | --- | --- |
| 06 | Closeout | We hand over the finished building as it was intended, with a clear record of what was built. | As-built drawings, warranties, product information and a care guide. |

Also update 05 Build so handover moves to Closeout: what happens = "Skilled crews and trades we trust build to the final detail."; deliverable = "Progress updates throughout."

## Also in this branch

- Delete the three unused photos that show the house number "30" (live-oak-home-front.jpg and both t-house-front.jpg copies), unless one is cropped for Completed Projects.
- Delete the unused intelligence.css.
- Check every page at 1440 and 390 widths before pushing. Push to the PR #6 branch; don't merge.

**Andrew to do (not code):**

- [ ] Make the stump-website GitHub repo private, so old file names, GPS data and house-number photos in the commit history are no longer public. Vercel keeps deploying.
- [ ] Check the bios and Hailey's title with Hailey.
- [ ] Pick finished, moody Live Oak photos if the earlier selection isn't strong enough.
