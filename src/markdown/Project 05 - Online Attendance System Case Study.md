# Project 05 — GPS Attendance That Payroll Can Trust: Four Design Decisions and Their Proof

**Project 05 · Chocoa Online Attendance**

Attendance for 1,000+ employees across 56+ outlets, on three connected systems. This case study shows what I chose, what I rejected, who made the call, what supports it, and what is still unproven.

**Tags:** Product Design · System Design · Mobile App · HR Tech · Ongoing Project

| | |
|---|---|
| **Role** | Product Designer — 3 systems |
| **Duration** | Jul 2026 — ongoing (Part A live Aug 4) |
| **Team** | PM, Mobile/Flutter, Backend, Integration |
| **Product** | Chocoa Online Attendance |

---

## 1. Context

Dea Bakery operates Chocoa across 56+ outlets. Attendance depended on fingerprint machines installed at outlets, which fails the people who move around the most:

| Persona | Constraint |
|---|---|
| **Team Flying** | Rotates between outlets every week — not permanently registered on any machine. |
| **Area Manager** | Visits multiple outlets in a single day; single-machine attendance makes no sense. |
| **Auditor** | Surprise visits to any outlet — the schedule can't be predicted by a machine. |
| **IT/GS Field Team** | Works at locations that aren't even outlets (warehouses, backup offices). |

Phone check-in/check-out shipped as part of [Personal App Staff (Project 02)](/project/staff-app-dea-bakery). The missing part was what happens after capture: review, correction, and shift planning.

## 2. Problem

> **The problem the team wrote down before design began**
>
> *"PA v1 captures attendance, but nobody can act on it. Flagged records (fake GPS, check-out outside the location) pile up with no reviewer, and wrong check-in times can only be fixed through direct database edits — untracked, irreversible, and risky for payroll data."*

Scale: ≈ 4,000 check-in/out events per day, ≈ 1.5 million attendance rows per year, ≈ 85 GB of selfies per year.

**How might we** design attendance that payroll can trust: accurate in location, fair to field staff, and never fixed directly in the database?

## 3. How Decisions Were Made

Before design started, the PM wrote the Problem, Why Now, Who's Affected, Hard Constraints, and Out of Scope, with one rule: "§0 is the fence; I design freely inside it without needing to ask."

| Decision area | Who decides |
|---|---|
| Problem, hard constraints, out of scope | PM, written down before design |
| Screens, flows, and states inside those limits | Me, as Product Designer |
| Each attendance correction, in the live process | HR: approve, or reject with a reason |
| How cost savings are reported | Agreed by the team: "potential", not "projection" |

Four kinds of proof appear below. They are not equally strong, so each decision names its own:

| Proof type | What it can show |
|---|---|
| Persona walkthrough | Where three types of real users struggle with the flow. It is not usage data. |
| Schema check | The design only relies on data that exists in production. |
| Review finding | A flaw caught before it did damage. |
| Existing pattern | The mental model already works in another Chocoa flow. |

There was no funnel analytics for a feature that did not exist yet, so the early proof is qualitative.

## 4. Decision 1: One action per screen

**The question:** How does an employee know which button applies right now?

| Option | Verdict | Why |
|---|---|---|
| One full-screen form | Rejected | Outlet, GPS status, Check In and Check Out together. Users must re-read the whole screen each time. |
| Segment-aware screen | **Chosen** | The app reads today's status first, then offers only the next action. |

**Proof (persona walkthrough):** Flow speed and tap count with tech-savvy staff pointed to one button, not a menu. The re-reading cost weighs most on the driver aged 50+.

**Final call:** Show exactly one action: Check In, Check Out, or "Done for today" with no button (maximum 2 sessions per day for split shifts).

**Decided by:** Me, inside the PM's §0 limits.

**Status:** Live in Part A.

![Active session — one primary action: "Presensi Pulang" (Check Out)](<../assets/Dashboard Absen - Checkout.png>)

## 5. Decision 2: A status that always explains

**The question:** What does the employee see when GPS or PIN validation fails?

| Option | Verdict | Why |
|---|---|---|
| Disabled button only | Rejected | No reason given. The employee hits a dead end. |
| Disabled button plus live reason | **Chosen** | "~14 m to go — the button turns on automatically", steps to Settings, or a real contact name. |

**Proof (persona walkthrough):** The driver aged 50+ raised touch target size, contrast, and panic when errors occur. The new employee raised onboarding and terminology.

**Final call:** Every disabled button states why. Targets are ≥48dp, contrast meets WCAG AA, and a skippable walkthrough plus a permanent "?" button cover first use.

**Decided by:** Me, inside the PM's §0 limits.

**Status:** Live in Part A.

The same rule shaped the order of the flow. GPS, PIN, and shift are validated first (<400ms). The camera opens only after they pass, so nobody takes a selfie that will be thrown away.

