# Project 03 — Rebuilding the Dea Bakery Website: Four Design Decisions and Their Proof

**Project 03 · Dea Bakery Website Redesign**

A redesign of an inconsistent, hard-to-navigate site. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven.

|  |  |
|---|---|
| **Role** | UI/UX Designer · UX Writer |
| **Duration** | 4 Weeks |
| **Team** | 1 Designer, 2 Developers |
| **Tools** | Figma · Elementor · Jira |
| **Tags** | UI Design · Web Redesign · Information Architecture · UX Writing · Design System |

---

## 1. Context

The website grew over several years without design oversight. Every update added sections, menus, and pages with no cohesive structure.

**The brief:** reflect the brand professionally, make information findable within 2 clicks, and let the Marketing team manage content without depending on developers.

## 2. Problem

The design audit found four structural problems:

| Problem | What it caused |
|---|---|
| Inconsistent brand | Pages did not look like one company. |
| Hard to find information | Key information took 3+ clicks. |
| Scattered content | No hierarchy. |
| Developer dependency | Even small updates needed a developer. |

**How might we** keep the brand consistent, keep information within 2 clicks, and let a non-technical team manage it, inside Elementor's limits?

## 3. How Decisions Were Made

I was the only designer, working as UI/UX designer, information architect, and UX writer. Each call was checked against the brief and against what Elementor could build.

| Step | Output used by the next step |
|---|---|
| Research and audit | Audit report and pain point list |
| Information architecture | New sitemap and navigation |
| Wireframing | Low-fidelity wireframes |
| UI design | High-fidelity UI and style guide |
| Prototype and handoff | Clickable Figma prototype and notes |
| Implementation support | Live website |

Time was tight, so work was ordered by impact: navigation and homepage first, inner pages later. The prototype simulated the main flows before handoff. No user test results are recorded.

## 4. Decision 1: Fix the structure before the visuals

**The question:** How can visitors reach what they need within 2 clicks?

| Option | Verdict | Why |
|---|---|---|
| Restyle the old navigation | Rejected | Keeps many items with no hierarchy, and the duplicate pages. |
| New navigation | **Chosen** | Six core items with light dropdowns, duplicate pages merged, sticky navbar. |

**Proof (design audit):** The audit found key information took 3+ clicks. The new structure follows three principles: clarity, findability, scalability.

**Final call:** About, Our Menu, Our Service, Our Store, Career, Blog.

**Decided by:** Me, as the only designer.

**Status:** Released. Key information is within 2 clicks.

![Homepage — Dea Bakery website](<../assets/Home.png>)

## 5. Decision 2: Design what Elementor can build

**The question:** Should the design follow Figma's freedom or the build tool's limits?

| Option | Verdict | Why |
|---|---|---|
| Complex custom layouts | Rejected | Cannot be built natively, and are harder to keep stable on mobile. |
| Simple columns, light custom CSS | **Chosen** | Buildable on schedule, with custom code only for spacing and alignment. |

**Proof (build constraint):** Elementor does not support precise CSS grid, and elements shifted unpredictably in its mobile view.

**Final call:** Design mobile-first and review every section at three breakpoints.

**Trade-off:** Some layout ideas were simplified.

**Decided by:** Me, with developer support in implementation.

**Status:** Released on deadline.

## 6. Decision 3: Every section is a block Marketing can copy

**The question:** Who maintains the site after launch?

| Option | Verdict | Why |
|---|---|---|
| One-off custom components | Rejected | Looks tailored, but Marketing cannot duplicate them without a developer. |
| Reusable blocks and a guide | **Chosen** | Duplicate a section, swap the content. Large photo cards for products. |

**Proof (brief requirement):** Marketing independence was part of the brief. A short internal guide covers promos, products, and blogs without code.

**Final call:** Build a style guide first, then reusable sections and one product card.

**Decided by:** Me, as the only designer.

**Status:** Released. Marketing updates promos and content without a developer.

![Our Menu page — Dea Bakery website](<../assets/Our Menu - Roti Manis.png>)

## 7. Decision 4: Keep the brand's own color

**The question:** Which color says artisanal, warm, and trustworthy?

| Option | Verdict | Why |
|---|---|---|
| A new color direction | Rejected | Detached from the identity customers already know. |
| Maroon red and warm cream | **Chosen** | Matches the existing Dea Bakery brand mark. |

**Proof (color exploration):** Several primary directions were compared, then checked for consistency with the brand mark.

**Final call:** Maroon for navbar, buttons, and discount badges, on a warm cream background.

**Decided by:** Me, as the only designer.

**Status:** Released.

## 8. Other Pages

![About Us page](<../assets/About Us.png>)

![Our Story page](<../assets/Our Story.png>)

![Our Store page](<../assets/Our Store.png>)

![CSR Program page](<../assets/CSR Program.png>)

## 9. Proven and Not Yet Proven

| Decision | Support so far | Still to measure |
|---|---|---|
| New navigation | 3+ clicks before, within 2 after | Task success with real visitors |
| Buildable design | Released on deadline | Load time before and after |
| Reusable blocks | Marketing updates without a developer | Developer requests per month |
| Brand color | Matches the brand mark | Visitor perception of the brand |

## 10. Reflection

**Structure before visuals.** Tidying navigation and merging duplicate pages mattered more than color or type.

**Constraints sharpen thinking.** A buildable design is as important as a beautiful one.

**Design for the maintainer.** A site that cannot be updated soon becomes a liability.
