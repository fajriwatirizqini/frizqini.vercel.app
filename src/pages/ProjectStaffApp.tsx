import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import walkthrough1 from "@/assets/Walkthrought - 1.svg";
import walkthrough2 from "@/assets/Walkthrought - 2.svg";
import staffAppHomeScreen from "@/assets/[V5] Presensi Online - Home Page.png";
import staffAppCheckoutScreen from "@/assets/Dashboard Absen - Checkout.png";
import staffAppHistoryScreen from "@/assets/Dashboard Absen - History.png";

const AppScreensGallery = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {[
      { src: walkthrough1, label: "Walkthrough — Location Detection", desc: "Attendance is detected automatically as soon as an employee arrives at the outlet" },
      { src: walkthrough2, label: "Walkthrough — Accurate History", desc: "Clock-in and clock-out times, location, and work duration are recorded automatically" },
      { src: staffAppHomeScreen, label: "Home", desc: "Employee dashboard — vouchers, quick menu, attendance CTA" },
      { src: staffAppCheckoutScreen, label: "Attendance", desc: "Check-in/check-out with a work session agenda" },
      { src: staffAppHistoryScreen, label: "Attendance History", desc: "Attendance history with duration & status" },
    ].map((screen) => (
      <figure key={screen.label} className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-border bg-card">
          <img
            src={screen.src}
            alt={`${screen.label} screen — Dea Bakery HR Personal App`}
            className="w-full h-auto block"
            loading="lazy"
          />
        </div>
        <figcaption>
          <p className="font-display font-semibold text-xs text-foreground">{screen.label}</p>
          <p className="text-xs text-muted-foreground">{screen.desc}</p>
        </figcaption>
      </figure>
    ))}
  </div>
);