## 6. Decision 3: Flag it, don't hide it, and be fair by role

**The question:** What should happen with fake GPS, or a check-out outside the outlet?

| Option | Verdict | Why |
|---|---|---|
| Block fake GPS on the phone | Rejected | Looks secure, but HR never learns who tried. |
| Flag every outside check-out equally | Rejected | Punishes field staff for doing their jobs. |
| Role-aware flags, reviewed by HR | **Chosen** | The signal reaches the server, and priority depends on the case and the role. |

**Proof (review finding):** The design first blocked fake GPS on the client. Review showed this hid offenders from audit, so the block was removed. The role rule follows from the field-staff groups in Context.

**Final call:** Four reasons in priority order: `mock_location` → `remote_checkout` → `field_checkout` (low) → `time_gap`. Regular staff must add a note outside the location; for field staff it is optional.

**Decided by:** Me, inside the PM's §0 limits. The blocking approach changed after review.

**Status:** Flagging is live in Part A. The HR review queue belongs to Part B, still in sprint.

![HRIS-01 · Needs Review tab (design screen, sample data)](<../assets/Daftar Presensi-1.png>)

![HRIS-02 · Attendance Detail (design screen)](<../assets/Detail Presensi.png>)

## 7. Decision 4: A correction path instead of database edits

**The question:** How does a wrong check-in time get fixed without losing the history?

| Option | Verdict | Why |
|---|---|---|
| Direct database edits | Rejected | The old way: untracked, irreversible, risky for payroll. |
| Limit the number of requests | Rejected | Restricts honest staff. The audit trail is the safeguard, not access restriction. |
| Request, HR decision, audit trail | **Chosen** | The employee knows the right value, and HR is the gatekeeper. |

**Proof (existing pattern and schema check):** Transaction Correction in Raw Materials already works this way. Screens were checked against the production schema, which also let attendance reuse the existing payslip PIN.

**Final call:** Employees request from the app and see "Being corrected". HR approves or rejects in HRIS; a rejection needs a reason.

**Decided by:** Me, inside the PM's §0 limits.

**Status:** HR side is in Part B, still in sprint.

![HRIS-03/04 · Review Correction Request (design screen, sample data)](<../assets/Antrean Perbaikan - Tinjau Perbaikan.png>)

## 8. Changed After Review

| Finding | Risk | Change |
|---|---|---|
| Leave types in the schedule overlay | Late Arrival, Special Note, or unexcused absence would mark working days as absent, and affect payroll | Only approved, full-day, advance-notice leave may overlay the grid |
| License savings claim | The figure was reported before check-out and production configuration were finished | Always called "potential" until all production gates close |

## 9. The System Behind the Decisions

The mobile app, HR dashboard, and outlet planner share one database. The app writes what happened on the ground, and HRIS reads and corrects it. Only HRIS can change approve/void status.

```mermaid
flowchart TD
    A["1. PA Mobile<br/>Employee GPS check-in/out"] --> B["2. POST /api/v2/presensi/confirm"]
    B --> C["3. hrd_presensi_online<br/>Shared table"]
    C --> D["4. GET /api/v3/presensi"]
    D --> E["5. HRIS<br/>HR reviews, corrects, approves leave"]
```

![HRIS-06/07 · Outlet Settings (design screen)](<../assets/Pengaturan Outlet.png>)

## 10. Proven and Not Yet Proven

Shipped is not the same as proven. As of August 23, 2026:

| Decision | Support so far | Still to measure |
|---|---|---|
| One action per screen | Persona walkthrough; live | Time and taps to check in during real use |
| Status that explains | Persona walkthrough; live | Failed attempts that succeed on retry |
| Role-aware flags | Review finding; flagging live | `mock_location` reviewed within 1 business day (target set before build) |
| Correction path | Existing pattern; in sprint | Zero direct database edits (target set before build) |

**Status per track (153 SP total)**

| Track | Progress | Notes |
|---|---|---|
| Part A — PA (Project 02) | 100% | 77 SP · live |
| Part B — HRIS | 36% | 50 SP · sprint 1/3 |
| Part C — Outlet | 50% | 26 SP · sprint 1/2 |

**Target full completion:** 22 Sep 2026 (Part B)

**Potential cost impact:** ±Rp16,500,000/year in license savings if the system fully replaces the BioFinger machines. It stays "potential" until Parts B and C are in production.

## 11. Reflection

**Fairness must be designed, not assumed.** One flat rule would have punished field staff.

**Visibility beats prevention** when prevention only hides the signal.

**Reuse a mental model that already works.** Correction inherits from Transaction Correction, so staff who use both learn it once.

**Next time, plan the measurement with the design.** Two decisions have targets set before the build; the other two still need one.
