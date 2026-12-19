import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable } from "@/components/CaseStudy";

const MonthlyPIC = () => (
  <div className="space-y-3">
    {[
      {
        month: "October 2024",
        rows: [
          { name: "Fajriwati Qoyyum Rizqini", task: "Figma Prototyping" },
          { name: "Ilham Muhammad Waspada", task: "Personal Account Verification" },
        ],
      },
      {
        month: "November 2024",
        rows: [
          { name: "Nurrahmah Juniar Djazuli", task: "Frontend Template (40% – 100%)" },
          { name: "Gilby Dhilega Yodiaz", task: "Frontend (1% – 30%)" },
          { name: "Muhammad Dio Reyhans", task: "Backend (1% – 30%)" },
        ],
      },
      {
        month: "December 2024",
        rows: [
          { name: "Nurrahmah Juniar Djazuli", task: "Testing" },
          { name: "Gilby Dhilega Yodiaz", task: "Finishing" },
          { name: "Ilham Muhammad Waspada", task: "Testing" },
          { name: "Muhammad Dio Reyhans", task: "Finishing" },
        ],
      },
    ].map((block) => (
      <div key={block.month} className="rounded-xl border border-border overflow-hidden text-sm">
        <div className="bg-secondary px-4 py-2.5">
          <span className="font-display font-semibold text-foreground text-xs tracking-widest uppercase">
            {block.month}
          </span>
        </div>
        <div className="divide-y divide-border">
          {block.rows.map((row) => (
            <div key={row.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="text-foreground font-medium">{row.name}</span>
              <span className="text-accent text-xs font-mono text-right">{row.task}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const ProjectPMHRISReleasePlanning = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="APM — 01"
          title="Writing the Second Proposal: Phased Release of the HRIS Personal Account Feature"
          subtitle="My first project as an Assistant Project Manager at Dea Bakery — turning an unrealistic full-release proposal into a partial-release plan that a small cross-functional team across Figma, frontend, backend, and QA could execute from September to December 2024."
          tags={["Assistant PM", "Release Planning", "Figma", "Cross-functional Coordination", "HR Tech"]}
          backHref="/?tab=work&role=pm"
        />

        <MetaRow
          items={[
            { label: "Duration", value: "Sep – Dec 2024 (my first Assistant PM project)" },
            { label: "Team", value: "5 people — Figma, Frontend, Backend, QA" },
            { label: "Role", value: "Assistant Project Manager" },
            { label: "Product", value: "Dea Bakery HRIS — Personal Account" },
          ]}
        />

        {/* 01 — Context */}
        <SectionBlock label="01 — Context" index={0}>
          <p>
            September 2024 was the first time I held the Assistant Project Manager role
            at Dea Bakery. The first proposal for the HRIS system (Personal Account) — payslips, leave,
            SPKL (overtime work orders), vouchers, and employee data — proposed releasing all features at once.
          </p>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3 mt-2">
            <p className="text-sm text-muted-foreground leading-relaxed">
              My role was to rewrite that plan into a second proposal: a phased release
              that five people could actually execute, and then to coordinate who
              worked on what from month to month until the first release was reached.
            </p>
          </div>
        </SectionBlock>

        {/* 02 — Problem */}
        <SectionBlock label="02 — Problem" index={1}>
          <p className="text-sm text-muted-foreground mb-4">
            Three gaps that made the first proposal hard to execute:
          </p>
          <div className="space-y-3">
            {[
              {
                icon: "📦",
                label: "Full Release Did Not Fit Team Capacity",
                desc: "The first proposal covered ten features at once — payslips & BPJS (national health and employment insurance), leave, SPKL, vouchers, Quran, employee data, chat, employee evaluation, Dea Woman — even though the frontend and backend teams had only 2–3 people each, with workloads that had to be shared",
              },
              {
                icon: "🎯",
                label: "No Release Priority",
                desc: "Without a dividing line, the team risked working on ten features in parallel with no direction — slowing everything down instead of finishing what employees needed most first",
              },
              {
                icon: "🗓️",
                label: "No Monthly Execution Plan",
                desc: "The first proposal was just a list of features — it did not map out who would do prototyping, who would handle verification, who would build, who would test, or when each had to be done",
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

        <SectionBlock label="First vs. Second Proposal" index={2}>
          <SimpleTable
            headers={["Aspect", "First proposal", "Second proposal"]}
            rows={[
              ["Release scope", "All ten features at once", "Six features first, four in the next release"],
              ["Priority", "No dividing line between features", "What employees needed most ships first"],
              ["Execution plan", "A list of features only", "Monthly stages: prototype, verify, build, test, finish"],
              ["Ownership", "Not mapped", "A person-in-charge for each stage, each month"],
              ["Progress tracking", "Not mapped", "A percentage range for each person"],
            ]}
          />
        </SectionBlock>

        {/* 03 — What I Built */}
        <SectionBlock label="03 — What I Put Together" index={2}>
          <p className="text-sm text-muted-foreground mb-4">
            Three things I put together to turn the proposal into an executable plan:
          </p>
          <div className="space-y-3">
            {[
              {
                num: "01",
                title: "Second Proposal: Partial Release",
                desc: "Splitting the ten features into two groups: Released Features (Payslip & BPJS, Leave Requests, SPKL, Vouchers/Rice/Saudara Asuh (foster sibling program), Quran without dashboard, Employee Data) as the first-release priority, and Immediate Release Features (Chats, Al-Quran Full Feature, Employee Evaluation, Dea Woman) planned for the next release.",
              },
              {
                num: "02",
                title: "Person-in-Charge per Month",
                desc: "Mapping one clear owner to each work stage per month — from Figma prototyping in October, frontend/backend build in November, to testing and finishing in December — so that no feature moves forward without someone accountable.",
              },
              {
                num: "03",
                title: "Progress Percentage per Person",
                desc: "Each PIC was given their own percentage range of work (e.g. 1%–30%, 40%–100%) so I could see who was close to their target and who was still at an early stage, without waiting for a manual status report.",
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

        {/* 04 — Monthly Execution Plan */}
        <SectionBlock label="04 — Monthly Execution Plan" index={3}>
          <p className="text-sm text-muted-foreground mb-4">
            From proposal to execution — each month had a clear PIC and work stage:
          </p>
          <MonthlyPIC />
        </SectionBlock>

        {/* 05 — Release Scope */}
        <SectionBlock label="05 — Release Scope" index={4}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-accent mb-3">
                First Release (Released Features)
              </p>
              <ul className="space-y-2">
                {[
                  "Payslip & BPJS",
                  "Leave Requests",
                  "SPKL",
                  "Vouchers, Rice, and Saudara Asuh",
                  "Quran (No Dashboard)",
                  "Employee Data",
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
                Next Release (Immediate Release Features)
              </p>
              <ul className="space-y-2">
                {[
                  { item: "Chats", note: "Follows in the second release" },
                  { item: "Al-Quran Full Feature", note: "Follows in the second release" },
                  { item: "Employee Evaluation", note: "Follows in the second release" },
                  { item: "Dea Woman", note: "Follows in the second release" },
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

        {/* Impact */}
        <SectionBlock label="Impact" index={5}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {[
              { metric: "6", label: "Features live in the first release, not ten at once" },
              { metric: "4", label: "Features neatly mapped out for the next release" },
              { metric: "Sep 2024", label: "Where my Assistant PM career began" },
            ].map((item) => (
              <div key={item.label} className="bg-card rounded-xl p-4 text-center border border-border">
                <p className="text-3xl font-display font-bold text-accent">{item.metric}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* Reflection */}
        <SectionBlock label="Reflection" index={6}>
          <p className="text-sm text-muted-foreground mb-4">
            My first lesson as an Assistant PM was not about tools or templates — it was about
            having the courage to rewrite an already-approved proposal once it was clear it did not
            fit the team's capacity. A partial release felt like a step backward, but it is what made
            the first release actually happen.
          </p>
          <div className="bg-card rounded-xl p-5 border border-border">
            <p className="font-display font-semibold text-sm text-foreground mb-2">Key Takeaway</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Separating "must ship now" from "can follow later" is the simplest form of
              scope boundary — the same pattern I later wrote up more formally as the §0 document
              in the Online Attendance project. The principle was there from this very first
              project; it just did not have a name yet.
            </p>
          </div>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectPMHRISReleasePlanning;
