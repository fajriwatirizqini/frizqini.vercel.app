# Project 03 — Redesigning the Official Website of a Local Bakery Brand

**Project 03 · Dea Bakery Website Redesign**

Redesigning the Dea Bakery website from an inconsistent, hard-to-navigate site into a cohesive, maintainable visual system that communicates brand value to users right away.

| | |
|---|---|
| **Role** | UI/UX Designer · UX Writer |
| **Duration** | 4 Weeks |
| **Team** | 1 Designer, 2 Developers |
| **Tools** | Figma · Elementor · Jira |
| **Tags** | UI Design · Web Redesign · Information Architecture · UX Writing · Design System |

---

## TL;DR

- **Problem:** The website grew incrementally without design oversight — the brand was inconsistent across pages, information was hard to find (3+ clicks), content was scattered with no hierarchy, and even small updates always needed a Developer.
- **Solution:** A unified visual system (maroon red + warm cream background + real product photography), new navigation that cuts discovery down to 2 clicks max, and a modular structure the Marketing team can manage on their own in Elementor.
- **Result:** The website was released on deadline with six core pages; key information is found within 2 clicks max (previously 3+ clicks); Marketing can update promos & content without a Developer.
- **Key lesson:** A good redesign isn't about making something look better, but about solving the right problem in a way that can be sustained.

---

## 1. Project Overview

The Dea Bakery website grew incrementally over several years without design oversight. Every update added new sections, menus, and pages — without a cohesive structure. The result: a website that felt cluttered, was hard to navigate, and did not reflect the quality of the products the brand actually offers.

This redesign wasn't just about "making it look nicer" — it was about **solving real problems**: navigation that confused users, content scattered without hierarchy, and a structure that kept the Marketing team dependent on Developers even for small updates.

### Project Brief

> "Redesign the website to reflect the brand professionally, make information easy to find within 2 clicks max, and give the Marketing team the independence to manage content without depending on developers every time."

---

## 2. Goals

Two sets of goals had to be balanced: what the business needs from this website, and what experience users should have.

### Business Goals

- ✓ Present a more professional & modern brand
- ✓ Increase customer trust in product quality
- ✓ Provide a website the Marketing team can update easily
- ✓ Reduce reliance on Developers for daily updates
- ✓ Support ongoing campaigns & promos

### UX Goals

- → Find information within 2 clicks max
- → Clear, easy-to-read content hierarchy
- → Readability & visual consistency across all pages
- → Mobile-first — most users come from mobile
- → Scalable structure for future content additions

---

## 3. My Responsibilities

On this project I worked in three roles at once — not by choice, but because the three are tightly interconnected and can't be separated. A decision in one area immediately affects the others.

| 🎨 UI/UX Designer | 🗂️ Information Architect | ✍️ UX Writer |
|---|---|---|
| Audit the existing visual & UX design | Map the old sitemap & navigation | Rewrite headings & taglines |
| Rework the main layout of every page | Restructure the navigation | Simplify microcopy across all pages |
| Create low-fi & high-fi wireframes | Merge duplicate pages | Align the brand tone of voice |
| Build the style guide (color, type, spacing) | Define clear content categories | Write actionable & specific CTAs |
| Create reusable components in Figma | | |

---

## 4. Problem & Opportunity

The audit of the existing design revealed four structural problems — each also opening up a concrete opportunity for improvement:

| | Problem | → | Opportunity |
|---|---|---|---|
| 🎨 | Brand is inconsistent across pages | → | Unified visual system — the brand feels more credible & trustworthy |
| 🧭 | Information is hard to find (3+ clicks) | → | New navigation cuts discovery down to 2 clicks max |
| 📑 | Content is scattered with no hierarchy | → | Clear structure — users immediately find what is relevant |
| 🔧 | Even small updates always need a Developer | → | Modular structure — Marketing manages content independently |

### Design Question

> "How can the website reflect the brand consistently, keep information findable within 2 clicks, and be managed independently by a non-technical team — within Elementor's constraints?"

---

## 5. Design Process

This design process ran over 4 weeks on a tight timeline — in parallel with other internal projects. The process was structured so that every phase produces output that is used directly in the next phase, not a dead end.

```mermaid
flowchart TD
    A["01 Research & Audit"] --> B["02 Information Architecture"]
    B --> C["03 Wireframing"]
    C --> D["04 UI Design & Style Guide"]
    D --> E["05 Prototype & Handoff"]
    E --> F["06 Implementation Support"]
```

**01 — Research & Audit**
Reviewing the navigation structure, content categories, performance & loading time, and the existing UX flow.
*Output: Audit report + pain point list*

**02 — Information Architecture**
Rebuilding the sitemap around 3 principles: Clarity, Findability, Scalability.
*Output: New sitemap + navigation structure*

**03 — Wireframing**
Creating layout wireframes for the key pages — hero, product page, promo, blog.
*Output: Low-fidelity wireframes per page*

**04 — UI Design & Style Guide**
Building a new visual system: color, typography, spacing, reusable components.
*Output: High-fidelity UI + Style guide*

