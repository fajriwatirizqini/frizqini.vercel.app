import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import homeScreenshot from "@/assets/Home.png";
import aboutUsScreenshot from "@/assets/About Us.png";
import ourStoryScreenshot from "@/assets/Our Story.png";
import ourMenuScreenshot from "@/assets/Our Menu - Roti Manis.png";
import ourStoreScreenshot from "@/assets/Our Store.png";
import csrProgramScreenshot from "@/assets/CSR Program.png";

// ─── Goals Grid ──────────────────────────────────────────────────────────────

const GoalsGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
    <div className="bg-card rounded-xl p-5 border border-border">
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-accent mb-3">
        Business Goals
      </p>
      <ul className="space-y-2">
        {[
          "Present a more professional & modern brand",
          "Increase customer trust in product quality",
          "Provide a website the Marketing team can update easily",
          "Reduce reliance on Developers for daily updates",
          "Support ongoing campaigns & promos",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="text-accent font-bold mt-0.5 shrink-0">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
    <div className="bg-card rounded-xl p-5 border border-border">
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        UX Goals
      </p>
      <ul className="space-y-2">
        {[
          "Find information within 2 clicks max",
          "Clear, easy-to-read content hierarchy",
          "Readability & visual consistency across all pages",
          "Mobile-first — most users come from mobile",
          "Scalable structure for future content additions",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="text-muted-foreground/50 font-bold mt-0.5 shrink-0">→</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// ─── Responsibilities ────────────────────────────────────────────────────────

const ResponsibilityTable = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
    {[
      {
        role: "UI/UX Designer",
        icon: "🎨",
        items: [
          "Audit the existing visual & UX design",
          "Rework the main layout of every page",
          "Create low-fi & high-fi wireframes",
          "Build the style guide (color, type, spacing)",
          "Create reusable components in Figma",
        ],
        accent: true,
      },
      {
        role: "Information Architect",
        icon: "🗂️",
        items: [
          "Map the old sitemap & navigation",
          "Restructure the navigation",
          "Merge duplicate pages",
          "Define clear content categories",
        ],
        accent: false,
      },
      {
        role: "UX Writer",
        icon: "✍️",
        items: [
          "Rewrite headings & taglines",
          "Simplify microcopy across all pages",
          "Align the brand tone of voice",
          "Write actionable & specific CTAs",
        ],
        accent: false,
      },
    ].map((col) => (
      <div key={col.role} className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-base">{col.icon}</span>
          <p className={`font-display font-semibold text-xs tracking-widest uppercase ${col.accent ? "text-accent" : "text-muted-foreground"}`}>
            {col.role}
          </p>
        </div>
        <ul className="space-y-1.5">
          {col.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
              <span className={`font-bold mt-0.5 shrink-0 ${col.accent ? "text-accent" : "text-muted-foreground/40"}`}>·</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// ─── Problem → Advantage ────────────────────────────────────────────────────

const ProblemAdvantageList = () => (
  <div className="space-y-2.5 mt-2">
    {[
      { icon: "🎨", problem: "Brand is inconsistent across pages", advantage: "Unified visual system — the brand feels more credible & trustworthy" },
      { icon: "🧭", problem: "Information is hard to find (3+ clicks)", advantage: "New navigation cuts discovery down to 2 clicks max" },
      { icon: "📑", problem: "Content is scattered with no hierarchy", advantage: "Clear structure — users immediately find what is relevant" },
      { icon: "🔧", problem: "Even small updates always need a Developer", advantage: "Modular structure — Marketing manages content independently" },
    ].map((item) => (
      <div key={item.problem} className="flex items-center gap-3 bg-card rounded-xl p-3.5 border border-border">
        <span className="text-base shrink-0">{item.icon}</span>
        <p className="text-sm text-muted-foreground flex-1">{item.problem}</p>
        <span className="text-accent text-xs shrink-0">→</span>
        <p className="text-sm text-foreground font-medium flex-1">{item.advantage}</p>
      </div>
    ))}
  </div>
);

// ─── Design Process Flow ──────────────────────────────────────────────────────

const ProcessFlow = () => (
  <div className="flex flex-col gap-2">
    {[
      {
        step: "01",
        phase: "Research & Audit",
        desc: "Reviewing the navigation structure, content categories, performance & loading time, and the existing UX flow",
        output: "Audit report + pain point list",
      },
      {
        step: "02",
        phase: "Information Architecture",
        desc: "Rebuilding the sitemap around 3 principles: Clarity, Findability, Scalability",
        output: "New sitemap + navigation structure",
      },
      {
        step: "03",
        phase: "Wireframing",
        desc: "Creating layout wireframes for the key pages — hero, product page, promo, blog",
        output: "Low-fidelity wireframes per page",
      },
      {
        step: "04",
        phase: "UI Design & Style Guide",
        desc: "Building a new visual system: color, typography, spacing, reusable components",
        output: "UI high-fidelity + Style guide",
      },
      {
        step: "05",
        phase: "Prototype & Handoff",
        desc: "Building an interactive prototype in Figma & preparing handoff notes for developers",
        output: "Clickable prototype + handoff document",
      },
      {
        step: "06",
        phase: "Implementation Support",
        desc: "Supporting developers in Elementor, light custom CSS, responsive mobile review",
        output: "Website live on schedule",
      },
    ].map((item, i, arr) => (
      <div key={item.step} className="flex items-start gap-3">
        <div className="flex flex-col items-center shrink-0">
          <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
            <span className="text-accent font-display font-bold text-xs">{item.step}</span>
          </div>
          {i < arr.length - 1 && <div className="w-px h-6 bg-border mt-1" />}
        </div>
        <div className="pt-1 pb-2">
          <p className="font-display font-semibold text-sm text-foreground">{item.phase}</p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
          <span className="inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
            Output: {item.output}
          </span>
        </div>
      </div>
    ))}
  </div>
);

// ─── UI Exploration Cards ─────────────────────────────────────────────────────

// Top-cropped preview of a full-page screenshot — shows navbar + hero band
const ScreenCrop = ({ src, heightClass = "h-40" }: { src: string; heightClass?: string }) => (
  <div className={`mt-3 rounded-xl border border-border overflow-hidden ${heightClass}`}>
    <img src={src} alt="" className="w-full h-full object-cover object-top" />
  </div>
);

const UIExplorationCards = () => (
  <div className="space-y-5">
    {[
      {
        area: "Color System",
        thinking:
          "The existing colors didn't reflect a bakery brand — too generic and not appetite-inducing. The question: which color could visually convey 'artisanal, warm, trustworthy' without feeling cliché?",
        exploration:
          "I tested several primary color directions before settling on the one most consistent with the existing Dea Bakery brand mark — not a new color detached from the old identity.",
        decision:
          "Maroon red was chosen as the primary (navbar, CTA, discount badge), paired with a warm cream background — keeping the warm, bakery feel while looking more solid and branded than the old version.",
        visual: <ScreenCrop src={homeScreenshot} heightClass="h-44" />,
      },
      {
        area: "Navigation Structure",
        thinking:
          "The old navigation had many items with no hierarchy. I needed to understand: which items do users access most often? What can be consolidated without losing important content?",
        exploration:
          "The structure was simplified to the core items that reflect visitors' main needs — getting to know the brand, viewing the menu, finding a location, and reading updates — with lightweight dropdowns for the sub-categories still needed.",
        decision:
          "Final: About (dropdown) · Our Menu (dropdown) · Our Service · Our Store · Career · Blog. A sticky navbar in solid primary color so it is always accessible and instantly recognizable on every page.",
        visual: <ScreenCrop src={homeScreenshot} heightClass="h-16" />,
      },
      {
        area: "Hero Layout",
        thinking:
          "The hero is the first impression — on the old website, the hero had no single clear message. How can the hero convey the value proposition and brand character within seconds?",
        exploration:
          "Each page got a hero tailored to its purpose — a product hero with appetizing photography on the Menu page, a narrative hero on the About & CSR pages — rather than one generic hero template reused everywhere.",
        decision:
          "The Menu page uses a close-up product photography hero with a more personal tagline ('Kenalan Yuk Sama Rasa Baru!' — \"Come meet our new flavors!\") and category filter CTAs directly beneath it.",
        visual: <ScreenCrop src={ourMenuScreenshot} heightClass="h-48" />,
      },
      {
        area: "Product Card Component",
        thinking:
          "The product card needs to communicate 3 things quickly: an appetizing image, a prominent discount badge, and a clear product name — and it must be duplicable by the Marketing team without a developer.",
        exploration:
          "Iterations converged on a card grid with large, real product photos as the main focus, rather than a list layout or dense cards packed with text elements.",
        decision:
          "A 4-column grid (desktop) with full product photos, a red discount badge in the corner, and the product name below — category filters as pills above the grid for quick navigation between variants.",
        visual: <ScreenCrop src={ourMenuScreenshot} heightClass="h-52" />,
      },
    ].map((item, i) => (
      <div key={item.area} className="rounded-xl border border-border overflow-hidden">
        <div className="bg-secondary px-5 py-3 flex items-center gap-3">
          <span className="text-xs font-display font-semibold text-accent tracking-widest uppercase">
            Exploration {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-display font-bold text-foreground">{item.area}</span>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Thinking</p>
            <p className="text-sm text-secondary-foreground leading-relaxed">{item.thinking}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Exploration</p>
            <p className="text-sm text-secondary-foreground leading-relaxed">{item.exploration}</p>
          </div>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3">
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-accent mb-1">Final Decision</p>
            <p className="text-sm text-muted-foreground">{item.decision}</p>
          </div>
          {item.visual}
        </div>
      </div>
    ))}
  </div>
);

// ─── Final Pages ──────────────────────────────────────────────────────────────

const FinalPagesGallery = () => (
  <div className="space-y-6">
    {[
      { src: homeScreenshot, label: "Homepage", desc: "Hero carousel, \"Awal Mula Kami\" (Our Beginning), Our Latest Blogs, Dea Promo, Our Popular After Meal, Order From App, Dea Friends, Our Social Media" },
      { src: aboutUsScreenshot, label: "About Us", desc: "Discover Who We Are, We Are Dea Family, Certification & Achievement (Halal, BPOM, MURI), Our Commitment" },
      { src: ourStoryScreenshot, label: "Our Story — Company Timeline", desc: "The brand's journey from 2001 to national expansion in 2025" },
      { src: ourMenuScreenshot, label: "Our Menu", desc: "Product hero, category filters, and a product grid with discount badges" },
      { src: ourStoreScreenshot, label: "Our Store", desc: "Store location search with address & opening-hours cards" },
      { src: csrProgramScreenshot, label: "CSR Program", desc: "Three pillars of social contribution and the MURI record achievement" },
    ].map((page) => (
      <figure key={page.label} className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-border bg-card">
          <img src={page.src} alt={`${page.label} page — Dea Bakery website`} className="w-full h-auto block" loading="lazy" />
        </div>
        <figcaption>
          <p className="font-display font-semibold text-sm text-foreground">{page.label}</p>
          <p className="text-xs text-muted-foreground">{page.desc}</p>
        </figcaption>
      </figure>
    ))}
  </div>
);

// ─── Final Deliverables ───────────────────────────────────────────────────────

const FinalDeliverables = () => (
  <div className="space-y-6">
    {/* Style Guide */}
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        Deliverable 1 — Visual System
      </p>
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Maroon red as the primary color — used consistently across the navbar, CTAs, and discount
          badges on every page — paired with a warm cream background and real product photography
          as the main visual element, replacing the generic placeholders of the old version.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {["Consistent navbar & CTA", "Real product photography", "Standardized discount badge", "Reusable card component"].map((s) => (
            <span key={s} className="text-[10px] px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* UI Final Pages */}
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        Deliverable 2 — Final UI (Page Sections)
      </p>
      <div className="space-y-3">
        {[
          {
            page: "Homepage",
            sections: ["Hero carousel", "Awal Mula Kami (Our Beginning)", "Our Latest Blogs", "Dea Promo", "Our Popular After Meal", "Order From App", "Dea Friends", "Our Social Media"],
            status: "Released",
          },
          {
            page: "About Us",
            sections: ["Our Mission", "We Are Dea Family", "Certification & Achievement", "Our Commitment"],
            status: "Released",
          },
          {
            page: "Our Story",
            sections: ["Company Timeline 2001–2025"],
            status: "Released",
          },
          {
            page: "Our Menu",
            sections: ["Product hero", "Category filters", "Product grid with discount badges"],
            status: "Released",
          },
          {
            page: "Our Store",
            sections: ["Location search", "Store cards (address, opening hours)"],
            status: "Released",
          },
          {
            page: "CSR Program",
            sections: ["3 Pillars of Social Contribution", "MURI Record Achievement"],
            status: "Released",
          },
        ].map((item) => (
          <div key={item.page} className="flex gap-4 bg-card rounded-xl p-4 border border-border">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <p className="font-display font-semibold text-sm text-foreground">{item.page}</p>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                  {item.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.sections.map((s) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Prototype */}
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">
        Deliverable 3 — Prototype
      </p>
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">
          An interactive prototype built in Figma to simulate navigation between pages and
          validate the user flow before handoff to developers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              title: "Navigation Flow",
              desc: "Simulated navigation from Homepage → Our Menu → Our Store → About Us",
              icon: "🔗",
            },
            {
              title: "Mobile Responsiveness",
              desc: "Mobile-view prototype to validate the layout on small screens",
              icon: "📱",
            },
            {
              title: "Handoff Notes",
              desc: "Annotations for spacing, color tokens, and component behavior for developers",
              icon: "📋",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 bg-secondary rounded-xl p-3.5 border border-border">
              <span className="text-lg shrink-0">{item.icon}</span>
              <div>
                <p className="font-display font-semibold text-xs text-foreground mb-0.5">{item.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Prototype scope:</span> Focused on the main user flows — finding products, accessing promos, and contacting a store. Micro-animation interactions were not prototyped because of Elementor constraints.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ─── Challenges ───────────────────────────────────────────────────────────────

const ChallengeCards = () => (
  <div className="space-y-3">
    {[
      {
        num: "01",
        challenge: "Elementor Grid Limitations",
        context: "Elementor does not support precise CSS grid like Figma does. Complex multi-column layouts can't be built natively.",
        solution: "The design was simplified to standard columns (1/2/3 columns). Light custom CSS was added only for spacing and alignment that couldn't be achieved natively.",
        learning: "Designing 'buildable' is a skill of its own. I learned to design within the tool's constraints rather than fight them.",
      },
      {
        num: "02",
        challenge: "Unstable Mobile Responsiveness",
        context: "Elements shifted unpredictably in Elementor's mobile view — spacing and font size were often inconsistent across devices.",
        solution: "A mobile-first approach was applied from the start. Every section was reviewed at 3 breakpoints (mobile, tablet, desktop), with manual overrides on a few critical elements.",
        learning: "Mobile-first isn't just a UX philosophy — in Elementor, it's also an implementation strategy for avoiding rework.",
      },
      {
        num: "03",
        challenge: "Fast Timeline vs. Design Quality",
        context: "The project ran in parallel with several other internal projects. Marketing needed a fast release, but I didn't want to sacrifice system consistency.",
        solution: "Work was prioritized by impact: navigation & homepage first (high-traffic), inner pages later (lower priority). The style guide was created up front so all pages stayed consistent without per-element review.",
        learning: "A style guide is a force multiplier. With a solid system in place early, execution speed on subsequent pages increased significantly.",
      },
      {
        num: "04",
        challenge: "Marketing Team Autonomy",
        context: "One of the project goals was for Marketing to update content independently. But any component that was 'too custom' was hard to duplicate without a developer.",
        solution: "Every section was designed as a 'block' that can be duplicated in Elementor. A short internal guide was written for Marketing — how to update promos, add products, and edit blogs without touching code.",
        learning: "Designing for the maintainer is part of the design deliverable — not an afterthought.",
      },
    ].map((item) => (
      <div key={item.num} className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="bg-secondary px-5 py-3 flex items-center gap-3">
          <span className="font-display font-bold text-2xl text-accent/20 leading-none">{item.num}</span>
          <p className="font-display font-bold text-sm text-foreground">{item.challenge}</p>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Context</p>
            <p className="text-sm text-muted-foreground">{item.context}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Solution</p>
            <p className="text-sm text-secondary-foreground">{item.solution}</p>
          </div>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-2.5">
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-accent mb-0.5">Key Learning</p>
            <p className="text-sm text-muted-foreground italic">{item.learning}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

// ─── Impact ───────────────────────────────────────────────────────────────────

const ImpactGrid = () => (
  <div className="space-y-6">
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">UX Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "≤ 2 clicks", label: "Key information found within 2 clicks max — down from 3+ clicks before" },
          { metric: "↑ Consistency", label: "The brand feels more modern & trustworthy — navigation became intuitive" },
          { metric: "↑ Mobile", label: "Responsive layout is stable on all devices — the mobile-first approach worked" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-accent mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">Business Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "On-time", label: "Website released on deadline — the tight release schedule was met" },
          { metric: "Self-serve", label: "Marketing can update promos & content without a Developer" },
          { metric: "↑ Campaign", label: "Campaign content can be published on time" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-foreground mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.label}</p>
          </div>
        ))}
      </div>
    </div>

    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">Technical Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "↓ Load time", label: "Lighter page load through WebP image optimization & minimal plugins" },
          { metric: "Modular", label: "Modular structure makes maintenance easy without touching code" },
          { metric: "↑ Responsive", label: "Responsive layout is more stable across all device breakpoints" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-accent/70 mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Page Component ──────────────────────────────────────────────────────────

const ProjectWebsiteDeaBakery = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 03"
          title="Redesigning the Official Website of a Local Bakery Brand"
          subtitle="Redesigning the Dea Bakery website from an inconsistent, hard-to-navigate site into a cohesive, maintainable visual system that communicates brand value to users right away."
          tags={["UI Design", "Web Redesign", "Information Architecture", "UX Writing", "Design System"]}
        />

        <MetaRow
          items={[
            { label: "Duration", value: "4 Weeks" },
            { label: "Team", value: "1 Designer, 2 Developers" },
            { label: "Role", value: "UI/UX Designer · UX Writer" },
            { label: "Tools", value: "Figma · Elementor · Jira" },
          ]}
        />

        {/* 01 — Overview */}
        <SectionBlock label="01 — Project Overview" index={0}>
          <p>
            The Dea Bakery website grew incrementally over several years without design oversight.
            Every update added new sections, menus, and pages — without a cohesive structure.
            The result: a website that felt cluttered, was hard to navigate, and did not reflect the
            quality of the products the brand actually offers.
          </p>
          <p>
            This redesign wasn't just about "making it look nicer" — it was about <strong>solving real problems</strong>:
            navigation that confused users, content scattered without hierarchy, and a structure that kept
            the Marketing team dependent on Developers even for small updates.
          </p>
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5 mt-2">
            <p className="font-display font-semibold text-sm text-foreground mb-1">Project Brief</p>
            <p className="text-sm text-muted-foreground italic leading-relaxed">
              "Redesign the website to reflect the brand professionally, make information easy to
              find within 2 clicks max, and give the Marketing team the independence to manage content
              without depending on developers every time."
            </p>
          </div>
        </SectionBlock>

        {/* 02 — Goals & Objectives */}
        <SectionBlock label="02 — Goals" index={1}>
          <p>
            Two sets of goals had to be balanced: what the business needs from this website,
            and what experience users should have.
          </p>
          <GoalsGrid />
        </SectionBlock>

        {/* 03 — My Responsibilities */}
        <SectionBlock label="03 — My Responsibilities" index={2}>
          <p>
            On this project I worked in three roles at once — not by choice, but because
            the three are tightly interconnected and can't be separated. A decision in one area
            immediately affects the others.
          </p>
          <ResponsibilityTable />
        </SectionBlock>

        {/* 04 — Problem → Advantage */}
        <SectionBlock label="04 — Problem & Opportunity" index={3}>
          <p>
            The audit of the existing design revealed four structural problems — each also opening up
            a concrete opportunity for improvement:
          </p>
          <ProblemAdvantageList />
          <div className="bg-secondary rounded-xl p-4 border border-border mt-4">
            <p className="text-sm font-display font-semibold text-foreground leading-snug">
              "How can the website reflect the brand consistently, keep information findable within 2 clicks,
              and be managed independently by a non-technical team — within Elementor's constraints?"
            </p>
          </div>
        </SectionBlock>

        {/* 05 — Design Process */}
        <SectionBlock label="05 — Design Process" index={4}>
          <p>
            This design process ran over 4 weeks on a tight timeline — in parallel
            with other internal projects. The process was structured so that every phase produces
            output that is used directly in the next phase, not a dead end.
          </p>
          <ProcessFlow />
        </SectionBlock>

        {/* 06 — UI Exploration */}
        <SectionBlock label="06 — UI Exploration" index={5}>
          <p>
            No design decision was made without a reason. In every critical area, I
            ran small iterations before settling on a final direction — making sure every choice
            could be justified in terms of both UX and implementation feasibility.
          </p>
          <UIExplorationCards />
        </SectionBlock>

        {/* 07 — Final Pages */}
        <SectionBlock label="07 — Final Pages" index={6}>
          <p>
            Six core pages were released — from the homepage to the CSR program — each
            with a hero and content structure tailored to its own purpose.
          </p>
          <FinalPagesGallery />
        </SectionBlock>

        {/* 08 — Deliverables */}
        <SectionBlock label="08 — Deliverables" index={7}>
          <p>
            Three main deliverables came out of this project — each serving a different
            purpose in the project lifecycle.
          </p>
          <FinalDeliverables />
        </SectionBlock>

        {/* 09 — Challenges */}
        <SectionBlock label="09 — Challenges" index={8}>
          <p>
            Every project has obstacles — what sets them apart is how those obstacles are handled.
            Here are the four biggest challenges on this project, and how I tackled them.
          </p>
          <ChallengeCards />
        </SectionBlock>

        {/* 10 — Impact */}
        <SectionBlock label="10 — Impact" index={9}>
          <p>
            The website was released on deadline. The impact spans three dimensions:
            user experience, business operations, and maintenance efficiency.
          </p>
          <ImpactGrid />
        </SectionBlock>

        {/* 11 — Reflection */}
        <SectionBlock label="11 — Reflection" index={10}>
          <p>
            What stood out most about this project wasn't the final result — but the way of thinking
            I had to use throughout the process.
          </p>
          <div className="space-y-3">
            {[
              {
                label: "Constraints as a thinking tool",
                value: "Elementor wasn't the enemy — it was a constraint that forced me to think more rigorously about what is truly needed. A 'buildable' design is just as important as a 'beautiful' one.",
              },
              {
                label: "IA before UI",
                value: "The most impactful change on this project wasn't visual — it was structural. Tidying up the navigation and merging duplicate pages delivered more UX value than any color or font ever could.",
              },
              {
                label: "Designing for the maintainer",
                value: "Building modular components and an internal guide for Marketing is part of the design deliverable, just as important as the Figma file. A great-looking website that can't be maintained is an asset that quickly becomes a liability.",
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-3 bg-card rounded-xl p-4 border border-border">
                <span className="font-display font-semibold text-sm text-accent shrink-0">{item.label}:</span>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-card rounded-xl p-5 border border-border mt-2">
            <p className="font-display font-semibold text-sm text-foreground mb-2">Key Takeaway</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A good redesign isn't about making something look better —
              it's about solving the right problem in a way that can be sustained.
              Understanding the business context, working within real constraints, and designing for the people
              who will maintain the product long after the project ends: that is what made
              this redesign truly succeed.
            </p>
          </div>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectWebsiteDeaBakery;
