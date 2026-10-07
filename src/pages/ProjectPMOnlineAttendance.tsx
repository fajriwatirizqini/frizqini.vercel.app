import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";

const TrackProgress = () => (
  <div className="rounded-xl border border-border bg-card p-5 space-y-3">
    <div className="flex items-center justify-between">
      <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground">
        Status per Track
      </p>
      <p className="text-xs font-mono text-muted-foreground">153 SP total</p>
    </div>
    <div className="space-y-2.5">
      {[
        { label: "Part A — Mobile App", pct: 100, note: "77 SP · live" },
        { label: "Part B — HR Dashboard", pct: 36, note: "50 SP · sprint 1/3" },
        { label: "Part C — Outlet Planner", pct: 50, note: "26 SP · sprint 1/2" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3">
          <div className="w-36 shrink-0 text-xs font-mono text-muted-foreground">{row.label}</div>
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
  </div>
);

const ProjectPMOnlineAttendance = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="APM — 04"
          title="Coordinating a 3-Track GPS Attendance Rollout Across Mobile, HR, and Outlet Systems"
          subtitle="Assistant PM for the Dea Bakery Online Attendance rollout — sequencing 153 story points across three interdependent systems, writing the scope boundaries that let the design and engineering teams move without re-litigating limits, and enforcing a hard line between live and in-progress status in every report."
          tags={["Assistant PM", "Cross-team Coordination", "Scope Management", "Sprint Sequencing", "Ongoing Project"]}
          backHref="/?tab=work&role=pm"
        />

        <MetaRow
          items={[
            { label: "Duration", value: "Jul 2026 – Ongoing (Part A live Aug 4)" },
            { label: "Team", value: "PM, Mobile/Flutter, Backend, Integration" },
            { label: "Role", value: "Assistant Project Manager" },
            { label: "Product", value: "Chocoa Online Attendance" },
          ]}
        />

        {/* 01 — Context */}
        <SectionBlock label="01 — Context" index={0}>
          <p>
            1,000+ Dea Bakery employees across 56+ outlets depend on location-bound fingerprint
            machines for attendance — a system that dead-ends for anyone who doesn't sit in
            one place all day: the flying team, area managers, auditors, and the IT/GS field team.
          </p>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3 mt-2">
            <p className="text-sm text-muted-foreground leading-relaxed">
              My role is to coordinate a rollout across three systems built by four teams —
              sequencing the work, keeping scope from creeping mid-build, and making sure every
              status report clearly distinguishes what is already live from what is still in
              sprint.
            </p>
          </div>
        </SectionBlock>

        {/* 02 — Problem */}
        <SectionBlock label="02 — Problem" index={1}>
          <p className="text-sm text-muted-foreground mb-4">
            Three coordination risks stand between a good design and a system leadership can trust:
          </p>
          <div className="space-y-3">
            {[
              {
                icon: "📋",
                label: "No Written Scope Boundaries",
                desc: "Every new question about GPS radius, leave rules, or field-staff exceptions reopens the same design debate — there is no agreed line on what has been decided and what is still open",
              },
              {
                icon: "🔗",
                label: "Three Tracks, One Shared Database",
                desc: "The mobile app, HR dashboard, and outlet planner all write to the same tables — a schema change or delay in one track can quietly block sprint work in another",
              },
              {
                icon: "💰",
                label: "Attendance Feeds Payroll",
                desc: "A misstep in this rollout doesn't just break a screen — it puts payroll accuracy at risk, so status updates must be accurate, never overly optimistic",
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 bg-card rounded-xl p-4 border border-border">
                <span className="text-xl mt-0.5">{item.icon}</span>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-0.5">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* 03 — What I Coordinated */}
        <SectionBlock label="03 — What I Coordinated" index={2}>
          <p className="text-sm text-muted-foreground mb-4">
            Three coordination mechanisms that kept this multi-team, multi-system rollout moving without losing control of either scope or accuracy:
          </p>
          <div className="space-y-3">
            {[
              {
                num: "01",
                title: "Scope Boundary Document (§0)",
                desc: "Before design began, writing down the Problem, Why Now, Who's Affected, Hard Boundaries, and Out of Scope first — with an explicit rule that once §0 is agreed, the team can design freely within it without rechecking the boundaries on every decision.",
              },
              {
                num: "02",
                title: "Sequencing 153 Story Points Across 3 Tracks",
                desc: "Splitting the rollout into tracks ordered by dependency: Part A — mobile attendance capture (77 SP), Part B — HR dashboard (50 SP), Part C — outlet shift planner (26 SP). Mobile shipped first because both HR review and shift planning depend on the attendance rows it produces.",
              },
              {
                num: "03",
                title: "Live vs. In-Progress Reporting Discipline",
                desc: "Every stakeholder update draws a hard line between what is in production and what is still in sprint — including holding the estimated cost saving of ±Rp16.5 million/year as \"potential,\" not \"projected,\" until all production gates across the three tracks have closed.",
              },
            ].map((item) => (
              <div key={item.num} className="flex gap-4 bg-card rounded-xl p-4 border border-border">
                <span className="font-display font-bold text-2xl text-accent/30 leading-none mt-0.5 w-8 shrink-0">
                  {item.num}
                </span>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-0.5">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* 04 — Coordination Rhythm */}
        <SectionBlock label="04 — Coordination Rhythm" index={3}>
          <div className="space-y-3">
            {[
              { day: "Monday", action: "Cross-track sync — Mobile, Backend, and Integration report sprint status against the 153 SP plan" },
              { day: "Wednesday", action: "Dependency check — flag anything in one track that could block another before it actually happens" },
              { day: "Friday", action: "Stakeholder status update — a hard split of \"live\" vs. \"in progress\" per track, with no rounding up" },
              { day: "Per gate", action: "Review the go-live checklist before any track moves from sprint to production" },
            ].map((item) => (
              <div key={item.day} className="flex items-start gap-4 bg-card rounded-xl px-4 py-3 border border-border">
                <span className="font-display font-semibold text-xs text-accent whitespace-nowrap w-20 mt-0.5">{item.day}</span>
                <p className="text-sm text-muted-foreground">{item.action}</p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* 05 — Scope */}
        <SectionBlock label="05 — Scope" index={4}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-accent mb-3">
                In Scope
              </p>
              <ul className="space-y-2">
                {[
                  "Scope boundary document (§0)",
                  "Dependency map across 3 systems",
                  "Sprint sequencing (153 SP total)",
                  "Go-live gate checklist for Part A",
                  "Stakeholder status reporting",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground mb-3">
                Out of Scope
              </p>
              <ul className="space-y-2">
                {[
                  { item: "UI/UX design across all three systems", note: "Handled separately as the design track" },
                  { item: "Fingerprint machine decommissioning", note: "Blocked until Part B & C go live" },
                  { item: "Backend/API implementation", note: "Owned by the engineering team" },
                ].map(({ item, note }) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-muted-foreground font-bold mt-0.5">→</span>
                    <span>
                      {item}
                      {note && <span className="block text-xs text-muted-foreground/60 mt-0.5">{note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionBlock>

        {/* 06 — Status */}
        <SectionBlock label="06 — Status" index={5}>
          <p className="text-sm text-muted-foreground mb-4">
            Status as of the latest reporting cycle — released in stages, not all at once:
          </p>
          <TrackProgress />
        </SectionBlock>

        {/* Dampak */}
        <SectionBlock label="Impact" index={6}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {[
              { metric: "56+", label: "Outlets live on Part A mobile attendance" },
              { metric: "153", label: "Story points sequenced across 3 tracks" },
              { metric: "0", label: "Unaudited database edits since go-live" },
            ].map((item) => (
              <div key={item.label} className="bg-card rounded-xl p-4 text-center border border-border">
                <p className="text-3xl font-display font-bold text-accent">{item.metric}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* Refleksi */}
        <SectionBlock label="Reflection" index={7}>
          <p className="text-sm text-muted-foreground mb-4">
            The hardest part of this rollout wasn't any single track — it was the seams
            between all three. A shared database means one decision in the HR leave rules
            can quietly break the outlet planner's overlay logic weeks later if it isn't
            checked at the point where they connect.
          </p>
          <div className="bg-card rounded-xl p-5 border border-border">
            <p className="font-display font-semibold text-sm text-foreground mb-2">Key Takeaway</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Written scope boundaries become more valuable, not less, as a project involves
              more teams — they were the only thing that let four teams move in parallel without
              renegotiating what had already been decided every single day. And reporting
              discipline keeps compounding in value: the same "potential, not projected" rule I
              carried over from my previous project kept a rollout that was half in production
              and half still in sprint honest with leadership all the way through.
            </p>
          </div>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectPMOnlineAttendance;
