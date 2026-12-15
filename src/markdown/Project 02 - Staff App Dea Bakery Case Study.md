# Project 02 — One HR App for Dea Bakery Employees: Four Design Decisions and Their Proof

**Project 02 · HR Personal App — Dea Bakery**

A company mobile app for payslips, attendance, and benefits. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven.

|  |  |
|---|---|
| **Role** | Product Designer |
| **Duration** | Ongoing |
| **Team** | 1 Designer, 1 PM, 2 Developers, 2 Stakeholders |
| **Platform** | iOS & Android |
| **Tags** | Employee Self-Service · Mobile App · HR & People Ops · Internal Tool · Access Design |

---

## 1. Context

As Dea Bakery grew into a team-based operation, managing employee data through spreadsheets and WhatsApp became unsustainable. This app is built for employees to reach their own work data, on their own phones, without contacting HR.

It is on public app stores but employee-only: only accounts already registered in the HR system can log in.

## 2. Problem

| Friction point | Previous situation |
|---|---|
| Payslip access | Sent by email each period. Older months meant searching the inbox or asking HR to resend. |
| Attendance & leave | Recorded in a physical logbook. Hard to verify or dispute. |
| Benefit requests | Sent by WhatsApp or verbally. Requests got lost, with no visible status. |

**How might we** give employees their own work data without making them ask HR for it?

## 3. How Decisions Were Made

Three rules guided the design:

| Rule | Meaning |
|---|---|
| Clarity over feature completeness | What employees need is one tap away. |
| One place for work data | No need to remember where to look. |
| Ask without switching channels | Questions to HR stay inside the app. |

The support for these calls is the recorded friction in the old process. User testing and usage data are not part of it yet.

## 4. Decision 1: One app for all work data

**The question:** Should each need keep its own channel, or move into one place?

| Option | Verdict | Why |
|---|---|---|
| Keep separate channels | Rejected | Email, logbook, and WhatsApp each need HR to find or confirm things. |
| One employee app | **Chosen** | Payslips, attendance, leave, benefits, and THR in one place. |

**Proof (current-process friction):** All three friction points come from information held where the employee cannot reach or track it.

**Final call:** One app with self-service features, open only to registered employees.

**Decided by:** Me as Product Designer, with the PM and stakeholders.

**Status:** Phase 1 released.

## 5. Decision 2: The dashboard puts daily needs first

**The question:** What should an employee reach first?

| Option | Verdict | Why |
|---|---|---|
| Every feature with equal weight | Rejected | Complete, but the employee has to search. |
| Priority items up front | **Chosen** | Attendance button and quick menu on the first screen. |

**Proof (design rule):** Clarity over feature completeness: payslips, attendance, and benefits are one tap from Home.

**Final call:** Home shows the attendance call to action and a quick menu that includes payslips and benefits.

**Trade-off:** An active voucher card sits above attendance, so attendance is not the very first item.

**Decided by:** Me, as Product Designer.

**Status:** Phase 1 released.

![Home screen — Dea Bakery HR Personal App](<../assets/[V5] Presensi Online - Home Page.png>)

## 6. Decision 3: Chat with HR lives in the app

**The question:** Where should an employee ask about pay, leave, or benefits?

| Option | Verdict | Why |
|---|---|---|
| WhatsApp or an office visit | Rejected | The question is separated from the data it is about. |
| Chat inside the app | **Chosen** | Ask in the same place the payslip or request lives. |

**Proof (current-process friction):** Requests sent by WhatsApp or verbally got lost, with no visibility into their status.

**Final call:** Put direct chat with HR inside the app, and track benefit and leave requests with an approval status.

**Decided by:** Me, as Product Designer.

**Status:** Phase 1 released.

## 7. Decision 4: Ship self-service before automating payroll

**The question:** Does payslip access have to wait for automated payroll?

| Option | Verdict | Why |
|---|---|---|
| Automate payroll first | Rejected | Removes manual entry, but delays access for employees. |
| Manual entry by HR, automate later | **Chosen** | Employees get on-demand payslips in Phase 1. |

**Proof (phase scope):** Automated payroll calculation and performance review are postponed to Phase 2.

**Final call:** Release five self-service features first.

**Trade-off:** HR still enters payslip data by hand.

**Decided by:** The project team.

**Status:** Phase 1 released. Phase 2 postponed.

## 8. Rest of the App

Attendance later grew into its own project: [Chocoa Online Attendance (Project 05)](/project/online-attendance-system).

![Walkthrough — Location Detection](<../assets/Walkthrought - 1.svg>)

![Walkthrough — Accurate History](<../assets/Walkthrought - 2.svg>)

![Attendance](<../assets/Dashboard Absen - Checkout.png>)

![Attendance History](<../assets/Dashboard Absen - History.png>)

## 9. Proven and Not Yet Proven

| Decision | Support so far | Still to measure |
|---|---|---|
| One app | Current-process friction; released | Share of employees using the app each month |
| Priority dashboard | Design rule; released | Time and taps to reach a payslip |
| In-app HR chat | Current-process friction; released | HR questions still arriving on WhatsApp |
| Self-service first | Phase scope; released | HR hours spent on payslip entry and resends |

HR manual workload is reported as lower. No figure is recorded yet.

## 10. Reflection

**Internal tools are easy to deprioritize.** Their friction stays invisible until it piles up: wasted HR time and frustrated employees.

**The measure is a lighter workday.** Next time, I would record a baseline before release, so that can be shown.
