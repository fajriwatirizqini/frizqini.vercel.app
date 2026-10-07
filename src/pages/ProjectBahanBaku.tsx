import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import bahanBakuKatalog from "@/assets/[A] Bahan Baku.png";
import resepAdonan from "@/assets/[A] Aturan Konversi.png";
import itemMasukAdmin from "@/assets/[A] Item Masuk.png";
import transferStok from "@/assets/[A] Transfer Stok.png";
import itemKeluarLeader from "@/assets/[L] Item Keluar - Closed Table.png";
import preAdjustmentLeader from "@/assets/[L] Pre-Adjustment - V2.png";

// ─── Inline UX Artifact Components ──────────────────────────────────────────

const CaseVolumeChart = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
    <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">
      Operational Case Log — June 2026 (21 cases, real field data)
    </p>
    <div className="space-y-2">
      {[
        { label: "Stock corrections", value: 6, pct: 29, flagged: true },
        { label: "Points / member corrections", value: 4, pct: 19, flagged: false },
        { label: "Ledger corrections", value: 3, pct: 14, flagged: false },
        { label: "Receivables / ledger corrections", value: 2, pct: 10, flagged: false },
        { label: "Access / printer / settings", value: 2, pct: 10, flagged: false },
        { label: "Item conversion", value: 1, pct: 5, flagged: true },
        { label: "OVE vs policy", value: 1, pct: 5, flagged: false },
        { label: "New item input", value: 1, pct: 5, flagged: false },
        { label: "Voucher addition", value: 1, pct: 5, flagged: false },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3">
          <div className="w-40 shrink-0 text-xs text-muted-foreground">{row.label}</div>
          <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full ${row.flagged ? "bg-accent" : "bg-muted-foreground/30"}`}
              style={{ width: `${(row.value / 6) * 100}%` }}
            />
          </div>
          <div className="w-16 shrink-0 text-xs font-display font-semibold text-foreground text-right">
            {row.value} ({row.pct}%)
          </div>
        </div>
      ))}
    </div>
    <div className="flex items-center gap-2 pt-2 border-t border-border">
      <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
      <p className="text-xs text-muted-foreground">
        Raw-material/stock-related cases (highlighted) — <span className="text-accent font-medium">7 of 21 (33%)</span> of the total monthly case load, the gap this module aims to close.
      </p>
    </div>
  </div>
);

const SpecIterationTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="bg-secondary px-4 py-2.5">
      <span className="font-display font-semibold text-foreground text-xs tracking-widest uppercase">
        Spec Review History — 3 full overhauls before implementation
      </span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Version", "Date", "What changed", "Why"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            {
              v: "v1.0",
              date: "May 21",
              change: "Initial draft — 9 standalone tables, dual-unit model per material",
              why: "Baseline proposal",
            },
            {
              v: "v2.0",
              date: "May 22",
              change: "Full refactor — builds on top of the existing production infrastructure instead of a custom ledger",
              why: "Avoids duplicating an audit trail that already works in production",
            },
            {
              v: "v3.0",
              date: "May 29",
              change: "Per-material unit system replaces explicit conversion rules",
              why: "The explicit \"conversion\" step felt like an extra admin chore that is unnatural for outlets",
            },
          ].map((row) => (
            <tr key={row.v} className="hover:bg-card/60 transition-colors">
              <td className="px-4 py-3 font-display font-semibold text-accent whitespace-nowrap">{row.v}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{row.date}</td>
              <td className="px-4 py-3 text-foreground">{row.change}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const UnitModelExample = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-4">
    <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">
      Per-material unit model — example: Wheat Flour
    </p>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {["Unit", "Ratio to base unit", "Is base?", "Default?"].map((h) => (
              <th key={h} className="py-2 pr-4 font-display font-semibold text-xs text-foreground whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { unit: "Gram", ratio: "1", base: "Yes", def: "" },
            { unit: "Kg", ratio: "1,000", base: "", def: "Yes" },
            { unit: "Sack (Karung)", ratio: "25,000", base: "", def: "" },
          ].map((row) => (
            <tr key={row.unit}>
              <td className="py-2 pr-4 font-display font-medium text-foreground whitespace-nowrap">{row.unit}</td>
              <td className="py-2 pr-4 text-muted-foreground font-mono">{row.ratio}</td>
              <td className="py-2 pr-4 text-accent">{row.base}</td>
              <td className="py-2 pr-4 text-accent">{row.def}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3">
      <p className="text-sm text-muted-foreground">
        Outlet input: <span className="font-mono text-foreground">"2 Sacks"</span> → automatically stored as{" "}
        <span className="font-mono text-accent">50,000 Gram</span>. Outlets never touch a conversion screen —
        they simply pick the unit they physically hold.
      </p>
    </div>
  </div>
);

const DesignSolutionCards = () => (
  <div className="space-y-5">
    {[
      {
        area: "Unit Management with Live Ratio Preview",
        challenge: "Conversion formula errors (for example, a miscalculated ratio) already showed up in the June case log — a single typo in a ratio can silently corrupt every transaction built on top of it.",
        decision: "A two-panel screen: the list of materials on the left, the selected material's unit table on the right. When adding a new unit, the system shows a live preview — \"1 Sack = 50,000 Gram\" — before saving.",
        rationale: "Catching a ratio error at the point of input is clearly far cheaper than catching it after stock has moved through dozens of transactions.",
      },
      {
        area: "Negative-Stock Guardrails at Critical Points",
        challenge: "The v2.0 design allowed negative stock in every flow, which meant the system could record something physically impossible.",
        decision: "v3.0 blocks the save action at the two points where stock physically cannot go negative — Outgoing Items and Production. If a deduction would push any material below zero, the confirm button is locked and the offending row is highlighted along with the deficit details.",
        rationale: "A guardrail placed before a transaction is saved prevents bad data; a warning after the fact merely documents it.",
      },
      {
        area: "Multi-Recipe Production with a Combined Confirmation Panel",
        challenge: "Outlets run several recipes per shift. Running them one by one means no visibility into whether ingredient stock is enough for the full day's production plan.",
        decision: "Outlets can queue several recipes at once. The system consolidates all ingredient deductions across recipes into a single preview table — identical ingredients are summed automatically — with the \"SISA STOK\" (remaining stock) column shown in green (safe) or yellow (running low) before confirmation.",
        rationale: "This answers the most common question outlets ask at the start of a shift: \"do we have enough ingredients for today?\" — right on one screen, rather than implied across several separate screens.",
      },
      {
        area: "Transaction Correction — A Formal, Auditable Correction Path",
        challenge: "This is the direct answer to the core problem: there was no correction mechanism, so a wrong stock entry stayed wrong forever.",
        decision: "The outlet — the party who actually knows the correct value — reports what was recorded and what it should have been. The admin then acts as gatekeeper: Approve (reverse + apply the correction), Delete/Void (reverse only), or Reject (no change). Every decision leaves a traceable log.",
        rationale: "This replaces the recurring pattern in the case log of \"fixed manually, then left alone\" with a formal path that has an owner and an audit trail.",
      },
    ].map((item, i) => (
      <div key={item.area} className="rounded-xl border border-border overflow-hidden">
        <div className="bg-secondary px-5 py-3 flex items-center gap-3">
          <span className="text-xs font-display font-semibold text-accent tracking-widest uppercase">
            Design Decision {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-display font-bold text-foreground">{item.area}</span>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Challenge</p>
            <p className="text-sm text-secondary-foreground">{item.challenge}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Decision</p>
            <p className="text-sm text-secondary-foreground">{item.decision}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Design Rationale</p>
            <p className="text-sm text-secondary-foreground">{item.rationale}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const ValidationTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Finding", "Problem", "Action"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            {
              finding: "Dual-SKU model (v1.0/v2.0)",
              issue: "Creates duplicate items for every material used in multiple units; outlets must explicitly \"convert\" before recording usage",
              action: "Replaced by a per-item unit system (v3.0) — one code, many units, automatic conversion",
            },
            {
              finding: "The explicit conversion step felt like an extra admin chore",
              issue: "Outlets had to understand \"opening a sack\" as a transaction separate from \"using the material\" — two steps for a single intent",
              action: "Conversion screen removed entirely; every transaction screen now accepts input directly in any defined unit",
            },
          ].map((row) => (
            <tr key={row.finding} className="hover:bg-card/60 transition-colors align-top">
              <td className="px-4 py-3 font-display font-medium text-foreground max-w-[180px]">{row.finding}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.issue}</td>
              <td className="px-4 py-3 text-accent">{row.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ScreensTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Screen", "For", "UI Pattern", "Status"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { screen: "Unit Management (\"Manajemen Satuan\")", who: "Admin", pattern: "Dual panel + live ratio preview (\"1 Sack = 50,000 Gram\")", done: true },
            { screen: "Incoming Items (\"Item Masuk\")", who: "Outlet", pattern: "Multi-row batch form, unit chips per material", done: true },
            { screen: "Outgoing Items (\"Item Keluar\")", who: "Outlet", pattern: "Batch form + negative-stock guardrail, problem rows highlighted in red", done: true },
            { screen: "Stock Transfer (\"Transfer Stok\")", who: "All Role", pattern: "Material shipments between outlets, same status flow as Incoming Items (\"Diproses\" / \"Perbaikan\" / \"Disetujui\" — Processing / Correction / Approved)", done: true },
            { screen: "Pre-Adjustment", who: "Leader", pattern: "Approval queue for stock adjustments — Leader reviews and approves before the correction is applied", done: true },
            { screen: "Recipe Management (\"Manajemen Resep\")", who: "Admin", pattern: "List of dough recipes with \"Sekali Pembuatan\" (per production run) as the output descriptor (\"1 Batch\", \"1 Loyang\" (1 baking tray), \"1 Kg\")", done: true },
            { screen: "Production (\"Produksi\")", who: "Outlet", pattern: "Multi-recipe queue + combined confirmation panel, color-coded remaining stock", done: false },
          ].map((row) => (
            <tr key={row.screen} className="hover:bg-card/60 transition-colors">
              <td className="px-4 py-3 font-display font-medium text-foreground whitespace-nowrap">{row.screen}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{row.who}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.pattern}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                {row.done ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Done
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
                    In Progress
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const BahanBakuScreensGallery = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      { src: bahanBakuKatalog, label: "Raw Materials Catalog (\"Bahan Baku\") — Admin", desc: "Master data for the factory's raw materials: item code, unit, price per unit, current stock, active/inactive status. The second tab on this page holds Unit Management." },
      { src: itemMasukAdmin, label: "Incoming Items (\"Item Masuk\") — Factory Admin Review", desc: "The hub for receiving & evaluating Incoming Items submissions from outlet Leaders, with statuses \"Diproses\" / \"Perbaikan\" / \"Disetujui\" / \"Ditolak\" (Processing / Correction / Approved / Rejected)." },
      { src: itemKeluarLeader, label: "Outgoing Items (\"Item Keluar\") — Daily History (Leader)", desc: "Leaders record & review the daily outgoing-items history per transaction, including who recorded it and the total materials." },
      { src: transferStok, label: "Stock Transfer (\"Transfer Stok\") — Shipments Between Outlets", desc: "Shipments of raw materials from one outlet to another, using the same status flow as Incoming Items." },
      { src: preAdjustmentLeader, label: "Pre-Adjustment — Recording Stock Discrepancies (Leader)", desc: "Leaders record the discrepancy between physical stock and the system record per material — the main stock is not changed until an Admin approves." },
      { src: resepAdonan, label: "Recipe Management (\"Manajemen Resep\") — Material Conversion (Admin)", desc: "List of dough recipes with a dough code and \"Sekali Pembuatan\" (per production run) as the output descriptor (\"1 Batch\", \"1 Loyang\" (1 baking tray), \"1 Kg\")." },
    ].map((screen) => (
      <figure key={screen.label} className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-border bg-card">
          <img src={screen.src} alt={`${screen.label} — Chocoa POS Raw Materials Module`} className="w-full h-auto block" loading="lazy" />
        </div>
        <figcaption>
          <p className="font-display font-semibold text-xs text-foreground">{screen.label}</p>
          <p className="text-xs text-muted-foreground">{screen.desc}</p>
        </figcaption>
      </figure>
    ))}
  </div>
);

const ImpactGrid = () => (
  <div className="space-y-6">
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">Design Progress (as of September 2026)</p>
      <div className="bg-card rounded-xl p-4 border border-border flex items-center gap-4">
        <p className="text-xl font-display font-bold text-accent whitespace-nowrap">Milestone 1: 5/5</p>
        <div className="w-px self-stretch bg-border shrink-0" />
        <p className="text-xs text-muted-foreground">
          Milestone 1 design stories complete — Unit Management, Incoming Items, Outgoing Items, Stock Transfer, Pre-Adjustment
        </p>
      </div>
    </div>
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">Target Operational Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "~33%", label: "Of the monthly operational case load (7 of 21) targeted by this module" },
          { metric: "13 phases", label: "Full rollout plan — 57 tasks, 8–12 weeks post-foundation" },
          { metric: "1 gate", label: "Mandatory end-to-end smoke test + a two-line patch to the view before go-live" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-foreground mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Page Component ──────────────────────────────────────────────────────────

const ProjectBahanBaku = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 04"
          title="Fixing the Raw Materials Recording System to Eliminate Stock Errors That Stay Wrong Forever"
          subtitle="Designing the Raw Materials (Ingredient Management) module for Chocoa POS — Dea Bakery's back-office system — turning an empty placeholder page into a fully audited factory-to-outlet stock recording system. The design was overhauled twice in under two weeks before a single line of code was written."
          tags={["Product Design", "Asst. Project Manager", "Data Model UX", "Internal Tool", "Ongoing Project"]}
        />

        <MetaRow
          items={[
            { label: "Duration", value: "May 2026 — ongoing (target Sep 2026)" },
            { label: "Team", value: "PM/FE, Backend, Integration, Mobile, Ops Reviewer" },
            { label: "Role", value: "Product Designer & Asst. PM" },
            { label: "Product", value: "Chocoa POS — Raw Materials Module" },
          ]}
        />

        <SectionBlock label="01 — Business Context" index={0}>
          <p>
            Chocoa operates a central factory and a network of outlets that consume dozens of raw materials —
            flour, sugar, cocoa powder, and more — every day. Chocoa POS is already mature on the sales side:
            product stock cards, the general ledger, and reports all work well. But <strong>there is no equivalent
            module for raw materials</strong>. The navigation menu already exists — it just opens an empty
            placeholder page.
          </p>
          <p>
            I own this module end-to-end as a Product Designer and Assistant Project Manager: information
            architecture, data-model UX, transaction flows, screen specifications, and cross-team validation with
            both backend and frontend engineering.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <p>
            There is no raw materials recording system at all — stock levels are estimated manually, restocking is
            coordinated over WhatsApp, and usage-recording mistakes have no formal correction path. Real
            operational case data from June 2026 makes the cost of this gap concrete:
          </p>
          <CaseVolumeChart />
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5 mt-2">
            <p className="font-display font-semibold text-sm text-foreground mb-1">How Might We</p>
            <p className="text-sm text-muted-foreground italic">
              "How might we give outlets an official way to record, correct, and account for raw materials —
              without burdening them with extra work steps that feel unnatural to how they work day to day?"
            </p>
          </div>
        </SectionBlock>

        <SectionBlock label="03 — Discovery" index={2}>
          <p>
            This is internal tooling, not a consumer product, so discovery rested on three sources rather than
            formal user interviews: a technical review of the production schema, the operational case log above,
            and — because there was no interactive prototype to test with outlets before the build — three rounds
            of cross-functional spec review, each of which produced a completely overhauled spec.
          </p>
          <p>
            The schema review was the turning point. The first draft (v1.0) proposed nine standalone tables,
            including a custom <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">stock_ledger</code> custom.
            Reviewing the live production schema together with the PM/Frontend owner showed that Chocoa already had
            production-grade logging — <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">sy_logs</code>,{" "}
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">sy_logs_konversi</code>, and{" "}
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">pos_stok_outlet</code> — with reporting
            views already proven in production. Building a parallel ledger would duplicate infrastructure that
            already works well and leave every report that relies on those views blind to raw materials data.
          </p>
          <SpecIterationTable />
        </SectionBlock>

        <SectionBlock label="04 — Ideation & Unit Model" index={3}>
          <p>
            The biggest open question was not about the ledger — it was how outlets record materials that arrive in
            one unit (sacks) but are used in another (grams). Two approaches were explored:
          </p>
          <div className="space-y-3 mt-2">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-sm text-foreground mb-1">Explored — Dual-SKU Model (v1.0/v2.0, abandoned)</p>
              <p className="text-sm text-muted-foreground">
                Every unit variant of a material becomes a separate item — "Tea (Box)" and "Tea (Pouch)" as two
                different codes, linked through a conversion rule. Technically valid, but it duplicates items for
                every material used in more than one unit, and forces outlets through an explicit "conversion" step
                before they can record usage.
              </p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-sm text-foreground mb-1">Chosen — Per-item unit system with implicit ratios (v3.0)</p>
              <p className="text-sm text-muted-foreground">
                One material = one code. The material itself defines the list of units that apply to it, each with a
                ratio to its base unit. This removes one entire manual step from every flow — Incoming Items
                ("Item Masuk"), Outgoing Items ("Item Keluar"), and Production ("Produksi") follow the same
                pattern:{" "}
                <em>Select Material → Select Unit → Enter Quantity.</em>
              </p>
            </div>
          </div>
          <UnitModelExample />
        </SectionBlock>

        <SectionBlock label="05 — Key Design Solutions" index={4}>
          <p>
            The four most defining decisions — each traceable directly to a specific gap that surfaced during
            discovery, not generic best practice applied wholesale.
          </p>
          <DesignSolutionCards />
        </SectionBlock>

        <SectionBlock label="06 — Cross-Functional Validation" index={5}>
          <p>
            Without a prototype that could be tested with users, validation happened through spec review cycles
            with the PM/Frontend owner and the backend team.
          </p>
          <ValidationTable />
        </SectionBlock>

        <SectionBlock label="07 — Final UI & Design System" index={6}>
          <p>
            Five core screens share a single interaction pattern —{" "}
            <em>Select Material → Select Unit → Enter Quantity</em> — so staff only need to learn one pattern
            for all flows.
          </p>
          <ScreensTable />
          <BahanBakuScreensGallery />
          <p>
            Built on DaisyUI with a custom brand theme{" "}
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">dea</code> (26 color tokens mapped),
            Inter for UI text and JetBrains Mono for stock numbers and transaction codes so they are easy to scan.
            All copy is in Bahasa Indonesia with the date format{" "}
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">DD MMM YYYY</code>, and every low/negative
            stock warning always pairs an icon and text with color — never relying on color alone.
          </p>
        </SectionBlock>

        <SectionBlock label="08 — Impact & Design Progress" index={7}>
          <p>
            This module is <strong>not yet live in outlets</strong> — this section reports real progress in
            flight, not post-release results.
          </p>
          <ImpactGrid />
        </SectionBlock>

        <SectionBlock label="09 — Reflection" index={8}>
          <p>
            <strong>Don't build parallel infrastructure when what already exists can be reused.</strong> The first
            draft spent real effort designing nine custom tables before a single round of schema review revealed
            what the system already had — one review round saved major complexity and let this new module
            automatically inherit the audit trail and reporting the team already trusts.
          </p>
          <p>
            <strong>"Technically correct" doesn't mean "natural to use."</strong> The dual-SKU model with explicit
            conversion (v2.0) was valid as a data model, but it forced outlets through a step that doesn't reflect
            how they think about physical stock. Moving to a per-item unit system wasn't about adding a feature —
            it was about removing an entire step from their daily workflow.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectBahanBaku;
