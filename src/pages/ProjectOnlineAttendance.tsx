import { Link } from "react-router-dom";
import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable, Decision, Screen } from "@/components/CaseStudy";
import checkoutScreen from "@/assets/Dashboard Absen - Checkout.png";
import daftarPresensiPerluDiperiksa from "@/assets/Daftar Presensi-1.png";
import detailPresensi from "@/assets/Detail Presensi.png";
import tinjauPerbaikan from "@/assets/Antrean Perbaikan - Tinjau Perbaikan.png";
import pengaturanOutlet from "@/assets/Pengaturan Outlet.png";

// ─── Inline UX Artifact Components ──────────────────────────────────────────

const PersonaGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {[
      { who: "Team Flying", body: "Rotates between outlets every week — not permanently registered on any machine." },
      { who: "Area Manager", body: "Visits multiple outlets in a single day; single-machine attendance makes no sense." },
      { who: "Auditor", body: "Surprise visits to any outlet — the schedule can't be predicted by a machine." },
      { who: "IT/GS Field Team", body: "Works at locations that aren't even outlets (warehouses, backup offices)." },
    ].map((p) => (
      <div key={p.who} className="bg-card rounded-xl p-4 border border-border">
        <p className="font-display font-semibold text-xs tracking-widest uppercase text-accent mb-1.5">{p.who}</p>
        <p className="text-sm text-muted-foreground">{p.body}</p>
      </div>
    ))}
  </div>
);

