import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";

const cases = [
  {
    title: 'Priorities change abruptly',
    rows: [
      ['Problem', 'Daily priorities were unclear. Requests arrived in ad-hoc chats, so the team could not tell what came first.'],
      ['Decision', 'Confirm priorities, capacity, and milestone targets in weekly planning. A change after that goes through one escalation path.'],
      ['How it moves the project', 'The team starts each day on an agreed order. A new request is weighed against current work instead of silently replacing it.'],
    ],
  },
  {
    title: 'Tasks get stuck without an owner',
    rows: [
      ['Problem', 'Ownership and next steps were not explicit, so a stalled task could wait unnoticed.'],
      ['Decision', 'A task is Ready only with an owner and due date. A Blocked task must carry a reason, a next step, and an ETA, and is reviewed in the daily check-in.'],
      ['How it moves the project', 'A blocker becomes a visible item someone has to act on, so it can be reassigned or escalated early.'],
    ],
  },
  {
    title: 'Meeting decisions disappear',
    rows: [
      ['Problem', 'Meeting outcomes were not consistently turned into trackable work.'],
      ['Decision', 'After every meeting, record the decisions and convert them into Jira tickets with an owner and a date.'],
      ['How it moves the project', 'Agreed actions enter the same board as other work, and stakeholders can check status without another follow-up.'],
    ],
  },
  {
    title: 'Context is lost at handoff',
    rows: [
      ['Problem', 'Cross-team handoffs caused delays because context or requirements were missing.'],
      ['Decision', 'Use one ticket template: outcome, context and constraints, link to meeting notes, acceptance criteria, and one owner.'],
      ['How it moves the project', 'The next person can start from the ticket, with less back-and-forth about what “done” means.'],
    ],
  },
];

const ProjectFive = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="APM — 02"
          title="Feature Rollout Coordination: Four Problems and the Decisions That Keep Work Moving"
          subtitle="How I supported a Project Manager in keeping design and development work moving: each problem, the decision taken, and what it unblocks."
          tags={[
            "Assistant PM",
            "Feature Rollout",
            "Sprint Planning",
            "Cross-functional Coordination",
          ]}
          backHref="/?tab=work&role=pm"
        />

        <MetaRow
          items={[
            { label: "Duration", value: "6–8 weeks" },
            { label: "Team", value: "PM, 1 assistant PM, ops lead, engineer, stakeholders" },
            { label: "Role", value: "Assistant Project Manager" },
            { label: "Product", value: "Bakery Production Workflow" },
          ]}
        />

        <SectionBlock label="Summary" index={0}>
          <p>
            This project focused on optimizing the production workflow for bakery operations by
            improving scheduling visibility, task tracking, and cross-team coordination. The goal
            was to make production planning predictable and easier to execute day to day.
          </p>
        </SectionBlock>

        <SectionBlock label="My Role (Assistant PM)" index={1}>
          <p>I supported the Project Manager by owning the coordination execution layer:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Coordinated the project timeline and task tracking to keep milestones on schedule</li>
            <li>Kept meeting notes and action items so project status stayed clearly visible</li>
            <li>Facilitated communication between designers, developers, and stakeholders</li>
            <li>Helped reduce miscommunication and speed up issue resolution during execution</li>
            <li>Improved team workflow efficiency through consistent routines and tooling</li>
          </ul>
        </SectionBlock>

        <SectionBlock label="Problems and Decisions" index={2}>
          <p>Each pair below follows the same order: the problem, the decision, and how that decision moves the project forward.</p>
          <div className="space-y-3">
            {cases.map((item, i) => (
              <div key={item.title} className="bg-card rounded-xl p-5 border border-border space-y-3">
                <p className="font-display font-semibold text-sm text-foreground">
                  {i + 1}. {item.title}
                </p>
                {item.rows.map(([label, text]) => (
                  <div key={label}>
                    <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">{label}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock label="Working Setup (Jira)" index={3}>
          <p>
            To manage planning and execution, I helped structure the work in a Jira-style
            hierarchy, with consistent issue types, naming, and workflows.
          </p>

          <div className="space-y-3">
            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-medium font-display text-foreground text-sm">Issue hierarchy</p>
              <p className="text-sm text-muted-foreground mt-1">
                Epic → Story → Task/Sub-task (with a clear owner, due date, and acceptance criteria).
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mt-3 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Epic:</span> Production Scheduling & Capacity Planning
                </li>
                <li>
                  <span className="font-medium text-foreground">Story:</span> Create a weekly production plan template
                </li>
                <li>
                  <span className="font-medium text-foreground">Task:</span> Define shift capacity rules per product line
                </li>
                <li>
                  <span className="font-medium text-foreground">Sub-task:</span> Validate the rules with the ops lead and update the documentation
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-medium font-display text-foreground text-sm">Board flow (columns)</p>
              <p className="text-sm text-muted-foreground mt-1">
                Backlog → Ready → In Progress → Blocked → In Review → Done
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mt-3 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Ready:</span> scoped, owner assigned, due date set
                </li>
                <li>
                  <span className="font-medium text-foreground">Blocked:</span> blocker reason logged + next step + ETA
                </li>
                <li>
                  <span className="font-medium text-foreground">In Review:</span> review and sign-off from stakeholders/PM
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-medium font-display text-foreground text-sm">Sprint / working rhythm</p>
              <ul className="list-disc pl-5 space-y-1.5 mt-2 text-sm text-muted-foreground">
                <li>
                  Weekly planning: confirm priorities, capacity, and milestone targets
                </li>
                <li>
                  Daily check-in: review "In Progress / Blocked" and reassign when needed
                </li>
                <li>
                  Weekly review: demo/summary of what was completed, what slipped, and why
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="font-medium font-display text-foreground text-sm">Ticket format (template)</p>
              <p className="text-sm text-muted-foreground mt-1">
                Using a consistent structure to keep tasks actionable and cut down on back-and-forth.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mt-3 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Summary:</span> verb + outcome (e.g. "Define daily bake schedule rules")
                </li>
                <li>
                  <span className="font-medium text-foreground">Description:</span> context + constraints + link to meeting notes
                </li>
                <li>
                  <span className="font-medium text-foreground">Acceptance criteria:</span> a list of "done means…" points
                </li>
                <li>
                  <span className="font-medium text-foreground">Owner:</span> one DRI + collaborators
                </li>
                <li>
                  <span className="font-medium text-foreground">Due date:</span> tied to a milestone, not "whenever we get to it"
                </li>
              </ul>
            </div>

          </div>
        </SectionBlock>

        <SectionBlock label="Impact" index={4}>
          <p>Outcomes we drove through clearer planning and coordination:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Project milestones were completed on schedule through structured tracking and follow-up</li>
            <li>Miscommunication decreased through a single source of truth and explicit ownership</li>
            <li>Issues were resolved faster through visible blockers and escalation routines</li>
            <li>Team workflow efficiency improved through repeatable planning and documentation</li>
          </ul>
          <p>No figures were recorded for these outcomes.</p>
        </SectionBlock>

        <SectionBlock label="Reflection" index={5}>
          <p>
            The biggest lever wasn't adding more meetings — it was making the work visible
            and unambiguous. A consistent Jira structure, clear ownership, and disciplined
            follow-up created smoother execution and better alignment across teams.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectFive;
