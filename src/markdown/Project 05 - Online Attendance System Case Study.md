# Project 05 — Unifying GPS Attendance Across Three Systems So It Can Be Trusted as the Basis for Payroll

**Project 05 · Chocoa Online Attendance**

A continuation of the Online Attendance feature released in Personal App Staff (Project 02) — this project builds the HR management side for that attendance data: a review & correction dashboard, plus an outlet shift-schedule planner, so that attendance for 1,000+ employees across 56+ outlets can be trusted as the basis for payroll, not just recorded.

**Tags:** Product Design · System Design · Mobile App · HR Tech · Ongoing Project

| | |
|---|---|
| **Role** | Product Designer — 3 systems |
| **Duration** | Jul 2026 — ongoing (Part A live Aug 4) |
| **Team** | PM, Mobile/Flutter, Backend, Integration |
| **Product** | Chocoa Online Attendance |

---

## TL;DR

- **Problem:** PA v1 captures attendance, but nobody can act on it. Flagged records (fake GPS, check-out outside the location) pile up with no reviewer, and wrong check-in times can only be fixed through direct database edits — untracked, irreversible, and risky for payroll data.
- **Scale:** 56+ active outlets, 1,000+ employees nationwide, ≈ 4,000 check-in/out events per day.
- **Key decisions:** A single-action, segment-aware screen, a status that always explains, role-aware anomaly flagging, and Attendance Correction as a formal correction path that inherits the Transaction Correction pattern from Raw Materials.
- **Status:** Part A (PA, Project 02) is live; Part B (HRIS) and Part C (Outlet) are still in running sprints.
- **Key takeaway:** Fairness must be designed, not assumed; visibility beats prevention when prevention only hides the signal; and say "potential", not "projection", until the gate is truly closed.

---

## 1. Business Context

Dea Bakery operates Chocoa across more than 56 outlets with 1,000+ employees nationwide. Attendance has so far depended on fingerprint machines (BioFinger) permanently installed at outlets — a system that works for staff who are in one place every day, but is a complete dead end for the groups who move around the most:

| Persona | Constraint |
|---|---|
| **Team Flying** | Rotates between outlets every week — not permanently registered on any machine. |
| **Area Manager** | Visits multiple outlets in a single day; single-machine attendance makes no sense. |
| **Auditor** | Surprise visits to any outlet — the schedule can't be predicted by a machine. |
| **IT/GS Field Team** | Works at locations that aren't even outlets (warehouses, backup offices). |

> 🔗 The **Online Attendance** feature — self-service check-in/check-out from a phone — has already been released as part of [Personal App Staff (Project 02)](/project/staff-app-dea-bakery). What was missing at that point was the HR side: a place where suspicious records are reviewed, wrong times are corrected traceably, and shift schedules are managed as a single source of truth. This project builds all three.

---

## 2. Problem

> **The problem the team wrote down before design began**
>
> *"PA v1 captures attendance, but nobody can act on it. Flagged records (fake GPS, check-out outside the location) pile up with no reviewer, and wrong check-in times can only be fixed through direct database edits — untracked, irreversible, and risky for payroll data."*

The scale the design had to handle:

| Metric | Value |
|---|---|
| Active outlets | 56+ |
| Employees nationwide | 1,000+ |
| Check-in/out events per day | ≈ 4,000 |
| Attendance rows per year | ≈ 1.5 million |
| Selfie volume per year | ≈ 85 GB |

### How Might We

> *"How might we design attendance that can be trusted as the basis for payroll — accurate in location, fair to field staff who aren't tied to a single outlet, and never needing a 'fix it directly in the database' when something goes wrong?"*

---

## 3. Architecture & System Integration

Online Attendance is not a single application — it is one data domain shared by three different systems, all served by the same Laravel backend and writing to the same MySQL database. Personal Account (PA) — that is, the Online Attendance feature in Personal App Staff, Project 02 — and HRIS don't call each other's APIs directly; they connect through the same tables: PA writes the reality on the ground, HRIS (built in this project) reads and corrects it.

### Data flow: PA Mobile → shared database → HRIS

```mermaid
flowchart TD
    A["1. PA Mobile<br/>Employee GPS check-in/out"] --> B["2. POST /api/v2/presensi/confirm<br/>Attendance confirmation endpoint"]
    B --> C["3. hrd_presensi_online<br/>Shared table — the heart of the PA ↔ HRIS integration"]
    C --> D["4. GET /api/v3/presensi<br/>HRIS reads the same rows"]
    D --> E["5. HRIS<br/>HR reviews, corrects, approves leave"]
```

