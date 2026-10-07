import { Link } from "react-router-dom";
import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import daftarPresensiSemua from "@/assets/Daftar Presensi.png";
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

const ScaleTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Metric", "Value"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { m: "Active outlets", v: "56+" },
            { m: "Employees nationwide", v: "1,000+" },
            { m: "Check-in/out events per day", v: "≈ 4,000" },
            { m: "Attendance rows per year", v: "≈ 1.5 million" },
            { m: "Selfie volume per year", v: "≈ 85 GB" },
          ].map((row) => (
            <tr key={row.m} className="hover:bg-card/60 transition-colors">
              <td className="px-4 py-3 text-foreground">{row.m}</td>
              <td className="px-4 py-3 font-mono text-accent font-medium whitespace-nowrap">{row.v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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

const PersonaWalkthroughTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Persona", "What was tested", "Findings that changed the design"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            { p: "Tech-savvy staff", u: "Flow speed, tap count", f: "Segment-aware screen — one button, not a menu" },
            { p: "New employee", u: "Onboarding, terminology", f: "Skippable 3–4 screen walkthrough + permanent \"?\" button" },
            { p: "Driver aged 50+", u: "Touch target size, contrast, panic when errors occur", f: "Targets ≥48dp, WCAG AA contrast, a status strip that always explains" },
          ].map((row) => (
            <tr key={row.p} className="hover:bg-card/60 transition-colors align-top">
              <td className="px-4 py-3 font-display font-medium text-foreground whitespace-nowrap">{row.p}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.u}</td>
              <td className="px-4 py-3 text-accent">{row.f}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const TwoPhaseFlow = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
    <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">
      Two-phase flow — separating the cheap from the expensive
    </p>
    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
      <span className="px-3 py-1.5 rounded border border-border bg-secondary text-foreground">initiate — validate GPS/PIN/shift</span>
      <span className="text-muted-foreground">→ &lt;400ms →</span>
      <span className="px-3 py-1.5 rounded border border-accent/30 bg-accent/10 text-accent">open camera</span>
      <span className="text-muted-foreground">→</span>
      <span className="px-3 py-1.5 rounded border border-border bg-secondary text-foreground">confirm — upload selfie</span>
      <span className="text-muted-foreground">→ &lt;1.5 s</span>
    </div>
    <p className="text-sm text-muted-foreground">
      The camera opens only after all the cheap validations pass — employees never take a wasted selfie
      because the PIN turned out to be wrong or the GPS wasn't yet within the radius.
    </p>
  </div>
);

const DesignSolutionCards = () => (
  <div className="space-y-5">
    {[
      {
        area: "Single-Action, Segment-Aware Screen",
        challenge: "A single full-screen check-in form with many enabled/disabled buttons forces employees to re-read the whole screen every time to know which button applies today.",
        decision: "The app fetches today's status first, then shows exactly one relevant action button — Check In only, Check Out only, or \"Done for today\" with no button at all (maximum 2 sessions/day for split shifts).",
        rationale: "Called out explicitly in the spec as the single most beginner-friendly decision — and the most important to preserve in every subsequent iteration.",
      },
      {
        area: "Status That Always Explains, Never Stays Silent",
        challenge: "A disabled button with no explanation leaves employees confused about why they can't check in — especially when GPS or PIN validation fails.",
        decision: "Every disabled button comes with a live, specific reason: \"~14 m to go — the button turns on automatically\", an illustrated screen with steps to Settings when location is permanently denied, and the message \"Your account is currently locked. Contact your admin or HR for help\" with a real contact name — not a generic message.",
        rationale: "A status that explains turns an error from a dead end into a clear next step.",
      },
      {
        area: "Role-Aware Anomaly Flagging, Not Blanket Blocking",
        challenge: "A flat rule of \"flag every check-out outside the location\" would punish field staff for simply doing their jobs.",
        decision: "Four flag reasons in priority order — mock_location (highest) → remote_checkout → field_checkout (low priority) → time_gap. Regular staff who check out outside the location must fill in a note; field staff (IS_FIELD_STAFF) get an optional note and low priority.",
        rationale: "So that field staff's routine check-outs don't drown out the anomalies that genuinely need HR review.",
      },
      {
        area: "Attendance Correction — A Pattern from Raw Materials, Reused Across Systems",
        challenge: "A wrong check-in time could previously only be fixed through direct database edits — untracked, irreversible, and risky for payroll data.",
        decision: "Employees submit a correction (wrong time, orphaned session, selfie replacement) from the PA app; a \"Being corrected\" status appears in their history; HR decides Approve or Reject from HRIS, with a mandatory reason for rejections. There is no cap on the number of requests — the audit trail is the safeguard, not access restriction.",
        rationale: "Directly inherits the Transaction Correction philosophy from the Raw Materials module: employees who know the right value, admin as gatekeeper.",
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
            {["Finding", "Risk", "Action / iteration"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            {
              f: "Client-side fake-GPS blocking",
              r: "Blocking on the phone only hides offenders from audit — HR never learns who tried",
              a: "Block removed; status sent to the server as-is as FLAG_REASON: mock_location, highest priority",
            },
            {
              f: "Leave-type classification for the schedule overlay",
              r: "Late Arrival/Special Note/Alpha (unexcused absence) types that get overlaid would mark working days as absent — a mistake that affects payroll",
              a: "Explicit filter: only approved, full-day, advance-notice leave may overlay the grid",
            },
            {
              f: "License cost savings claim",
              r: "The potential figure was reported before check-out & production configuration were finished — at risk of being taken as a final commitment",
              a: "Agreed to always call it \"potential\", not a projection, until all production gates are closed",
            },
          ].map((row) => (
            <tr key={row.f} className="hover:bg-card/60 transition-colors align-top">
              <td className="px-4 py-3 font-display font-medium text-foreground max-w-[160px]">{row.f}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.r}</td>
              <td className="px-4 py-3 text-accent">{row.a}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const HrisScreensGallery = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      { src: daftarPresensiSemua, label: "HRIS-01 · Attendance List (\"Daftar Presensi\") — All Records", desc: "Filter by outlet/date/name; rows with system findings are flagged (\"GPS Dipalsukan\" = Spoofed GPS, \"GPS Jauh dari Outlet\" = GPS Far from Outlet, \"Jeda Presensi Lama\" = Long Attendance Gap)" },
      { src: daftarPresensiPerluDiperiksa, label: "HRIS-01 · \"Perlu Diperiksa\" (Needs Review) Tab", desc: "Shows only records that have system findings — the HR review queue" },
      { src: detailPresensi, label: "HRIS-02 · Attendance Detail (\"Detail Presensi\")", desc: "Selfie evidence, GPS distance & accuracy, per-session breakdown, actions \"Batalkan Absensi\" (Cancel Attendance) / \"Konfirmasi Data Diperiksa\" (Confirm Data Reviewed)" },
      { src: tinjauPerbaikan, label: "HRIS-03/04 · Review Correction Request (\"Tinjau Pengajuan Perbaikan\")", desc: "Comparison of recorded data vs. what the employee requested, written reason, \"Setujui\"/\"Tolak\" (Approve/Reject)" },
      { src: pengaturanOutlet, label: "HRIS-06/07 · Outlet Settings (\"Pengaturan Outlet\")", desc: "Coordinate point & attendance radius per outlet — used by PA for real-time GPS validation" },
    ].map((screen) => (
      <figure key={screen.label} className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-border bg-card">
          <img src={screen.src} alt={`${screen.label} — HRIS Chocoa Online Attendance`} className="w-full h-auto block" loading="lazy" />
        </div>
        <figcaption>
          <p className="font-display font-semibold text-xs text-foreground">{screen.label}</p>
          <p className="text-xs text-muted-foreground">{screen.desc}</p>
        </figcaption>
      </figure>
    ))}
  </div>
);

const ScreensTables = () => (
  <div className="space-y-5">
    {[
      {
        title: "Personal Account — Online Attendance (Project 02)",
        rows: [
          { a: "Session gate + onboarding", b: "Determines the single action shown; skippable 3–4 screen walkthrough" },
          { a: "Outlet selection & proximity", b: "Sorted by nearest distance; live real-time distance status strip" },
          { a: "PIN + selfie", b: "Show/hide PIN toggle; face-framing guide + blur detection" },
          { a: "Remote check-out", b: "Only for check-out outside the radius; note mandatory/optional depending on role" },
          { a: "Summary & history", b: "Daily & monthly work duration, \"Being corrected\" label" },
        ],
      },
      {
        title: "HRIS (web dashboard)",
        rows: [
          { a: "HRIS-01", b: "Attendance list + \"Flagged\" tab, mock_location sorted first" },
          { a: "HRIS-02", b: "Attendance detail — selfie, GPS, distance, change history" },
          { a: "HRIS-03 / 04", b: "Attendance Correction queue & decisions" },
          { a: "HRIS-06 / 07", b: "Outlet coordinate settings & field-staff status" },
          { a: "HRIS-08", b: "Shift hours per outlet, with a \"+1 day\" hint for shifts crossing midnight" },
        ],
      },
      {
        title: "Outlet System (shift planner)",
        rows: [
          { a: "Shift schedule grid", b: "Staff × day matrix, P/S/C/Skt/I/L code dropdown per cell" },
          { a: "Leave overlay", b: "Cells covered by leave lock automatically + \"from leave\" hint" },
          { a: "Replacement Board", b: "Shifts left empty by leave are grouped into one compact row when >7 days" },
        ],
      },
    ].map((table) => (
      <div key={table.title} className="rounded-xl border border-border overflow-hidden text-sm">
        <div className="bg-secondary px-4 py-2.5">
          <span className="font-display font-semibold text-foreground text-xs tracking-widest uppercase">{table.title}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <tbody className="divide-y divide-border">
              {table.rows.map((row) => (
                <tr key={row.a} className="hover:bg-card/60 transition-colors align-top">
                  <td className="px-4 py-3 font-display font-medium text-foreground whitespace-nowrap w-1/3">{row.a}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ))}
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
          title="Unifying GPS Attendance Across Three Systems So It Can Be Trusted as the Basis for Payroll"
          subtitle="A continuation of the Online Attendance feature released in Personal App Staff (Project 02) — this project builds the HR management side for that attendance data: a review & correction dashboard, plus an outlet shift-schedule planner, so that attendance for 1,000+ employees across 56+ outlets can be trusted as the basis for payroll, not just recorded."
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

        <SectionBlock label="01 — Business Context" index={0}>
          <p>
            Dea Bakery operates Chocoa across more than 56 outlets with 1,000+ employees nationwide. Attendance
            has so far depended on fingerprint machines (BioFinger) permanently installed at outlets — a system that
            works for staff who are in one place every day, but is a complete dead end for the groups who move
            around the most:
          </p>
          <PersonaGrid />
          <div className="flex items-start gap-3 bg-card rounded-xl p-4 border border-border mt-2">
            <span className="text-xl mt-0.5 shrink-0">🔗</span>
            <p className="text-sm text-muted-foreground">
              The <strong className="text-foreground">Online Attendance</strong> feature — self-service check-in/check-out
              from a phone — has already been released as part of{" "}
              <Link to="/project/staff-app-dea-bakery" className="text-accent underline underline-offset-2 hover:text-accent/80">
                Personal App Staff (Project 02)
              </Link>
              . What was missing at that point was the HR side: a place where suspicious records are reviewed, wrong
              times are corrected traceably, and shift schedules are managed as a single source of truth. This
              project builds all three.
            </p>
          </div>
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
          <p>The scale the design had to handle:</p>
          <ScaleTable />
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5 mt-2">
            <p className="font-display font-semibold text-sm text-foreground mb-1">How Might We</p>
            <p className="text-sm text-muted-foreground italic">
              "How might we design attendance that can be trusted as the basis for payroll — accurate in location,
              fair to field staff who aren't tied to a single outlet, and never needing a 'fix it directly in the
              database' when something goes wrong?"
            </p>
          </div>
        </SectionBlock>

        <SectionBlock label="03 — Architecture & System Integration" index={2}>
          <p>
            Online Attendance is not a single application — it is one data domain shared by three different
            systems, all served by the same Laravel backend and writing to the same MySQL database. Personal
            Account (PA) — that is, the Online Attendance feature in Personal App Staff, Project 02 — and HRIS
            don't call each other's APIs directly; they connect through the same tables: PA writes the reality on
            the ground, HRIS (built in this project) reads and corrects it.
          </p>
          <DataFlowDiagram />
          <TableOwnershipTable />
          <p>
            Because these three systems share the same database but have different auth models, an important part
            of my design was making sure each endpoint's contract reflects who may write what — PA can never
            directly change approve/void status; only HRIS can, and every change made through HRIS enters an audit
            trail whose history is also visible from the PA side (the "Sedang diperbaiki" label, meaning "Being
            corrected").
          </p>
        </SectionBlock>

        <SectionBlock label="04 — Discovery & Research" index={3}>
          <p>
            Before I started designing, the PM wrote out the Problem, Why Now, Who's Affected, Hard Constraints,
            and Out of Scope first, with an explicit rule: "§0 is the fence; I design freely inside it without
            needing to ask." This practice gives clarity on technical boundaries up front, so design exploration
            isn't wasted on options that would certainly be rejected.
          </p>
          <p>
            As in my approach on the Raw Materials module, every screen was first verified against the actual
            production schema before being designed — keeping the design from assuming data that doesn't exist,
            and surfacing what could already be reused, including the existing employee PIN used for payslips,
            reused for attendance instead of building a new one.
          </p>
          <p>
            Since there is no funnel analytics for a feature that doesn't exist yet, my research validation was to
            walk through the flow manually with three types of real users:
          </p>
          <PersonaWalkthroughTable />
          <p>
            The existing POS correction flow — Transaction Correction — became the direct reference for designing
            Attendance Correction: employees who know the right value, HR as gatekeeper, everything recorded in
            an audit trail that can't be edited.
          </p>
        </SectionBlock>

        <SectionBlock label="05 — Ideation & Design Exploration" index={4}>
          <div className="space-y-3">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-sm text-foreground mb-1">Explored — Single full-screen check-in form (abandoned)</p>
              <p className="text-sm text-muted-foreground">
                Shows outlet selection, GPS status, check-in button, and check-out button all at once on a single
                screen, with buttons enabled/disabled depending on conditions. Technically possible, but employees
                (especially the 50+ driver persona) have to re-read the whole screen every time to know which
                button applies today.
              </p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-sm text-foreground mb-1">Chosen — Single-action, segment-aware screen</p>
              <p className="text-sm text-muted-foreground">
                The app fetches today's status first, then shows exactly one relevant action button: Check In only,
                Check Out only, or "Selesai hari ini" ("Done for today") with no button at all.
              </p>
            </div>
          </div>
          <TwoPhaseFlow />
        </SectionBlock>

        <SectionBlock label="06 — Key Design Solutions" index={5}>
          <p>
            Four decisions that most shaped the attendance experience — each answering a specific need that
            emerged from discovery and the system architecture, not generic best practice.
          </p>
          <DesignSolutionCards />
        </SectionBlock>

        <SectionBlock label="07 — Validation & Iteration" index={6}>
          <p>
            Three important decisions changed after review — each touching on fairness, data accuracy, or
            honesty in impact reporting.
          </p>
          <ValidationTable />
          <p>
            For accessibility, the definition of done applies across all screens: OS font scaling is respected,
            touch targets are ≥48dp, contrast meets WCAG AA, and color is never the only status signal.
          </p>
        </SectionBlock>

        <SectionBlock label="08 — Final UI & Design System" index={7}>
          <p>
            Three systems, three surfaces — designed hi-fi in Figma with frame names consistent with the spec IDs
            (e.g. <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">HRIS-02 Attendance Detail v1.0</code>)
            so developers can map screens directly to their API endpoints. Here are the five HRIS screens that are
            already live — the management side built in this project to manage data from Online Attendance
            (Project 02):
          </p>
          <HrisScreensGallery />
          <p className="mt-2">
            The tables below complete the full screen coverage across all three systems — including Personal
            Account (Project 02) and the Outlet System, which is still in progress in Part C:
          </p>
          <ScreensTables />
        </SectionBlock>

        <SectionBlock label="09 — Impact & Implementation Status" index={8}>
          <p>
            Status as of August 23, 2026 — phased: Part A is already in real use by employees, while Parts B & C
            are still in running sprints.
          </p>
          <TrackProgress />
          <p>
            Employees at 56+ outlets now check in/out via GPS + selfie from their own phones, including staff who
            previously couldn't record attendance at all. The segment-aware flow, 4-reason anomaly flagging, and
            24-month selfie retention are running in production. Part B's success targets, set before the build:
            <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">mock_location</code> records reviewed
            within 1 business day, and attendance corrections requiring zero direct database edits.
          </p>
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="font-display font-semibold text-sm text-foreground mb-1">Potential cost impact (reported as potential, not as a projection)</p>
            <p className="text-sm text-muted-foreground">
              If this system fully replaces the BioFinger fingerprint machines, estimated license cost savings
              reach <strong className="text-accent">±Rp16,500,000/year</strong> across all units — a figure
              deliberately called potential until all production gates (Parts B & C) are complete, not a
              commitment that has been booked.
            </p>
          </div>
        </SectionBlock>

        <SectionBlock label="10 — Reflection" index={9}>
          <p>
            <strong>A design pattern proven worth reusing across products.</strong> Attendance Correction
            wasn't designed from scratch — it directly inherits the Transaction Correction philosophy from Raw
            Materials: users who know the right value, admin as gatekeeper. The consistency of this mental model
            speeds up design while also making it easier to learn for staff who use both systems.
          </p>
          <p>
            <strong>Fairness must be designed, not assumed.</strong> A flat rule of "flag every check-out outside
            the location" would punish field staff for doing their jobs. Tiered flagging based on role keeps the
            trust system honest without becoming punitive toward the wrong group.
          </p>
          <p>
            <strong>Hiding offenders is worse than flagging them.</strong> Blocking fake GPS on the client side
            feels like a security feature, but it actually hides offenders from audit. Sending the signal to the
            server as-is and flagging it is the design lesson: visibility beats prevention when prevention only
            hides the signal.
          </p>
          <p>
            <strong>Say "potential", not "projection", until the gate is truly closed.</strong> The claim of
            Rp16.5 million/year in savings circulated before check-out and production configuration were
            finished. Since then, the team has agreed to clearly separate what is live from what is still an
            assumption — a discipline I carry into the status reporting in this case study as well.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectOnlineAttendance;
