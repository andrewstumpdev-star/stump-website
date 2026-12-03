# Stump Website — Work Page Brief

Dec 2, 2026 · @Andrew

The Development page becomes Work. It shows how the homepage standard comes to life on 19 Barker Court, then a running build journal, then two completed projects. This is a rough pass of the copy; edit any line directly.

## Page setup

- **Rename** development.html to work.html. Nav label "Development" → "Work" on every page.
- **Redirect** /development.html → /work.html (301) in \_redirects, so search ranking carries over. Update sitemap.xml.
- **Remove** from this page: the "Residential development, refined through production" hero text, the whole "A defined standard. Built to evolve." section, the "Design. Develop. Build." gallery heading, and the "Our Approach / Built to control the full development path" block with "Read Our Thesis →". The standard now lives on the homepage; this page shows it in practice.
- **Same rules as the homepage brief:** plain sentences, no slogans, never "architect"; never say or hint that a completed project is the owner's own home.

**Sitewide logo fix (all pages, same PR):** the header logo must match the homepage once it has docked. Color: charcoal #1B1B1B (the homepage's CHARCOAL filter in js/hero-mark.js), not white. Position: the docked spot over the "M" of STUMP, not the far-left corner. Size is already correct (46px desktop, 40px mobile). Measure the docked position on the scrolled homepage in a browser and match it on every page at desktop and phone widths; don't rely on estimates. Check the charcoal logo reads clearly over the coastal header image on every page.

## Intro and standards in practice

**Label:** Work

**Heading:** 19 Barker Court

**Line:** A new home in Live Oak, documented from early sketches through construction.

**Facts row:** Live Oak, Santa Cruz · 2,532 SF · 4 bed, 2.5 bath · Split level, hillside infill · Completion early 2027

**Section heading:** How 19 Barker meets our standard

Six blocks, using the same titles as the homepage standard. Each block = one large image (photo, drawing or rendering), optional thin annotation lines pointing at the parts named in the text, and two or three sentences. Keep annotations to three or fewer per image so they stay readable on a phone. Alternate image left / right on desktop; stack on mobile.

| # | Title | Copy | Image |
| --- | --- | --- | --- |
| 1 | Site and context | The lot slopes, so the house steps with it. A split-level plan keeps the home low to the street and follows the grade instead of fighting it. | Site section or an exterior that shows the house stepping down the slope |
| 2 | High-performance structure | An engineered mat slab carries the house on the hillside. The walls and roof are sealed and insulated as one continuous envelope. | Slab pour or sheathed frame, annotated: mat slab, wall sheathing, roof underlayment |
| 3 | Designed to be built and lived in | The plan and the framing were worked out together, so open rooms and long spans come from the structure itself. The exposed timber roof framing is both the structure and the finish. | Interior with exposed roof framing (current photo) |
| 4 | Efficiency | The house is all-electric, with no gas line. Systems are sized to the envelope, so they stay small and quiet. | Mechanical or electrical rough-in, or a simple systems diagram |
| 5 | Materials that last and age well | A standing-seam metal roof is built to last decades. \[Confirm siding material.\] Behind both, the weather barrier does the real protection. | Roof and wall detail, annotated: standing-seam roof, siding, weather barrier |
| 6 | Refined through practice | Every cost, schedule and detail from this build is recorded and carried into the next project, so each one starts further ahead. | Drawing set beside the framed house, or a detail sheet |

Until a final photo exists for a block, use the best current site photo and swap it later. The weekly photo picks can supply replacements.

## Follow the Build and Completed Projects

**Follow the Build**

- Heading: Follow the Build
- Line: Photos from the site, added as the work moves forward.
- A dated feed, newest first: one photo plus its caption per entry. Show the latest 6, with "Show earlier" to load more. Keep the current construction progress photos as the first entries.
- Source: approved photos from Drive › P\_012\_19 Barker Ct › 07 Field › Website - Follow the Build, with captions from the sheet "Follow the Build - Photo Log" (columns: Run date, Original file name, Original file ID, Status, Website copy file ID, Caption, Instagram caption). The first weekly run is Dec 7, so the folder and sheet may not exist yet.
- Build it as a static data file in the repo for now (for example data/follow-the-build.json plus optimized images in /photos/barker-journal/). Adding an entry = add one image and one JSON line. No live Drive API on the site. Optimize images to web size; never publish the original phone files.
- The homepage "Follow the Build" button links to this section's anchor (work.html#follow-the-build).

**Completed Projects**

Heading: Completed Projects. Two cards, each with 3 to 5 photos taken from the current Selected Work gallery, a title, a place and one line. No addresses.

| Title | Place | Line |
| --- | --- | --- |
| Single-Family Home | Live Oak | A new home designed and built from the ground up, with clean lines, natural materials and a layout shaped around how its owners live. |
| 510 Lincoln | Downtown Santa Cruz | A historic home remodeled and expanded into three units. A new unit was added while the building's original character was kept, and our partner now holds it as a rental property. |

**Rename the Live Oak photo files.** Their names include the street address (30-barker-front.jpg and so on), which anyone can see in the image link. Rename them to neutral names such as live-oak-home-front.jpg and update every reference, including the homepage hero image (photos/prior-work/30-barker-construction-drew.jpg) and the OG image if it uses one. Check that no page text, alt text or file name names the address.

End of page: one line and a button, the same as the homepage contact block: "Have a property or project in mind? Let's talk." → Contact.

## Confirm before launch

- [ ] Photo sort confirmed: the six /photos/prior-work/30-barker-\* files (white house, metal siding and roof) are the Live Oak home; 510-front.jpg, lincoln-side-yard.jpg and lincoln-rear-yard.jpg are 510 Lincoln.
- [ ] 19 Barker siding material for block 5.
- [ ] Completion wording: "early 2027" vs. the current "Q1 2027".
- [ ] Images for blocks 1, 4 and 6 (site section, systems, drawing set) from Revit or site photos.
- [ ] Copy pass on every line after the build.
