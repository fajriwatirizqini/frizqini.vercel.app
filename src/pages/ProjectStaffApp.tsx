import { Link } from "react-router-dom";
import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable, Decision, Screen } from "@/components/CaseStudy";
import walkthrough1 from "@/assets/Walkthrought - 1.svg";
import walkthrough2 from "@/assets/Walkthrought - 2.svg";
import staffAppHomeScreen from "@/assets/[V5] Presensi Online - Home Page.png";
import staffAppCheckoutScreen from "@/assets/Dashboard Absen - Checkout.png";
import staffAppHistoryScreen from "@/assets/Dashboard Absen - History.png";

const ProjectStaffApp = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 02"
          title="One HR App for Dea Bakery Employees: Four Design Decisions and Their Evidence"
          subtitle="A company mobile app for payslips, attendance, and benefits. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven."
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

        <SectionBlock label="01 — Context" index={0}>
          <p>
            As Dea Bakery grew into a team-based operation, managing employee data through spreadsheets and
            WhatsApp became unsustainable. This app is built for employees to reach their own work data, on their
            own phones, without contacting HR.
          </p>
          <p>
            It is on public app stores but employee-only: only accounts already registered in the HR system can
            log in.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <SimpleTable
            headers={["Friction point", "Previous situation"]}
            rows={[
              ["Payslip access", "Sent by email each period. Older months meant searching the inbox or asking HR to resend."],
              ["Attendance & leave", "Recorded in a physical logbook. Hard to verify or dispute."],
              ["Benefit requests", "Sent by WhatsApp or verbally. Requests got lost, with no visible status."],
            ]}
          />
          <p>
            <strong className="text-foreground">How might we</strong> give employees their own work data without
            making them ask HR for it?
          </p>
          <h4 className="font-display font-semibold text-base text-foreground pt-4">Example: getting a payslip</h4>
          <SimpleTable
            headers={["Step", "Before self-service", "After release"]}
            rows={[
              ["Payslip is issued", "Sent by email each period", "HR enters the payslip data by hand"],
              ["Employee opens it", "Searches the inbox", "Taps Slip Gaji in the Home quick menu, then enters the payslip PIN"],
              ["Older month is needed", "Searches old email, or asks HR to resend", "Opens it in the app, without asking HR"],
            ]}
          />
          <p>This is the flow the release is designed to give. It has not been observed with employees.</p>
        </SectionBlock>

        <SectionBlock label="03 — How Decisions Were Made" index={2}>
          <p>Three rules guided the design:</p>
          <SimpleTable
            headers={["Rule", "Meaning"]}
            rows={[
              ["Clarity over feature completeness", "What employees need is one tap away."],
              ["One place for work data", "No need to remember where to look."],
              ["Ask without switching channels", "Questions to HR stay inside the app."],
            ]}
          />
          <p>
            Evidence in this case study has five levels, and they do not carry the same weight:
          </p>
          <SimpleTable
            headers={["Level", "What it means", "Source here"]}
            rows={[
              ["Observed friction", "What was visible in the old process", "Email payslips, physical logbook, WhatsApp requests"],
              ["Business reason", "What the company wants employees to notice", "Monthly voucher benefit"],
              ["Project constraint", "What the project scope allowed", "Phase 1 and Phase 2 split"],
              ["Design hypothesis", "What I expect from employees, still untested", "My design rules and the friction above"],
              ["User-validated insight", "Confirmed directly with employees", "None yet. No user testing or usage data"],
            ]}
          />
        </SectionBlock>

        <SectionBlock label="04 — Decision 1" title="One app for all work data" index={3}>
          <Decision
            question="Should each need keep its own channel, or move into one place?"
            options={[
              { name: "Keep separate channels", why: "Email, logbook, and WhatsApp each need HR to find or confirm things." },
              { name: "One employee app", why: "Payslips, attendance, leave, benefits, and THR in one place.", chosen: true },
            ]}
            evidence={[
              { level: "Observed friction", text: "All three friction points come from information held where the employee cannot reach or track it." },
              { level: "Design hypothesis", text: "Employees will check one app instead of asking HR." },
            ]}
            call="One app with self-service features, open only to registered employees."
            owner="Me as Product Designer, with the PM and stakeholders."
            status="Phase 1 released."
          />
        </SectionBlock>

        <SectionBlock label="05 — Decision 2" title="The dashboard puts daily needs first" index={4}>
          <Decision
            question="What should an employee reach first?"
            options={[
              { name: "Every feature with equal weight", why: "Complete, but the employee has to search." },
              { name: "Priority items up front", why: "Attendance button and quick menu on the first screen.", chosen: true },
            ]}
            evidence={[
              { level: "Business reason", text: "The voucher is a company benefit employees receive every month, so it gets the most noticeable spot." },
              { level: "Design hypothesis", text: "With attendance and the quick menu on Home, employees will reach payslips, attendance, and benefits without searching." },
            ]}
            call="Home shows the attendance call to action and a quick menu that includes payslips and benefits."
            tradeoff="The active voucher card sits above attendance, so attendance is not the very first item."
            owner="Me, as Product Designer."
            status="Phase 1 released."
          />
          <Screen narrow src={staffAppHomeScreen} label="Home" desc="Voucher, attendance button, then the quick menu." alt="Home screen — Dea Bakery HR Personal App" />
        </SectionBlock>

        <SectionBlock label="06 — Decision 3" title="Chat with HR lives in the app" index={5}>
          <Decision
            question="Where should an employee ask about pay, leave, or benefits?"
            options={[
              { name: "WhatsApp or an office visit", why: "The question is separated from the data it is about." },
              { name: "Chat inside the app", why: "Ask in the same place the payslip or request lives.", chosen: true },
            ]}
            evidence={[
              { level: "Observed friction", text: "Requests sent by WhatsApp or verbally got lost, with no visibility into their status." },
              { level: "Design hypothesis", text: "Employees will ask inside the app when the data they are asking about is there." },
            ]}
            call="Put direct chat with HR inside the app, and track benefit and leave requests with an approval status."
            owner="Me, as Product Designer."
            status="Released."
          />
        </SectionBlock>

        <SectionBlock label="07 — Decision 4" title="Ship self-service before automating payroll" index={6}>
          <Decision
            question="Does payslip access have to wait for automated payroll?"
            options={[
              { name: "Automate payroll first", why: "Removes manual entry, but delays access for employees." },
              { name: "Manual entry by HR, automate later", why: "Employees get on-demand payslips in Phase 1.", chosen: true },
            ]}
            evidence={[
              { level: "Project constraint", text: "Automated payroll calculation and performance review are postponed to Phase 2." },
              { level: "Design hypothesis", text: "Access to payslips now is worth more to employees than waiting for automation." },
            ]}
            call="Release five self-service features first."
            tradeoff="HR still enters payslip data by hand."
            owner="The project team."
            status="Phase 1 released. Phase 2 postponed."
          />
        </SectionBlock>

        <SectionBlock label="08 — Rest of the App" index={7}>
          <p>
            Attendance later grew into its own project:{" "}
            <Link to="/project/online-attendance-system" className="text-accent underline underline-offset-2 hover:text-accent/80">
              Chocoa Online Attendance (Project 05)
            </Link>
            .
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Screen src={walkthrough1} label="Walkthrough — Location Detection" desc="The app detects the outlet location, then the employee confirms with a PIN." />
            <Screen src={walkthrough2} label="Walkthrough — Accurate History" desc="Clock-in and clock-out times, location, and work duration are recorded automatically." />
            <Screen src={staffAppCheckoutScreen} label="Attendance" desc="Check-in/check-out with a work session agenda." />
            <Screen src={staffAppHistoryScreen} label="Attendance History" desc="Duration and status per day." />
          </div>
        </SectionBlock>

        <SectionBlock label="09 — Proven and Not Yet Proven" index={8}>
          <SimpleTable
            headers={["Decision", "Evidence so far", "User-validated", "Still to measure"]}
            rows={[
              ["One app", "Observed friction, design hypothesis", "No", "Share of employees using the app each month"],
              ["Priority dashboard", "Business reason, design hypothesis", "No", "Time and taps to reach a payslip"],
              ["In-app HR chat", "Observed friction, design hypothesis", "No", "HR questions still arriving on WhatsApp"],
              ["Self-service first", "Project constraint, design hypothesis", "No", "HR hours spent on payslip entry and resends"],
            ]}
          />
          <p>A lower HR manual workload has been reported, but not measured: there is no baseline or figure yet.</p>
        </SectionBlock>

        <SectionBlock label="10 — Reflection" index={9}>
          <p>
            <strong>Internal tools are easy to deprioritize.</strong> Their friction can stay invisible until it piles
            up: wasted HR time and frustrated employees.
          </p>
          <p>
            <strong>The measure is a lighter workday.</strong> Next time, I would record a baseline before release,
            so that can be shown.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectStaffApp;