### Table map & cross-system ownership

| Table | Written by | Read by | Purpose |
|---|---|---|---|
| `hrd_presensi_online` | PA (insert) | PA, HRIS (correction/void) | Final attendance record |
| `hrd_presensi_perbaikan` | PA (submit) | HRIS (decide) | Employee correction request → HR decision |
| `hrd_cuti` | HRIS (approve) | Outlet System (overlay) | Approved leave automatically locks schedule cells |
| `hrd_jadwal_shift` | Outlet System | HRIS, PA (upcoming) | Monthly shift plan per staff member |
| `sy_outlet` | HRIS (Outlet Settings) | PA (GPS validation), all | HR sets the geofence; PA uses it in real time |
| `hrd_presensi_auth` | PA (device TOFU) / HRIS | PA, HRIS | Device binding + field-staff status |

Because these three systems share the same database but have different auth models, an important part of my design was making sure each endpoint's contract reflects who may write what — PA can never directly change approve/void status; only HRIS can, and every change made through HRIS enters an audit trail whose history is also visible from the PA side (the "Sedang diperbaiki" label, meaning "Being corrected").

---

## 4. Discovery & Research

Before I started designing, the PM wrote out the Problem, Why Now, Who's Affected, Hard Constraints, and Out of Scope first, with an explicit rule: "§0 is the fence; I design freely inside it without needing to ask." This practice gives clarity on technical boundaries up front, so design exploration isn't wasted on options that would certainly be rejected.

As in my approach on the Raw Materials module, every screen was first verified against the actual production schema before being designed — keeping the design from assuming data that doesn't exist, and surfacing what could already be reused, including the existing employee PIN used for payslips, reused for attendance instead of building a new one.

Since there is no funnel analytics for a feature that doesn't exist yet, my research validation was to walk through the flow manually with three types of real users:

| Persona | What was tested | Findings that changed the design |
|---|---|---|
| Tech-savvy staff | Flow speed, tap count | Segment-aware screen — one button, not a menu |
| New employee | Onboarding, terminology | Skippable 3–4 screen walkthrough + permanent "?" button |
| Driver aged 50+ | Touch target size, contrast, panic when errors occur | Targets ≥48dp, WCAG AA contrast, a status strip that always explains |

The existing POS correction flow — Transaction Correction — became the direct reference for designing Attendance Correction: employees who know the right value, HR as gatekeeper, everything recorded in an audit trail that can't be edited.

---

## 5. Ideation & Design Exploration

### Explored — Single full-screen check-in form (abandoned)

Shows outlet selection, GPS status, check-in button, and check-out button all at once on a single screen, with buttons enabled/disabled depending on conditions. Technically possible, but employees (especially the 50+ driver persona) have to re-read the whole screen every time to know which button applies today.

### Chosen — Single-action, segment-aware screen

The app fetches today's status first, then shows exactly one relevant action button: Check In only, Check Out only, or "Selesai hari ini" ("Done for today") with no button at all.

### Two-phase flow — separating the cheap from the expensive

```mermaid
flowchart LR
    A["initiate — validate GPS/PIN/shift"] -->|"&lt;400ms"| B["open camera"]
    B --> C["confirm — upload selfie"]
    C -->|"&lt;1.5 s"| D(("done"))
```

The camera opens only after all the cheap validations pass — employees never take a wasted selfie because the PIN turned out to be wrong or the GPS wasn't yet within the radius.

---

## 6. Key Design Solutions

Four decisions that most shaped the attendance experience — each answering a specific need that emerged from discovery and the system architecture, not generic best practice.

### Design Decision 01 — Single-Action, Segment-Aware Screen

- **Challenge:** A single full-screen check-in form with many enabled/disabled buttons forces employees to re-read the whole screen every time to know which button applies today.
- **Decision:** The app fetches today's status first, then shows exactly one relevant action button — Check In only, Check Out only, or "Done for today" with no button at all (maximum 2 sessions/day for split shifts).
- **Design Rationale:** Called out explicitly in the spec as the single most beginner-friendly decision — and the most important to preserve in every subsequent iteration.

### Design Decision 02 — Status That Always Explains, Never Stays Silent