**05 — Prototype & Handoff**
Building an interactive prototype in Figma & preparing handoff notes for developers.
*Output: Clickable prototype + handoff document*

**06 — Implementation Support**
Supporting developers in Elementor, light custom CSS, responsive mobile review.
*Output: Website live on schedule*

---

## 6. UI Exploration

No design decision was made without a reason. In every critical area, I ran small iterations before settling on a final direction — making sure every choice could be justified in terms of both UX and implementation feasibility.

### Exploration 01 — Color System

**Thinking**
The existing colors didn't reflect a bakery brand — too generic and not appetite-inducing. The question: which color could visually convey 'artisanal, warm, trustworthy' without feeling cliché?

**Exploration**
I tested several primary color directions before settling on the one most consistent with the existing Dea Bakery brand mark — not a new color detached from the old identity.

> **Final Decision:** Maroon red was chosen as the primary (navbar, CTA, discount badge), paired with a warm cream background — keeping the warm, bakery feel while looking more solid and branded than the old version.

![Color system — top crop of the Dea Bakery website Homepage](<../assets/Home.png>)

### Exploration 02 — Navigation Structure

**Thinking**
The old navigation had many items with no hierarchy. I needed to understand: which items do users access most often? What can be consolidated without losing important content?

**Exploration**
The structure was simplified to the core items that reflect visitors' main needs — getting to know the brand, viewing the menu, finding a location, and reading updates — with lightweight dropdowns for the sub-categories still needed.

> **Final Decision:** Final: About (dropdown) · Our Menu (dropdown) · Our Service · Our Store · Career · Blog. A sticky navbar in solid primary color so it is always accessible and instantly recognizable on every page.

![Navigation structure — navbar on the Dea Bakery website Homepage](<../assets/Home.png>)

### Exploration 03 — Hero Layout

**Thinking**
The hero is the first impression — on the old website, the hero had no single clear message. How can the hero convey the value proposition and brand character within seconds?

**Exploration**
Each page got a hero tailored to its purpose — a product hero with appetizing photography on the Menu page, a narrative hero on the About & CSR pages — rather than one generic hero template reused everywhere.

> **Final Decision:** The Menu page uses a close-up product photography hero with a more personal tagline ('Kenalan Yuk Sama Rasa Baru!' — "Come meet our new flavors!") and category filter CTAs directly beneath it.

![Hero Layout — hero of the Our Menu page on the Dea Bakery website](<../assets/Our Menu - Roti Manis.png>)

### Exploration 04 — Product Card Component

**Thinking**
The product card needs to communicate 3 things quickly: an appetizing image, a prominent discount badge, and a clear product name — and it must be duplicable by the Marketing team without a developer.

**Exploration**
Iterations converged on a card grid with large, real product photos as the main focus, rather than a list layout or dense cards packed with text elements.

> **Final Decision:** A 4-column grid (desktop) with full product photos, a red discount badge in the corner, and the product name below — category filters as pills above the grid for quick navigation between variants.

![Product Card Component — product grid on the Our Menu page of the Dea Bakery website](<../assets/Our Menu - Roti Manis.png>)

---

## 7. Final Pages

Six core pages were released — from the homepage to the CSR program — each with a hero and content structure tailored to its own purpose.

**Homepage**
![Homepage — Dea Bakery website](<../assets/Home.png>)
Hero carousel, "Awal Mula Kami" (Our Beginning), Our Latest Blogs, Dea Promo, Our Popular After Meal, Order From App, Dea Friends, Our Social Media.

**About Us**
![About Us page — Dea Bakery website](<../assets/About Us.png>)
Discover Who We Are, We Are Dea Family, Certification & Achievement (Halal, BPOM, MURI), Our Commitment.

**Our Story — Company Timeline**
![Our Story — Company Timeline page — Dea Bakery website](<../assets/Our Story.png>)
The brand's journey from 2001 to national expansion in 2025.

**Our Menu**
![Our Menu page — Dea Bakery website](<../assets/Our Menu - Roti Manis.png>)
Product hero, category filters, and a product grid with discount badges.

**Our Store**
![Our Store page — Dea Bakery website](<../assets/Our Store.png>)
Store location search with address & opening-hours cards.

**CSR Program**
![CSR Program page — Dea Bakery website](<../assets/CSR Program.png>)
Three pillars of social contribution and the MURI record achievement.

---

## 8. Deliverables

Three main deliverables came out of this project — each serving a different purpose in the project lifecycle.

### Deliverable 1 — Visual System

Maroon red as the primary color — used consistently across the navbar, CTAs, and discount badges on every page — paired with a warm cream background and real product photography as the main visual element, replacing the generic placeholders of the old version.

- Consistent navbar & CTA
- Real product photography
- Standardized discount badge
- Reusable card component

### Deliverable 2 — Final UI (Page Sections)

