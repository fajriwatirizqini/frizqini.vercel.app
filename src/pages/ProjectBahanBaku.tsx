import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable, Decision, Screen } from "@/components/CaseStudy";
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

// ─── Page Component ──────────────────────────────────────────────────────────

const ProjectBahanBaku = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 04"
          title="Raw Materials Recording for Chocoa POS: Four Design Decisions and Their Proof"
          subtitle="Turning an empty placeholder page into an audited factory-to-outlet stock record. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven."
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

        <SectionBlock label="01 — Context" index={0}>
          <p>
            Chocoa runs a central factory and a network of outlets that use dozens of raw materials every day.
            Chocoa POS is mature on the sales side, but the raw materials menu opened an empty page.
          </p>
          <p>
            I own this module as Product Designer and Assistant Project Manager: information architecture,
            data-model UX, transaction flows, screen specifications, and cross-team validation.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <p>
            Stock is estimated by hand, restocking is coordinated over WhatsApp, and a wrong entry has no formal
            correction path. Case data from June 2026 shows the size of the gap:
          </p>
          <CaseVolumeChart />
          <p>
            <strong className="text-foreground">How might we</strong> give outlets an official way to record,
            correct, and account for raw materials, without adding steps that feel unnatural?
          </p>
        </SectionBlock>

        <SectionBlock label="03 — How Decisions Were Made" index={2}>
          <p>
            There was no prototype to test with outlets before the build. Decisions went through spec reviews with
            the PM/Frontend owner and backend, and the spec was overhauled twice before any code.
          </p>
          <SimpleTable
            headers={["Version", "Date", "What changed"]}
            rows={[
              ["v1.0", "May 21", "First draft: nine standalone tables, dual-unit model"],
              ["v2.0", "May 22", "Rebuilt on existing production infrastructure"],
              ["v3.0", "May 29", "Per-material units replace explicit conversion"],
            ]}
          />
          <p>The proof is schema review, spec review, and case data. It is not user testing.</p>
        </SectionBlock>

        <SectionBlock label="04 — Decision 1" title="Reuse what already works in production" index={3}>
          <Decision
            question="Does raw materials need its own stock ledger?"
            options={[
              { name: "Nine new tables and a custom ledger", why: "Duplicates working infrastructure, and existing reports would not see raw materials." },
              { name: "Build on existing logs and stock tables", why: "sy_logs, sy_logs_konversi, and pos_stok_outlet already have proven reporting views.", chosen: true },
            ]}
            proof={{
              type: "Schema review",
              text: "Reviewing the live schema showed that production-grade logging already existed. This changed the draft from v1.0 to v2.0 in one day.",
            }}
            call="Drop the parallel ledger and inherit the existing audit trail and reports."
            owner="Me, after reviewing the schema with the PM/Frontend owner."
            status="In the current spec."
          />
        </SectionBlock>

        <SectionBlock label="05 — Decision 2" title="One material, one code, many units" index={4}>
          <Decision
            question="How do outlets record a material that arrives in sacks but is used in grams?"
            options={[
              { name: "One item per unit, plus conversion", why: "Duplicates items, and outlets must convert before recording usage." },
              { name: "Units defined on the material", why: "Outlets pick the unit they hold. Ratios convert in the background.", chosen: true },
            ]}
            proof={{
              type: "Spec review",
              text: "Review of v2.0 found that explicit conversion was an extra admin chore: two steps for one intent. It was valid as a data model, but unnatural to use.",
            }}
            call="Every flow is Select Material, Select Unit, Enter Quantity. A live preview shows the ratio before a unit is saved."
            tradeoff="A wrong ratio affects every transaction that uses it, so the preview has to catch it."
            owner="Me, after spec review with PM/Frontend and backend."
            status="In v3.0. Screens not tested with outlets."
          />
          <UnitModelExample />
        </SectionBlock>

        <SectionBlock label="06 — Decision 3" title="Block stock that cannot physically happen" index={5}>
          <Decision
            question="Should the system let stock go below zero?"
            options={[
              { name: "Allow it in every flow", why: "The v2.0 behavior. It records something physically impossible." },
              { name: "Warn after saving", why: "Documents bad data instead of preventing it." },
              { name: "Block before saving", why: "Lock the button, highlight the row, show the deficit.", chosen: true },
            ]}
            proof={{
              type: "Spec review",
              text: "The gap was found in the v2.0 design, before it reached code.",
            }}
            call="Block at the two points where stock cannot go negative: Outgoing Items and Production."
            tradeoff="An outlet with a wrong stock figure cannot record usage until the figure is corrected."
            owner="Me, after spec review with PM/Frontend and backend."
            status="Outgoing Items designed. Production in progress."
          />
        </SectionBlock>

        <SectionBlock label="07 — Decision 4" title="A correction path with an owner" index={6}>
          <Decision
            question="Who fixes a wrong stock entry, and how is it traced?"
            options={[
              { name: "Fix by hand and leave it", why: "No owner and no trail. A wrong entry can stay wrong forever." },
              { name: "Outlet reports, admin decides", why: "The outlet knows the right value, and the admin is the gatekeeper.", chosen: true },
            ]}
            proof={{
              type: "Case data",
              text: "Stock corrections were the largest category in June 2026: 6 of 21 cases. This confirms the need.",
            }}
            call="Approve (reverse and apply), Void (reverse only), or Reject (no change). Every decision is logged."
            owner="Me, as module owner."
            status="Specified. The module is not live yet."
          />
          <p>
            This pattern was later reused for attendance corrections in Chocoa Online Attendance (Project 05).
          </p>
        </SectionBlock>

        <SectionBlock label="08 — Milestone 1 Screens" index={7}>
          <p>
            Milestone 1 design is complete: 5 of 5 stories. Recipe Management is also designed, and Production is
            in progress. Outlets see low and negative stock as icon and text, not color alone.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Screen src={bahanBakuKatalog} label="Raw Materials Catalog" desc="Admin. Item code, unit, price, stock, status." />
            <Screen src={itemMasukAdmin} label="Incoming Items" desc="Factory admin reviews submissions by status." />
            <Screen src={itemKeluarLeader} label="Outgoing Items" desc="Leader. Daily history and who recorded it." />
            <Screen src={transferStok} label="Stock Transfer" desc="Shipments between outlets." />
            <Screen src={preAdjustmentLeader} label="Pre-Adjustment" desc="Leader records a stock difference. Main stock does not change until approval." />
            <Screen src={resepAdonan} label="Recipe Management" desc="Admin. Dough recipes and output per run." />
          </div>
        </SectionBlock>

        <SectionBlock label="09 — Proven and Not Yet Proven" index={8}>
          <p>The module is not live in outlets, so no decision has been proven in use.</p>
          <SimpleTable
            headers={["Decision", "Support so far", "Still to measure"]}
            rows={[
              ["Reuse infrastructure", "Schema review", "Existing reports show raw materials correctly"],
              ["Per-material units", "Spec review", "Unit entry errors by outlets"],
              ["Block negative stock", "Spec review", "Blocked saves caused by wrong stock figures"],
              ["Correction path", "Case data", "Share of stock corrections handled in the system"],
            ]}
          />
          <p>
            <strong className="text-foreground">Target:</strong> raw materials and stock cases were 7 of 21 (33%)
            in June 2026. Go-live needs an end-to-end smoke test and a small patch to one reporting view.
          </p>
        </SectionBlock>

        <SectionBlock label="10 — Reflection" index={9}>
          <p>
            <strong>Do not build parallel infrastructure.</strong> One schema review removed major complexity.
          </p>
          <p>
            <strong>Technically correct is not the same as natural to use.</strong> The better model removed a
            step from the daily workflow.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectBahanBaku;
