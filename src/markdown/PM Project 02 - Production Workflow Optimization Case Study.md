# PM Project 02 — Feature Rollout Coordination: Four Problems and the Decisions That Keep Work Moving

**Project 05 · Assistant PM — Bakery Production Workflow**

How I supported a Project Manager in keeping design and development work moving: each problem, the decision taken, and what it unblocks.

| | |
|---|---|
| **Role** | Assistant Project Manager |
| **Duration** | 6–8 weeks |
| **Team** | PM, 1 assistant PM, ops lead, engineer, stakeholders |
| **Product** | Bakery Production Workflow |
| **Tags** | Assistant PM · Workflow Optimization · Scheduling · Cross-functional Coordination |

---

## TL;DR

- **Problem:** Production scheduling and coordination relied heavily on ad-hoc chats and manual record-keeping. As order volume grew, the team lost visibility into priorities and dependencies.
- **Approach:** A more structured working rhythm and tracking system — work organized in a Jira-style hierarchy with consistent issue types, naming, and workflows.
- **My role:** Owned the coordination execution layer to support the Project Manager — timeline, task tracking, meeting notes, and communication across designers, developers, and stakeholders.
- **Key lesson:** The biggest lever wasn't adding more meetings, but making the work visible and unambiguous.

---

## 1. Summary

This project focused on optimizing the production workflow for bakery operations by improving scheduling visibility, task tracking, and cross-team coordination. The goal was to make production planning predictable and easier to execute day to day.

---

## 2. My Role (Assistant PM)

I supported the Project Manager by owning the coordination execution layer:

- Coordinated the project timeline and task tracking to keep milestones on schedule
- Kept meeting notes and action items so project status stayed clearly visible
- Facilitated communication between designers, developers, and stakeholders
- Helped reduce miscommunication and speed up issue resolution during execution
- Improved team workflow efficiency through consistent routines and tooling

---

## 3. Problems and Decisions

Each pair below follows the same order: the problem, the decision, and how that decision moves the project forward.

### 1. Priorities change abruptly

**Problem:** Daily priorities were unclear. Requests arrived in ad-hoc chats, so the team could not tell what came first.

**Decision:** Confirm priorities, capacity, and milestone targets in weekly planning. A change after that goes through one escalation path.

**How it moves the project:** The team starts each day on an agreed order. A new request is weighed against current work instead of silently replacing it.

### 2. Tasks get stuck without an owner

**Problem:** Ownership and next steps were not explicit, so a stalled task could wait unnoticed.

**Decision:** A task is Ready only with an owner and due date. A Blocked task must carry a reason, a next step, and an ETA, and is reviewed in the daily check-in.

**How it moves the project:** A blocker becomes a visible item someone has to act on, so it can be reassigned or escalated early.

### 3. Meeting decisions disappear

**Problem:** Meeting outcomes were not consistently turned into trackable work.

**Decision:** After every meeting, record the decisions and convert them into Jira tickets with an owner and a date.

**How it moves the project:** Agreed actions enter the same board as other work, and stakeholders can check status without another follow-up.

### 4. Context is lost at handoff

**Problem:** Cross-team handoffs caused delays because context or requirements were missing.

**Decision:** Use one ticket template: outcome, context and constraints, link to meeting notes, acceptance criteria, and one owner.

**How it moves the project:** The next person can start from the ticket, with less back-and-forth about what “done” means.

---

## 4. Working Setup (Jira)

To manage planning and execution, I helped structure the work in a Jira-style hierarchy, with consistent issue types, naming, and workflows.

### Issue hierarchy

Epic → Story → Task/Sub-task (with a clear owner, due date, and acceptance criteria).

| Type | Example |
|---|---|
| **Epic** | Production Scheduling & Capacity Planning |
| **Story** | Create a weekly production plan template |
| **Task** | Define shift capacity rules per product line |
| **Sub-task** | Validate the rules with the ops lead and update the documentation |

```mermaid
flowchart TD
    E[Epic<br/>Production Scheduling & Capacity Planning] --> S[Story<br/>Create a weekly production plan template]
    S --> T[Task<br/>Define shift capacity rules per product line]
    T --> ST[Sub-task<br/>Validate the rules with the ops lead and update the documentation]
```

### Board flow (columns)

Backlog → Ready → In Progress → Blocked → In Review → Done

```mermaid
flowchart LR
    A[Backlog] --> B[Ready] --> C[In Progress] --> D[Blocked] --> E[In Review] --> F[Done]
```

| Column | Criteria |
|---|---|
| **Ready** | Scoped, owner assigned, due date set |
| **Blocked** | Blocker reason logged + next step + ETA |
| **In Review** | Review and sign-off from stakeholders/PM |

### Sprint / working rhythm

- **Weekly planning:** confirm priorities, capacity, and milestone targets
- **Daily check-in:** review "In Progress / Blocked" and reassign when needed
- **Weekly review:** demo/summary of what was completed, what slipped, and why

### Ticket format (template)

Using a consistent structure to keep tasks actionable and cut down on back-and-forth.

| Field | Content |
|---|---|
| **Summary** | Verb + outcome (e.g. "Define daily bake schedule rules") |
| **Description** | Context + constraints + link to meeting notes |
| **Acceptance criteria** | A list of "done means…" points |
| **Owner** | One DRI + collaborators |
| **Due date** | Tied to a milestone, not "whenever we get to it" |

---

## 5. Impact

Outcomes we drove through clearer planning and coordination:

- Project milestones were completed on schedule through structured tracking and follow-up
- Miscommunication decreased through a single source of truth and explicit ownership
- Issues were resolved faster through visible blockers and escalation routines
- Team workflow efficiency improved through repeatable planning and documentation

No figures were recorded for these outcomes.

---

## 6. Reflection

The biggest lever wasn't adding more meetings — it was making the work visible and unambiguous. A consistent Jira structure, clear ownership, and disciplined follow-up created smoother execution and better alignment across teams.