| Page | Sections | Status |
|---|---|---|
| **Homepage** | Hero carousel · Awal Mula Kami (Our Beginning) · Our Latest Blogs · Dea Promo · Our Popular After Meal · Order From App · Dea Friends · Our Social Media | Released |
| **About Us** | Our Mission · We Are Dea Family · Certification & Achievement · Our Commitment | Released |
| **Our Story** | Company Timeline 2001–2025 | Released |
| **Our Menu** | Product hero · Category filters · Product grid with discount badges | Released |
| **Our Store** | Location search · Store cards (address, opening hours) | Released |
| **CSR Program** | 3 Pillars of Social Contribution · MURI Record Achievement | Released |

### Deliverable 3 — Prototype

An interactive prototype built in Figma to simulate navigation between pages and validate the user flow before handoff to developers.

| | Component | Description |
|---|---|---|
| 🔗 | **Navigation Flow** | Simulated navigation from Homepage → Our Menu → Our Store → About Us |
| 📱 | **Mobile Responsiveness** | Mobile-view prototype to validate the layout on small screens |
| 📋 | **Handoff Notes** | Annotations for spacing, color tokens, and component behavior for developers |

> **Prototype scope:** Focused on the main user flows — finding products, accessing promos, and contacting a store. Micro-animation interactions were not prototyped because of Elementor constraints.

---

## 9. Challenges

Every project has obstacles — what sets them apart is how those obstacles are handled. Here are the four biggest challenges on this project, and how I tackled them.

### 01 — Elementor Grid Limitations

- **Context:** Elementor does not support precise CSS grid like Figma does. Complex multi-column layouts can't be built natively.
- **Solution:** The design was simplified to standard columns (1/2/3 columns). Light custom CSS was added only for spacing and alignment that couldn't be achieved natively.
- **Key Learning:** *Designing 'buildable' is a skill of its own. I learned to design within the tool's constraints rather than fight them.*

### 02 — Unstable Mobile Responsiveness

- **Context:** Elements shifted unpredictably in Elementor's mobile view — spacing and font size were often inconsistent across devices.
- **Solution:** A mobile-first approach was applied from the start. Every section was reviewed at 3 breakpoints (mobile, tablet, desktop), with manual overrides on a few critical elements.
- **Key Learning:** *Mobile-first isn't just a UX philosophy — in Elementor, it's also an implementation strategy for avoiding rework.*

### 03 — Fast Timeline vs. Design Quality

- **Context:** The project ran in parallel with several other internal projects. Marketing needed a fast release, but I didn't want to sacrifice system consistency.
- **Solution:** Work was prioritized by impact: navigation & homepage first (high-traffic), inner pages later (lower priority). The style guide was created up front so all pages stayed consistent without per-element review.
- **Key Learning:** *A style guide is a force multiplier. With a solid system in place early, execution speed on subsequent pages increased significantly.*

### 04 — Marketing Team Autonomy

- **Context:** One of the project goals was for Marketing to update content independently. But any component that was 'too custom' was hard to duplicate without a developer.
- **Solution:** Every section was designed as a 'block' that can be duplicated in Elementor. A short internal guide was written for Marketing — how to update promos, add products, and edit blogs without touching code.
- **Key Learning:** *Designing for the maintainer is part of the design deliverable — not an afterthought.*

---

## 10. Impact

The website was released on deadline. The impact spans three dimensions: user experience, business operations, and maintenance efficiency.

### UX Impact

| Metric | Meaning |
|---|---|
| **≤ 2 clicks** | Key information found within 2 clicks max — down from 3+ clicks before |
| **↑ Consistency** | The brand feels more modern & trustworthy — navigation became intuitive |
| **↑ Mobile** | Responsive layout is stable on all devices — the mobile-first approach worked |

### Business Impact

| Metric | Meaning |
|---|---|
| **On-time** | Website released on deadline — the tight release schedule was met |
| **Self-serve** | Marketing can update promos & content without a Developer |
| **↑ Campaign** | Campaign content can be published on time |

### Technical Impact

| Metric | Meaning |
|---|---|
| **↓ Load time** | Lighter page load through WebP image optimization & minimal plugins |
| **Modular** | Modular structure makes maintenance easy without touching code |
| **↑ Responsive** | Responsive layout is more stable across all device breakpoints |

---

## 11. Reflection

What stood out most about this project wasn't the final result — but the way of thinking I had to use throughout the process.

**Constraints as a thinking tool:** Elementor wasn't the enemy — it was a constraint that forced me to think more rigorously about what is truly needed. A 'buildable' design is just as important as a 'beautiful' one.

**IA before UI:** The most impactful change on this project wasn't visual — it was structural. Tidying up the navigation and merging duplicate pages delivered more UX value than any color or font ever could.

**Designing for the maintainer:** Building modular components and an internal guide for Marketing is part of the design deliverable, just as important as the Figma file. A great-looking website that can't be maintained is an asset that quickly becomes a liability.

### Key Takeaway

A good redesign isn't about making something look better — it's about solving the right problem in a way that can be sustained. Understanding the business context, working within real constraints, and designing for the people who will maintain the product long after the project ends: that is what made this redesign truly succeed.