const DataFlowDiagram = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-4">
    <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">
      Data flow: PA Mobile → shared database → HRIS
    </p>
    <div className="flex flex-col gap-2">
      {[
        { label: "PA Mobile", note: "Employee GPS check-in/out" },
        { label: "POST /api/v2/presensi/confirm", note: "Attendance confirmation endpoint" },
        { label: "hrd_presensi_online", note: "Shared table — the heart of the PA ↔ HRIS integration" },
        { label: "GET /api/v3/presensi", note: "HRIS reads the same rows" },
        { label: "HRIS", note: "HR reviews, corrects, approves leave" },
      ].map((item, i, arr) => (
        <div key={item.label} className="flex items-start gap-3">
          <div className="flex flex-col items-center shrink-0">
            <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
              <span className="text-accent font-display font-bold text-xs">{i + 1}</span>
            </div>
            {i < arr.length - 1 && <div className="w-px h-5 bg-border mt-1" />}
          </div>
          <div className="pt-1">
            <p className="font-display font-semibold text-sm text-foreground font-mono">{item.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{item.note}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TableOwnershipTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="bg-secondary px-4 py-2.5">
      <span className="font-display font-semibold text-foreground text-xs tracking-widest uppercase">
        Table map & cross-system ownership
      </span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Table", "Written by", "Read by", "Purpose"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { t: "hrd_presensi_online", w: "PA (insert)", r: "PA, HRIS (correction/void)", p: "Final attendance record" },
            { t: "hrd_presensi_perbaikan", w: "PA (submit)", r: "HRIS (decide)", p: "Employee correction request → HR decision" },
            { t: "hrd_cuti", w: "HRIS (approve)", r: "Outlet System (overlay)", p: "Approved leave automatically locks schedule cells" },
            { t: "hrd_jadwal_shift", w: "Outlet System", r: "HRIS, PA (upcoming)", p: "Monthly shift plan per staff member" },
            { t: "sy_outlet", w: "HRIS (Outlet Settings)", r: "PA (GPS validation), all", p: "HR sets the geofence; PA uses it in real time" },
            { t: "hrd_presensi_auth", w: "PA (device TOFU) / HRIS", r: "PA, HRIS", p: "Device binding + field-staff status" },
          ].map((row) => (
            <tr key={row.t} className="hover:bg-card/60 transition-colors align-top">
              <td className="px-4 py-3 font-mono text-xs text-foreground whitespace-nowrap">{row.t}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{row.w}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{row.r}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.p}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const TrackProgress = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
    <div className="flex items-center justify-between">
      <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">Status per Track</p>
      <p className="text-xs font-mono text-muted-foreground">153 SP total</p>
    </div>
    <div className="space-y-2.5">
      {[
        { label: "Part A — PA (Project 02)", pct: 100, note: "77 SP · live" },
        { label: "Part B — HRIS", pct: 36, note: "50 SP · sprint 1/3" },
        { label: "Part C — Outlet", pct: 50, note: "26 SP · sprint 1/2" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3">
          <div className="w-32 shrink-0 text-xs font-mono text-muted-foreground">{row.label}</div>
          <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full ${row.pct === 100 ? "bg-emerald-500" : "bg-accent"}`}
              style={{ width: `${row.pct}%` }}
            />
          </div>
          <div className="w-28 shrink-0 text-xs font-mono text-foreground text-right">{row.note}</div>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
      <span className="text-muted-foreground">Target full completion</span>
      <span className="font-display font-semibold text-accent">22 Sep 2026 (Part B)</span>
    </div>
  </div>
);

// ─── Page Component ──────────────────────────────────────────────────────────

const ProjectOnlineAttendance = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 05"
          title="GPS Attendance That Payroll Can Trust: Four Design Decisions and Their Proof"
          subtitle="Attendance for 1,000+ employees across 56+ outlets, on three connected systems. This case study shows what I chose, what I rejected, who made the call, what supports it, and what is still unproven."
          tags={["Product Design", "System Design", "Mobile App", "HR Tech", "Ongoing Project"]}
        />

        <MetaRow
          items={[
            { label: "Duration", value: "Jul 2026 — ongoing (Part A live Aug 4)" },
            { label: "Team", value: "PM, Mobile/Flutter, Backend, Integration" },
            { label: "Role", value: "Product Designer — 3 systems" },
            { label: "Product", value: "Chocoa Online Attendance" },
          ]}
        />

        <SectionBlock label="01 — Context" index={0}>
          <p>
            Dea Bakery operates Chocoa across 56+ outlets. Attendance depended on fingerprint machines installed
            at outlets, which fails the people who move around the most:
          </p>
          <PersonaGrid />
          <p>
            Phone check-in/check-out shipped as part of{" "}
            <Link to="/project/staff-app-dea-bakery" className="text-accent underline underline-offset-2 hover:text-accent/80">
              Personal App Staff (Project 02)
            </Link>
            . The missing part was what happens after capture: review, correction, and shift planning.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
            <p className="font-display font-semibold text-sm text-foreground mb-1">The problem the team wrote down before design began</p>
            <p className="text-sm text-muted-foreground italic">
              "PA v1 captures attendance, but nobody can act on it. Flagged records (fake GPS, check-out outside
              the location) pile up with no reviewer, and wrong check-in times can only be fixed through direct
              database edits — untracked, irreversible, and risky for payroll data."
            </p>
          </div>
          <p>
            Scale: ≈ 4,000 check-in/out events per day, ≈ 1.5 million attendance rows per year, ≈ 85 GB of selfies
            per year.
          </p>
          <p>
            <strong className="text-foreground">How might we</strong> design attendance that payroll can trust:
            accurate in location, fair to field staff, and never fixed directly in the database?
          </p>
        </SectionBlock>

        <SectionBlock label="03 — How Decisions Were Made" index={2}>
          <p>
            Before design started, the PM wrote the Problem, Why Now, Who's Affected, Hard Constraints, and Out of
            Scope, with one rule: "§0 is the fence; I design freely inside it without needing to ask."
          </p>
          <SimpleTable
            headers={["Decision area", "Who decides"]}
            rows={[
              ["Problem, hard constraints, out of scope", "PM, written down before design"],
              ["Screens, flows, and states inside those limits", "Me, as Product Designer"],
              ["Each attendance correction, in the live process", "HR: approve, or reject with a reason"],
              ["How cost savings are reported", "Agreed by the team: \"potential\", not \"projection\""],
            ]}
          />
          <p>Four kinds of proof appear below. They are not equally strong, so each decision names its own:</p>
          <SimpleTable
            headers={["Proof type", "What it can show"]}
            rows={[
              ["Persona walkthrough", "Where three types of real users struggle with the flow. It is not usage data."],
              ["Schema check", "The design only relies on data that exists in production."],
              ["Review finding", "A flaw caught before it did damage."],
              ["Existing pattern", "The mental model already works in another Chocoa flow."],
            ]}
          />
          <p>
            There was no funnel analytics for a feature that did not exist yet, so the early proof is qualitative.
          </p>
        </SectionBlock>

        <SectionBlock label="04 — Decision 1" title="One action per screen" index={3}>
          <Decision
            question="How does an employee know which button applies right now?"
            options={[
              { name: "One full-screen form", why: "Outlet, GPS status, Check In and Check Out together. Users must re-read the whole screen each time." },
              { name: "Segment-aware screen", why: "The app reads today's status first, then offers only the next action.", chosen: true },
            ]}
            proof={{
              type: "Persona walkthrough",
              text: "Flow speed and tap count with tech-savvy staff pointed to one button, not a menu. The re-reading cost weighs most on the driver aged 50+.",
            }}
            call={"Show exactly one action: Check In, Check Out, or \"Done for today\" with no button (maximum 2 sessions per day for split shifts)."}
            owner="Me, inside the PM's §0 limits."
            status="Live in Part A."
          />
          <Screen narrow src={checkoutScreen} label="Active session" desc={"One primary action: \"Presensi Pulang\" (Check Out)."} />
        </SectionBlock>

        <SectionBlock label="05 — Decision 2" title="A status that always explains" index={4}>
          <Decision
            question="What does the employee see when GPS or PIN validation fails?"
            options={[
              { name: "Disabled button only", why: "No reason given. The employee hits a dead end." },
              { name: "Disabled button plus live reason", why: "\"~14 m to go — the button turns on automatically\", steps to Settings, or a real contact name.", chosen: true },
            ]}
            proof={{
              type: "Persona walkthrough",
              text: "The driver aged 50+ raised touch target size, contrast, and panic when errors occur. The new employee raised onboarding and terminology.",
            }}
            call={"Every disabled button states why. Targets are ≥48dp, contrast meets WCAG AA, and a skippable walkthrough plus a permanent \"?\" button cover first use."}
            owner="Me, inside the PM's §0 limits."
            status="Live in Part A."
          />
          <p>
            The same rule shaped the order of the flow. GPS, PIN, and shift are validated first (&lt;400ms). The
            camera opens only after they pass, so nobody takes a selfie that will be thrown away.
          </p>
        </SectionBlock>

        <SectionBlock label="06 — Decision 3" title="Flag it, don't hide it, and be fair by role" index={5}>
          <Decision
            question="What should happen with fake GPS, or a check-out outside the outlet?"
            options={[
              { name: "Block fake GPS on the phone", why: "Looks secure, but HR never learns who tried." },
              { name: "Flag every outside check-out equally", why: "Punishes field staff for doing their jobs." },
              { name: "Role-aware flags, reviewed by HR", why: "The signal reaches the server, and priority depends on the case and the role.", chosen: true },
            ]}
            proof={{
              type: "Review finding",
              text: "The design first blocked fake GPS on the client. Review showed this hid offenders from audit, so the block was removed. The role rule follows from the field-staff groups in Context.",
            }}
            call="Four reasons in priority order: mock_location → remote_checkout → field_checkout (low) → time_gap. Regular staff must add a note outside the location; for field staff it is optional."
            owner="Me, inside the PM's §0 limits. The blocking approach changed after review."
            status="Flagging is live in Part A. The HR review queue belongs to Part B, still in sprint."
          />
          <Screen src={daftarPresensiPerluDiperiksa} label={"HRIS-01 · \"Perlu Diperiksa\" (Needs Review)"} desc="Design screen with sample data. Only records with system findings appear, each with its reason." />
          <Screen src={detailPresensi} label="HRIS-02 · Attendance Detail" desc="Design screen. Selfie, GPS distance and accuracy, then cancel the attendance or confirm it was reviewed." />
        </SectionBlock>

        <SectionBlock label="07 — Decision 4" title="A correction path instead of database edits" index={6}>
          <Decision
            question="How does a wrong check-in time get fixed without losing the history?"
            options={[
              { name: "Direct database edits", why: "The old way: untracked, irreversible, risky for payroll." },
              { name: "Limit the number of requests", why: "Restricts honest staff. The audit trail is the safeguard, not access restriction." },
              { name: "Request, HR decision, audit trail", why: "The employee knows the right value, and HR is the gatekeeper.", chosen: true },
            ]}
            proof={{
              type: "Existing pattern and schema check",
              text: "Transaction Correction in Raw Materials already works this way. Screens were checked against the production schema, which also let attendance reuse the existing payslip PIN.",
            }}
            call={"Employees request from the app and see \"Being corrected\". HR approves or rejects in HRIS; a rejection needs a reason."}
            owner="Me, inside the PM's §0 limits."
            status="HR side is in Part B, still in sprint."
          />
          <Screen src={tinjauPerbaikan} label="HRIS-03/04 · Review Correction Request" desc="Design screen with sample data. Recorded value and requested value sit side by side, above Approve and Reject." />
        </SectionBlock>

        <SectionBlock label="08 — Changed After Review" index={7}>
          <SimpleTable
            headers={["Finding", "Risk", "Change"]}
            rows={[
              ["Leave types in the schedule overlay", "Late Arrival, Special Note, or unexcused absence would mark working days as absent, and affect payroll", "Only approved, full-day, advance-notice leave may overlay the grid"],
              ["License savings claim", "The figure was reported before check-out and production configuration were finished", "Always called \"potential\" until all production gates close"],
            ]}
          />
        </SectionBlock>

        <SectionBlock label="09 — The System Behind the Decisions" index={8}>
          <p>
            The mobile app, HR dashboard, and outlet planner share one database. The app writes what happened on
            the ground, and HRIS reads and corrects it. Only HRIS can change approve/void status.
          </p>
          <DataFlowDiagram />
          <Screen src={pengaturanOutlet} label="HRIS-06/07 · Outlet Settings" desc="Design screen. HR sets the coordinates and radius that the app uses to validate GPS." />
        </SectionBlock>

        <SectionBlock label="10 — Proven and Not Yet Proven" index={9}>
          <p>Shipped is not the same as proven. As of August 23, 2026:</p>
          <SimpleTable
            headers={["Decision", "Support so far", "Still to measure"]}
            rows={[
              ["One action per screen", "Persona walkthrough; live", "Time and taps to check in during real use"],
              ["Status that explains", "Persona walkthrough; live", "Failed attempts that succeed on retry"],
              ["Role-aware flags", "Review finding; flagging live", "mock_location reviewed within 1 business day (target set before build)"],
              ["Correction path", "Existing pattern; in sprint", "Zero direct database edits (target set before build)"],
            ]}
          />
          <TrackProgress />
          <p>
            <strong className="text-foreground">Potential cost impact:</strong> ±Rp16,500,000/year in license
            savings if the system fully replaces the BioFinger machines. It stays "potential" until Parts B and C
            are in production.
          </p>
        </SectionBlock>

        <SectionBlock label="11 — Reflection" index={10}>
          <p><strong>Fairness must be designed, not assumed.</strong> One flat rule would have punished field staff.</p>
          <p><strong>Visibility beats prevention</strong> when prevention only hides the signal.</p>
          <p><strong>Reuse a mental model that already works.</strong> Correction inherits from Transaction Correction, so staff who use both learn it once.</p>
          <p><strong>Next time, plan the measurement with the design.</strong> Two decisions have targets set before the build; the other two still need one.</p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectOnlineAttendance;