- **Challenge:** A disabled button with no explanation leaves employees confused about why they can't check in — especially when GPS or PIN validation fails.
- **Decision:** Every disabled button comes with a live, specific reason: "~14 m to go — the button turns on automatically", an illustrated screen with steps to Settings when location is permanently denied, and the message "Your account is currently locked. Contact your admin or HR for help" with a real contact name — not a generic message.
- **Design Rationale:** A status that explains turns an error from a dead end into a clear next step.

### Design Decision 03 — Role-Aware Anomaly Flagging, Not Blanket Blocking

- **Challenge:** A flat rule of "flag every check-out outside the location" would punish field staff for simply doing their jobs.
- **Decision:** Four flag reasons in priority order — `mock_location` (highest) → `remote_checkout` → `field_checkout` (low priority) → `time_gap`. Regular staff who check out outside the location must fill in a note; field staff (`IS_FIELD_STAFF`) get an optional note and low priority.
- **Design Rationale:** So that field staff's routine check-outs don't drown out the anomalies that genuinely need HR review.

### Design Decision 04 — Attendance Correction — A Pattern from Raw Materials, Reused Across Systems

- **Challenge:** A wrong check-in time could previously only be fixed through direct database edits — untracked, irreversible, and risky for payroll data.
- **Decision:** Employees submit a correction (wrong time, orphaned session, selfie replacement) from the PA app; a "Being corrected" status appears in their history; HR decides Approve or Reject from HRIS, with a mandatory reason for rejections. There is no cap on the number of requests — the audit trail is the safeguard, not access restriction.
- **Design Rationale:** Directly inherits the Transaction Correction philosophy from the Raw Materials module: employees who know the right value, admin as gatekeeper.

---

## 7. Validation & Iteration

Three important decisions changed after review — each touching on fairness, data accuracy, or honesty in impact reporting.

| Finding | Risk | Action / iteration |
|---|---|---|
| Client-side fake-GPS blocking | Blocking on the phone only hides offenders from audit — HR never learns who tried | Block removed; status sent to the server as-is as `FLAG_REASON`: `mock_location`, highest priority |
| Leave-type classification for the schedule overlay | Late Arrival/Special Note/Alpha (unexcused absence) types that get overlaid would mark working days as absent — a mistake that affects payroll | Explicit filter: only approved, full-day, advance-notice leave may overlay the grid |
| License cost savings claim | The potential figure was reported before check-out & production configuration were finished — at risk of being taken as a final commitment | Agreed to always call it "potential", not a projection, until all production gates are closed |

For accessibility, the definition of done applies across all screens: OS font scaling is respected, touch targets are ≥48dp, contrast meets WCAG AA, and color is never the only status signal.

---

## 8. Final UI & Design System

Three systems, three surfaces — designed hi-fi in Figma with frame names consistent with the spec IDs (e.g. `HRIS-02 Attendance Detail v1.0`) so developers can map screens directly to their API endpoints. Here are the five HRIS screens that are already live — the management side built in this project to manage data from Online Attendance (Project 02):

### HRIS Screen Gallery

**HRIS-01 · Attendance List ("Daftar Presensi") — All Records**
![HRIS-01 · Attendance List ("Daftar Presensi") — All Records — HRIS Chocoa Online Attendance](<../assets/Daftar Presensi.png>)
Filter by outlet/date/name; rows with system findings are flagged ("GPS Dipalsukan" = Spoofed GPS, "GPS Jauh dari Outlet" = GPS Far from Outlet, "Jeda Presensi Lama" = Long Attendance Gap)

**HRIS-01 · "Perlu Diperiksa" (Needs Review) Tab**
![HRIS-01 · "Perlu Diperiksa" (Needs Review) Tab — HRIS Chocoa Online Attendance](<../assets/Daftar Presensi-1.png>)
Shows only records that have system findings — the HR review queue

**HRIS-02 · Attendance Detail ("Detail Presensi")**
![HRIS-02 · Attendance Detail ("Detail Presensi") — HRIS Chocoa Online Attendance](<../assets/Detail Presensi.png>)
Selfie evidence, GPS distance & accuracy, per-session breakdown, actions "Batalkan Absensi" (Cancel Attendance) / "Konfirmasi Data Diperiksa" (Confirm Data Reviewed)

