import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable, Decision, Screen } from "@/components/CaseStudy";
import homeScreenshot from "@/assets/Home.png";
import aboutUsScreenshot from "@/assets/About Us.png";
import ourStoryScreenshot from "@/assets/Our Story.png";
import ourMenuScreenshot from "@/assets/Our Menu - Roti Manis.png";
import ourStoreScreenshot from "@/assets/Our Store.png";
import csrProgramScreenshot from "@/assets/CSR Program.png";

const ProjectWebsiteDeaBakery = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 03"
          title="Rebuilding the Dea Bakery Website: Four Design Decisions and Their Proof"
          subtitle="A redesign of an inconsistent, hard-to-navigate site. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven."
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

        <SectionBlock label="01 — Context" index={0}>
          <p>
            The website grew over several years without design oversight. Every update added sections, menus, and
            pages with no cohesive structure.
          </p>
          <p>
            <strong>The brief:</strong> reflect the brand professionally, make information findable within 2
            clicks, and let the Marketing team manage content without depending on developers.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <p>The design audit found four structural problems:</p>
          <SimpleTable
            headers={["Problem", "What it caused"]}
            rows={[
              ["Inconsistent brand", "Pages did not look like one company."],
              ["Hard to find information", "Key information took 3+ clicks."],
              ["Scattered content", "No hierarchy."],
              ["Developer dependency", "Even small updates needed a developer."],
            ]}
          />
          <p>
            <strong className="text-foreground">How might we</strong> keep the brand consistent, keep information
            within 2 clicks, and let a non-technical team manage it, inside Elementor&apos;s limits?
          </p>
        </SectionBlock>

        <SectionBlock label="03 — How Decisions Were Made" index={2}>
          <p>
            I was the only designer, working as UI/UX designer, information architect, and UX writer. Each call
            was checked against the brief and against what Elementor could build.
          </p>
          <SimpleTable
            headers={["Step", "Output used by the next step"]}
            rows={[
              ["Research and audit", "Audit report and pain point list"],
              ["Information architecture", "New sitemap and navigation"],
              ["Wireframing", "Low-fidelity wireframes"],
              ["UI design", "High-fidelity UI and style guide"],
              ["Prototype and handoff", "Clickable Figma prototype and notes"],
              ["Implementation support", "Live website"],
            ]}
          />
          <p>
            Time was tight, so work was ordered by impact: navigation and homepage first, inner pages later. The
            prototype simulated the main flows before handoff. No user test results are recorded.
          </p>
        </SectionBlock>

        <SectionBlock label="04 — Decision 1" title="Fix the structure before the visuals" index={3}>
          <Decision
            question="How can visitors reach what they need within 2 clicks?"
            options={[
              { name: "Restyle the old navigation", why: "Keeps many items with no hierarchy, and the duplicate pages." },
              { name: "New navigation", why: "Six core items with light dropdowns, duplicate pages merged, sticky navbar.", chosen: true },
            ]}
            proof={{
              type: "Design audit",
              text: "The audit found key information took 3+ clicks. The new structure follows three principles: clarity, findability, scalability.",
            }}
            call="About, Our Menu, Our Service, Our Store, Career, Blog."
            owner="Me, as the only designer."
            status="Released. Key information is within 2 clicks."
          />
          <Screen src={homeScreenshot} label="Homepage" desc="Design screen. Six-item navbar, hero, story, blogs, promos, ordering links, and social media." alt="Homepage — Dea Bakery website" />
        </SectionBlock>

        <SectionBlock label="05 — Decision 2" title="Design what Elementor can build" index={4}>
          <Decision
            question="Should the design follow Figma's freedom or the build tool's limits?"
            options={[
              { name: "Complex custom layouts", why: "Cannot be built natively, and are harder to keep stable on mobile." },
              { name: "Simple columns, light custom CSS", why: "Buildable on schedule, with custom code only for spacing and alignment.", chosen: true },
            ]}
            proof={{
              type: "Build constraint",
              text: "Elementor does not support precise CSS grid, and elements shifted unpredictably in its mobile view.",
            }}
            call="Design mobile-first and review every section at three breakpoints."
            tradeoff="Some layout ideas were simplified."
            owner="Me, with developer support in implementation."
            status="Released on deadline."
          />
        </SectionBlock>

        <SectionBlock label="06 — Decision 3" title="Every section is a block Marketing can copy" index={5}>
          <Decision
            question="Who maintains the site after launch?"
            options={[
              { name: "One-off custom components", why: "Looks tailored, but Marketing cannot duplicate them without a developer." },
              { name: "Reusable blocks and a guide", why: "Duplicate a section, swap the content. Large photo cards for products.", chosen: true },
            ]}
            proof={{
              type: "Brief requirement",
              text: "Marketing independence was part of the brief. A short internal guide covers promos, products, and blogs without code.",
            }}
            call="Build a style guide first, then reusable sections and one product card."
            owner="Me, as the only designer."
            status="Released. Marketing updates promos and content without a developer."
          />
          <Screen src={ourMenuScreenshot} label="Our Menu" desc="Design screen. Category filters above a four-column product card grid." alt="Our Menu page — Dea Bakery website" />
        </SectionBlock>

        <SectionBlock label="07 — Decision 4" title="Keep the brand's own color" index={6}>
          <Decision
            question="Which color says artisanal, warm, and trustworthy?"
            options={[
              { name: "A new color direction", why: "Detached from the identity customers already know." },
              { name: "Maroon red and warm cream", why: "Matches the existing Dea Bakery brand mark.", chosen: true },
            ]}
            proof={{
              type: "Color exploration",
              text: "Several primary directions were compared, then checked for consistency with the brand mark.",
            }}
            call="Maroon for navbar, buttons, and discount badges, on a warm cream background."
            owner="Me, as the only designer."
            status="Released."
          />
        </SectionBlock>

        <SectionBlock label="08 — Other Pages" index={7}>
          <div className="grid grid-cols-2 gap-4">
            <Screen src={aboutUsScreenshot} label="About Us" desc="Who we are, certifications, commitment." alt="About Us page — Dea Bakery website" />
            <Screen src={ourStoryScreenshot} label="Our Story" desc="Company timeline, 2001 to 2025." alt="Our Story page — Dea Bakery website" />
            <Screen src={ourStoreScreenshot} label="Our Store" desc="Location search with address and opening hours." alt="Our Store page — Dea Bakery website" />
            <Screen src={csrProgramScreenshot} label="CSR Program" desc="Three pillars and the MURI record." alt="CSR Program page — Dea Bakery website" />
          </div>
        </SectionBlock>

        <SectionBlock label="09 — Proven and Not Yet Proven" index={8}>
          <SimpleTable
            headers={["Decision", "Support so far", "Still to measure"]}
            rows={[
              ["New navigation", "3+ clicks before, within 2 after", "Task success with real visitors"],
              ["Buildable design", "Released on deadline", "Load time before and after"],
              ["Reusable blocks", "Marketing updates without a developer", "Developer requests per month"],
              ["Brand color", "Matches the brand mark", "Visitor perception of the brand"],
            ]}
          />
        </SectionBlock>

        <SectionBlock label="10 — Reflection" index={9}>
          <p>
            <strong>Structure before visuals.</strong> Tidying navigation and merging duplicate pages mattered more
            than color or type.
          </p>
          <p>
            <strong>Constraints sharpen thinking.</strong> A buildable design is as important as a beautiful one.
          </p>
          <p>
            <strong>Design for the maintainer.</strong> A site that cannot be updated soon becomes a liability.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectWebsiteDeaBakery;
