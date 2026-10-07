# PM Project 01 — Coordinating a 3-Track GPS Attendance Rollout Across Mobile, HR, and Outlet Systems

**Project APM — 04 · Chocoa Online Attendance**

Assistant PM for the Dea Bakery Online Attendance rollout — sequencing 153 story points across three interdependent systems, writing the scope boundaries that let the design and engineering teams move without re-litigating limits, and enforcing a hard line between live and in-progress status in every report.

| | |
|---|---|
| **Role** | Assistant Project Manager |
| **Duration** | Jul 2026 – Ongoing (Part A live Aug 4) |
| **Team** | PM, Mobile/Flutter, Backend, Integration |
| **Product** | Chocoa Online Attendance |
| **Tags** | Assistant PM · Cross-team Coordination · Scope Management · Sprint Sequencing · Ongoing Project |

---

## TL;DR

- **Problem:** 1,000+ Dea Bakery employees across 56+ outlets depend on location-bound fingerprint machines for attendance — a dead end for the flying team, area managers, auditors, and the IT/GS field team.
- **Coordination risks:** No written scope boundaries, three tracks writing to one shared database, and attendance feeding payroll.
- **My role:** Sequencing 153 story points across 3 tracks, writing the scope boundary document (§0), and maintaining **live vs. in-progress** reporting discipline.
- **Key lesson:** Written scope boundaries become more valuable as a project involves more teams, and the "potential, not projected" rule kept a rollout that was half in production honest with leadership.

---

## 1. Context

1,000+ Dea Bakery employees across 56+ outlets depend on location-bound fingerprint machines for attendance — a system that dead-ends for anyone who doesn't sit in one place all day: the flying team, area managers, auditors, and the IT/GS field team.

> My role is to coordinate a rollout across three systems built by four teams — sequencing the work, keeping scope from creeping mid-build, and making sure every status report clearly distinguishes what is already live from what is still in sprint.

---

## 2. Problem

Three coordination risks stand between a good design and a system leadership can trust:

1. 📋 **No Written Scope Boundaries**
   Every new question about GPS radius, leave rules, or field-staff exceptions reopens the same design debate — there is no agreed line on what has been decided and what is still open.
2. 🔗 **Three Tracks, One Shared Database**
   The mobile app, HR dashboard, and outlet planner all write to the same tables — a schema change or delay in one track can quietly block sprint work in another.
3. 💰 **Attendance Feeds Payroll**
   A misstep in this rollout doesn't just break a screen — it puts payroll accuracy at risk, so status updates must be accurate, never overly optimistic.

---

## 3. What I Coordinated

Three coordination mechanisms that kept this multi-team, multi-system rollout moving without losing control of either scope or accuracy:

### 01 — Scope Boundary Document (§0)

Before design began, writing down the Problem, Why Now, Who's Affected, Hard Boundaries, and Out of Scope first — with an explicit rule that once §0 is agreed, the team can design freely within it without rechecking the boundaries on every decision.

### 02 — Sequencing 153 Story Points Across 3 Tracks

Splitting the rollout into tracks ordered by dependency:

| Track | Scope | Story points |
|---|---|---:|
| Part A | Mobile attendance capture | 77 SP |
| Part B | HR dashboard | 50 SP |
| Part C | Outlet shift planner | 26 SP |

Mobile shipped first because both HR review and shift planning depend on the attendance rows it produces.

```mermaid
flowchart LR
    A[Part A<br/>Mobile attendance · 77 SP] -->|attendance rows| B[Part B<br/>HR dashboard · 50 SP]
    A -->|attendance rows| C[Part C<br/>Outlet shift planner · 26 SP]
```

### 03 — Live vs. In-Progress Reporting Discipline

Every stakeholder update draws a hard line between what is in production and what is still in sprint — including holding the estimated cost saving of ±Rp16.5 million/year as "potential," not "projected," until all production gates across the three tracks have closed.

---

## 4. Coordination Rhythm

| When | Activity |
|---|---|
| **Monday** | Cross-track sync — Mobile, Backend, and Integration report sprint status against the 153 SP plan |
| **Wednesday** | Dependency check — flag anything in one track that could block another before it actually happens |
| **Friday** | Stakeholder status update — a hard split of "live" vs. "in progress" per track, with no rounding up |
| **Per gate** | Review the go-live checklist before any track moves from sprint to production |

---

## 5. Scope

### In Scope

- ✓ Scope boundary document (§0)
- ✓ Dependency map across 3 systems
- ✓ Sprint sequencing (153 SP total)
- ✓ Go-live gate checklist for Part A
- ✓ Stakeholder status reporting

### Out of Scope

- → **UI/UX design across all three systems** — Handled separately as the design track
- → **Fingerprint machine decommissioning** — Blocked until Part B & C go live
- → **Backend/API implementation** — Owned by the engineering team

---

## 6. Status

Status as of the latest reporting cycle — released in stages, not all at once:

**Status per Track** · 153 SP total

| Track | Progress | Notes |
|---|---:|---|
| Part A — Mobile App | 100% | 77 SP · live |
| Part B — HR Dashboard | 36% | 50 SP · sprint 1/3 |
| Part C — Outlet Planner | 50% | 26 SP · sprint 1/2 |

---

## 7. Impact

| Metric | Meaning |
|---|---|
| **56+** | Outlets live on Part A mobile attendance |
| **153** | Story points sequenced across 3 tracks |
| **0** | Unaudited database edits since go-live |

---

## 8. Reflection

The hardest part of this rollout wasn't any single track — it was the seams between all three. A shared database means one decision in the HR leave rules can quietly break the outlet planner's overlay logic weeks later if it isn't checked at the point where they connect.

### Key Takeaway

Written scope boundaries become more valuable, not less, as a project involves more teams — they were the only thing that let four teams move in parallel without renegotiating what had already been decided every single day. And reporting discipline keeps compounding in value: the same "potential, not projected" rule I carried over from my previous project kept a rollout that was half in production and half still in sprint honest with leadership all the way through.