**HRIS-03/04 · Review Correction Request ("Tinjau Pengajuan Perbaikan")**
![HRIS-03/04 · Review Correction Request ("Tinjau Pengajuan Perbaikan") — HRIS Chocoa Online Attendance](<../assets/Antrean Perbaikan - Tinjau Perbaikan.png>)
Comparison of recorded data vs. what the employee requested, written reason, "Setujui"/"Tolak" (Approve/Reject)

**HRIS-06/07 · Outlet Settings ("Pengaturan Outlet")**
![HRIS-06/07 · Outlet Settings ("Pengaturan Outlet") — HRIS Chocoa Online Attendance](<../assets/Pengaturan Outlet.png>)
Coordinate point & attendance radius per outlet — used by PA for real-time GPS validation

### Full screen coverage across all three systems

The tables below complete the full screen coverage across all three systems — including Personal Account (Project 02) and the Outlet System, which is still in progress in Part C:

**Personal Account — Online Attendance (Project 02)**

| Screen | Function |
|---|---|
| Session gate + onboarding | Determines the single action shown; skippable 3–4 screen walkthrough |
| Outlet selection & proximity | Sorted by nearest distance; live real-time distance status strip |
| PIN + selfie | Show/hide PIN toggle; face-framing guide + blur detection |
| Remote check-out | Only for check-out outside the radius; note mandatory/optional depending on role |
| Summary & history | Daily & monthly work duration, "Being corrected" label |

**HRIS (web dashboard)**

| Screen | Function |
|---|---|
| HRIS-01 | Attendance list + "Flagged" tab, `mock_location` sorted first |
| HRIS-02 | Attendance detail — selfie, GPS, distance, change history |
| HRIS-03 / 04 | Attendance Correction queue & decisions |
| HRIS-06 / 07 | Outlet coordinate settings & field-staff status |
| HRIS-08 | Shift hours per outlet, with a "+1 day" hint for shifts crossing midnight |

**Outlet System (shift planner)**

| Screen | Function |
|---|---|
| Shift schedule grid | Staff × day matrix, P/S/C/Skt/I/L code dropdown per cell |
| Leave overlay | Cells covered by leave lock automatically + "from leave" hint |
| Replacement Board | Shifts left empty by leave are grouped into one compact row when >7 days |

---

## 9. Impact & Implementation Status

Status as of August 23, 2026 — phased: Part A is already in real use by employees, while Parts B & C are still in running sprints.

### Status per Track (153 SP total)

| Track | Progress | Notes |
|---|---:|---|
| Part A — PA (Project 02) | 100% | 77 SP · live |
| Part B — HRIS | 36% | 50 SP · sprint 1/3 |
| Part C — Outlet | 50% | 26 SP · sprint 1/2 |

**Target full completion:** 22 Sep 2026 (Part B)

Employees at 56+ outlets now check in/out via GPS + selfie from their own phones, including staff who previously couldn't record attendance at all. The segment-aware flow, 4-reason anomaly flagging, and 24-month selfie retention are running in production. Part B's success targets, set before the build: `mock_location` records reviewed within 1 business day, and attendance corrections requiring zero direct database edits.

> **Potential cost impact (reported as potential, not as a projection)**
>
> If this system fully replaces the BioFinger fingerprint machines, estimated license cost savings reach **±Rp16,500,000/year** across all units — a figure deliberately called potential until all production gates (Parts B & C) are complete, not a commitment that has been booked.

---

## 10. Reflection

**A design pattern proven worth reusing across products.** Attendance Correction wasn't designed from scratch — it directly inherits the Transaction Correction philosophy from Raw Materials: users who know the right value, admin as gatekeeper. The consistency of this mental model speeds up design while also making it easier to learn for staff who use both systems.

**Fairness must be designed, not assumed.** A flat rule of "flag every check-out outside the location" would punish field staff for doing their jobs. Tiered flagging based on role keeps the trust system honest without becoming punitive toward the wrong group.

**Hiding offenders is worse than flagging them.** Blocking fake GPS on the client side feels like a security feature, but it actually hides offenders from audit. Sending the signal to the server as-is and flagging it is the design lesson: visibility beats prevention when prevention only hides the signal.

**Say "potential", not "projection", until the gate is truly closed.** The claim of Rp16.5 million/year in savings circulated before check-out and production configuration were finished. Since then, the team has agreed to clearly separate what is live from what is still an assumption — a discipline I carry into the status reporting in this case study as well.