const ProjectStaffApp = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 02"
          title="Bringing a Personal HR App to Dea Bakery Employees"
          subtitle="A company mobile app that puts every employee's payslips, attendance, and benefits directly in their hands — reducing HR's repetitive workload while giving staff direct, on-demand access to their own work data."
          tags={["Employee Self-Service", "Mobile App", "HR & People Ops", "Internal Tool", "Access Design"]}
        />

        <MetaRow
          items={[
            { label: "Duration", value: "Ongoing" },
            { label: "Team", value: "1 Designer, 1 PM, 2 Developers, 2 Stakeholders" },
            { label: "Role", value: "Product Designer" },
            { label: "Platform", value: "iOS & Android" },
          ]}
        />

        {/* 01 — Context */}
        <SectionBlock label="01 — Context" index={0}>
          <p>
            As Dea Bakery grew from a walk-in bakery into a team-based operation, managing employee
            data through spreadsheets and WhatsApp became unsustainable.
          </p>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3 mt-2">
            <p className="text-sm text-muted-foreground leading-relaxed">
              This project is a company mobile app built specifically for employees — a personal
              tool for accessing their own work data, on their own phones, without having to
              contact HR.
            </p>
          </div>
        </SectionBlock>

        {/* 02 — Problem */}
        <SectionBlock label="02 — Problem" index={1}>
          <p className="text-sm text-muted-foreground mb-4">
            Staff had no central place for their personal work information. Three recurring friction points:
          </p>
          <div className="space-y-3">
            {[
              {
                icon: "📄",
                label: "Payslip Access",
                desc: "Sent by email each period — no on-demand access; previous months required searching the inbox or asking HR to resend",
              },
              {
                icon: "📋",
                label: "Attendance & Leave",
                desc: "Recorded in a physical logbook — hard to verify or dispute independently",
              },
              {
                icon: "💬",
                label: "Benefit Requests",
                desc: "Submitted via WhatsApp or verbally — causing requests to get lost with no visibility into their status",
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

        {/* 03 — Scope */}
        <SectionBlock label="03 — Scope & Constraints" index={2}>
          <p className="text-sm text-muted-foreground mb-4">
            Available on public app stores, but functionally employee-only —
            access is restricted to logins from employee accounts already registered in the HR system.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Phase 1 */}
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-accent mb-3">
                Phase 1 — Released
              </p>
              <ul className="space-y-2">
                {[
                  "Digital Payslips",
                  "Online attendance — self-service check-in/check-out",
                  "Direct chat with HR for questions",
                  "Benefit & leave requests",
                  "THR Info",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Phase 2 */}
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="font-display font-semibold text-xs tracking-widest uppercase text-muted-foreground mb-3">
                Phase 2 — Postponed
              </p>
              <ul className="space-y-2">
                {[
                  { item: "Automated payroll calculation", note: "Payslip data is entered manually by HR" },
                  { item: "Performance review", note: "" },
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

        {/* 04 — Design Approach */}
        <SectionBlock label="04 — Design Approach" index={3}>
          <div className="space-y-3">
            {[
              {
                num: "01",
                title: "Information Clarity Over Feature Completeness",
                desc: "The dashboard surfaces payslips, attendance, and benefits first — employees find what they need in one tap.",
              },
              {
                num: "02",
                title: "Consolidating Work Data in One Place",
                desc: "Payslips that used to arrive by email, attendance kept in a physical logbook, and benefit requests sent via WhatsApp are unified in one app — employees no longer need to remember where to look.",
              },
              {
                num: "03",
                title: "A Q&A Channel Without Switching Channels",
                desc: "Chat with HR lives directly inside the app — employees can ask about pay, leave, or benefits without switching to WhatsApp or visiting the office in person.",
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

        {/* 05 — App Screens */}
        <SectionBlock label="05 — App Screens" index={4}>
          <p className="text-sm text-muted-foreground mb-4">
            From the introductory walkthrough to the core everyday screens — attendance, attendance
            history, and the main employee dashboard.
          </p>
          <AppScreensGallery />
        </SectionBlock>

        {/* 06 — Key Features */}
        <SectionBlock label="06 — Key Features" index={5}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { title: "Digital Payslips", desc: "Monthly pay breakdown, on-demand, on their phone" },
              { title: "Online Attendance", desc: "Self-service check-in/check-out through the app — replacing the physical logbook" },
              { title: "Chat with HR", desc: "Ask HR directly about pay, leave, or benefits — no need for WhatsApp or an in-person visit" },
              { title: "Benefit Requests", desc: "Claims & leave requests in the app with a trackable approval status" },
              { title: "THR Info", desc: "Details of the religious holiday allowance (Tunjangan Hari Raya), self-serve ahead of Lebaran" },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl px-4 py-3 border border-border flex items-start gap-3">
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* Outcome */}
        <SectionBlock label="Impact" index={6}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { metric: "5", label: "Self-service features released" },
              { metric: "1", label: "Centralized app replacing spreadsheets & WhatsApp" },
              { metric: "↓", label: "HR manual workload" },
            ].map((item) => (
              <div key={item.label} className="bg-card rounded-xl p-4 text-center border border-border">
                <p className="text-3xl font-display font-bold text-accent">{item.metric}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* Reflection */}
        <SectionBlock label="Reflection" index={7}>
          <p className="text-sm text-muted-foreground mb-4">
            Internal tools are easy to deprioritize — their cost of friction stays invisible until
            it piles up: wasted HR time, frustrated employees, and a quiet signal that the
            company isn't investing in its own people.
          </p>
          <div className="bg-card rounded-xl p-5 border border-border">
            <p className="font-display font-semibold text-sm text-foreground mb-2">Key Takeaway</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Designing for internal users is a different discipline — there are no conversion metrics,
              no competitors to benchmark against. The only measure of success is whether the app
              makes someone's workday a little lighter. For a growing bakery running HR over
              WhatsApp, that standard is both simple and meaningful.
            </p>
          </div>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectStaffApp;
