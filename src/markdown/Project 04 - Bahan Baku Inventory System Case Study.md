# Project 04 — Fixing the Raw Materials Recording System to Eliminate Stock Errors That Stay Wrong Forever

**Project 04 · Chocoa POS — Raw Materials Module (Ingredient Management)**

Designing the Raw Materials (Ingredient Management) module for Chocoa POS — Dea Bakery's back-office system — turning an empty placeholder page into a fully audited factory-to-outlet stock recording system. The design was overhauled twice in under two weeks before a single line of code was written.

| | |
|---|---|
| **Role** | Product Designer & Assistant Project Manager |
| **Duration** | May 2026 — ongoing (target Sep 2026) |
| **Team** | PM/FE, Backend, Integration, Mobile, Ops Reviewer |
| **Product** | Chocoa POS — Raw Materials Module |
| **Type** | Internal tool · Data Model UX |
| **Status** | Ongoing — Milestone 1 design complete, not yet live in outlets |

---

## TL;DR

- **Problem:** There is no raw materials recording system. Stock is estimated manually, restocking is coordinated over WhatsApp, and recording mistakes have no formal correction path.
- **Evidence:** 7 of 21 operational cases in June 2026 (**~33%**) were related to raw materials/stock.
- **Key decision:** Abandoned the dual-SKU model and the explicit "conversion" step in favor of a **per-material unit system** — removing one entire manual step from every outlet flow.
- **Main lesson:** Don't build parallel infrastructure when what already exists can be reused, and "technically correct" doesn't mean "natural to use."

---

## 1. Business Context

Chocoa operates a central factory and a network of outlets that consume dozens of raw materials — flour, sugar, cocoa powder, and more — every day. Chocoa POS is already mature on the sales side: product stock cards, the general ledger, and reports all work well. But **there is no equivalent module for raw materials**. The navigation menu already exists — it just opens an empty placeholder page.

I own this module end-to-end as a Product Designer and Assistant Project Manager: information architecture, data-model UX, transaction flows, screen specifications, and cross-team validation with both backend and frontend engineering.

---

## 2. Problem

There is no raw materials recording system at all:

- Stock levels are estimated **manually**.
- Restocking is coordinated over **WhatsApp**.
- Usage-recording mistakes **have no formal correction path** — a wrong entry stays wrong forever.

Real operational case data from June 2026 makes the cost of this gap concrete.

### Operational Case Log — June 2026 (21 cases, real field data)

| Case category | Count | % | Raw materials/stock related |
|---|---:|---:|:---:|
| Stock corrections | 6 | 29% | ● |
| Points / member corrections | 4 | 19% | |
| Ledger corrections | 3 | 14% | |
| Receivables / ledger corrections | 2 | 10% | |
| Access / printer / settings | 2 | 10% | |
| Item conversion | 1 | 5% | ● |
| OVE vs policy | 1 | 5% | |
| New item input | 1 | 5% | |
| Voucher addition | 1 | 5% | |

Raw-material/stock-related cases (●) total **7 of 21 (33%)** of the monthly case load — the gap this module aims to close.

### How Might We

> How might we give outlets an official way to record, correct, and account for raw materials — without burdening them with extra work steps that feel unnatural to how they work day to day?

---

## 3. Discovery

This is internal tooling, not a consumer product, so discovery rested on three sources rather than formal user interviews:

1. **A technical review** of the production schema.
2. **The operational case log** (above).
3. **Three rounds of cross-functional spec review** — because there was no interactive prototype to test with outlets before the build, each round produced a completely overhauled spec.

### Turning point: the schema review

The first draft (v1.0) proposed nine standalone tables, including a custom `stock_ledger`. Reviewing the live production schema together with the PM/Frontend owner showed that Chocoa **already had** production-grade logging — `sy_logs`, `sy_logs_konversi`, and `pos_stok_outlet` — with reporting views already proven in production.

Building a parallel ledger would duplicate infrastructure that already works well and leave every report that relies on those views blind to raw materials data.

### Spec Review History

| Version | Date | What changed | Why |
|---|---|---|---|
| v1.0 | May 21 | Initial draft — 9 standalone tables, dual-unit model per material | Baseline proposal |
| v2.0 | May 22 | Full refactor — builds on top of the existing production infrastructure instead of a custom ledger | Avoids duplicating an audit trail that already works in production |
| v3.0 | May 29 | Per-material unit system replaces explicit conversion rules | The explicit "conversion" step felt like an extra admin chore that is unnatural for outlets |

---

## 4. Ideation & Unit Model

The biggest open question was not about the ledger — it was **how outlets record materials that arrive in one unit (sacks) but are used in another (grams)**. Two approaches were explored.

### Explored — Dual-SKU Model (v1.0/v2.0, abandoned)

Every unit variant of a material becomes a separate item — "Tea (Box)" and "Tea (Pouch)" as two different codes, linked through a conversion rule. Technically valid, but:

- it duplicates items for every material used in more than one unit, and
- it forces outlets through an explicit "conversion" step before they can record usage.

### Chosen — Per-item unit system with implicit ratios (v3.0)

One material = one code. The material itself defines the list of units that apply to it, each with a ratio to its base unit. This removes one entire manual step from every flow — Incoming Items ("Item Masuk"), Outgoing Items ("Item Keluar"), and Production ("Produksi") follow the same pattern:

> **Select Material → Select Unit → Enter Quantity**

### Example: Wheat Flour

| Unit | Ratio to base unit | Base? | Default? |
|---|---:|:---:|:---:|
| Gram | 1 | Yes | |
| Kg | 1,000 | | Yes |
| Sack (Karung) | 25,000 | | |

Outlet input `2 Sacks` → automatically stored as `50,000 Gram`. Outlets never touch a conversion screen — they simply pick the unit they physically hold.

---

## 5. Key Design Solutions

The four most defining decisions — each traceable directly to a specific gap that surfaced during discovery, not generic best practice.

### Design Decision 01 — Unit Management with Live Ratio Preview

- **Challenge:** Conversion formula errors (for example, a miscalculated ratio) already showed up in the June case log — a single typo in a ratio can silently corrupt every transaction built on top of it.
- **Decision:** A two-panel screen: the list of materials on the left, the selected material's unit table on the right. When adding a new unit, the system shows a live preview — "1 Sack = 50,000 Gram" — before saving.
- **Rationale:** Catching a ratio error at the point of input is clearly far cheaper than catching it after stock has moved through dozens of transactions.

### Design Decision 02 — Negative-Stock Guardrails at Critical Points

- **Challenge:** The v2.0 design allowed negative stock in every flow, which meant the system could record something physically impossible.
- **Decision:** v3.0 blocks the save action at the two points where stock physically cannot go negative — **Outgoing Items** and **Production**. If a deduction would push any material below zero, the confirm button is locked and the offending row is highlighted along with the deficit details.
- **Rationale:** A guardrail placed before a transaction is saved prevents bad data; a warning after the fact merely documents it.

### Design Decision 03 — Multi-Recipe Production with a Combined Confirmation Panel

- **Challenge:** Outlets run several recipes per shift. Running them one by one means no visibility into whether ingredient stock is enough for the full day's production plan.
- **Decision:** Outlets can queue several recipes at once. The system consolidates all ingredient deductions across recipes into a single preview table — identical ingredients are summed automatically — with the **"SISA STOK"** (remaining stock) column shown in green (safe) or yellow (running low) before confirmation.
- **Rationale:** Answers the most common question outlets ask at the start of a shift — "do we have enough ingredients for today?" — right on one screen, rather than implied across several separate screens.

### Design Decision 04 — Transaction Correction: A Formal, Auditable Correction Path

- **Challenge:** The direct answer to the core problem: there was no correction mechanism, so a wrong stock entry stayed wrong forever.
- **Decision:** The outlet — the party who actually knows the correct value — reports what was recorded and what it should have been. The admin then acts as gatekeeper:
  - **Approve** — reverse + apply the correction
  - **Delete/Void** — reverse only
  - **Reject** — no change

  Every decision leaves a traceable log.
- **Rationale:** Replaces the recurring pattern in the case log of "fixed manually, then left alone" with a formal path that has an owner and an audit trail.

```mermaid
flowchart LR
    A[Outlet finds a wrong entry] --> B[Submit Correction<br/>recorded vs. should be]
    B --> C{Admin review}
    C -->|Approve| D[Reverse old entry<br/>+ apply correction]
    C -->|Delete / Void| E[Reverse entry only]
    C -->|Reject| F[No change]
    D --> G[(Audit log)]
    E --> G
    F --> G
```

---

## 6. Cross-Functional Validation

Without a prototype that could be tested with users, validation happened through spec review cycles with the PM/Frontend owner and the backend team.

| Finding | Problem | Action |
|---|---|---|
| Dual-SKU model (v1.0/v2.0) | Creates duplicate items for every material used in multiple units; outlets must explicitly "convert" before recording usage | Replaced by a per-item unit system (v3.0) — one code, many units, automatic conversion |
| The explicit conversion step felt like an extra admin chore | Outlets had to understand "opening a sack" as a transaction separate from "using the material" — two steps for a single intent | Conversion screen removed entirely; every transaction screen now accepts input directly in any defined unit |

---

## 7. Final UI & Design System

Five core screens share a single interaction pattern — *Select Material → Select Unit → Enter Quantity* — so staff only need to learn one pattern for all flows.

| Screen | For | UI Pattern | Status |
|---|---|---|---|
| Unit Management ("Manajemen Satuan") | Admin | Dual panel + live ratio preview ("1 Sack = 50,000 Gram") | ✅ Done |
| Incoming Items ("Item Masuk") | Outlet | Multi-row batch form, unit chips per material | ✅ Done |
| Outgoing Items ("Item Keluar") | Outlet | Batch form + negative-stock guardrail, problem rows highlighted in red | ✅ Done |
| Stock Transfer ("Transfer Stok") | All Role | Material shipments between outlets, same status flow as Incoming Items ("Diproses" / "Perbaikan" / "Disetujui" — Processing / Correction / Approved) | ✅ Done |
| Pre-Adjustment | Leader | Approval queue for stock adjustments — Leader reviews and approves before the correction is applied | ✅ Done |
| Recipe Management ("Manajemen Resep") | Admin | List of dough recipes with "Sekali Pembuatan" (per production run) as the output descriptor ("1 Batch", "1 Loyang" (1 baking tray), "1 Kg") | ✅ Done |
| Production ("Produksi") | Outlet | Multi-recipe queue + combined confirmation panel, color-coded remaining stock | 🔄 In Progress |

### Screen Gallery

**Raw Materials Catalog ("Bahan Baku") — Admin**
![Raw Materials Catalog ("Bahan Baku") — Admin](<../assets/[A] Bahan Baku.png>)
Master data for the factory's raw materials: item code, unit, price per unit, current stock, active/inactive status. The second tab on this page holds Unit Management.

**Incoming Items ("Item Masuk") — Factory Admin Review**
![Incoming Items ("Item Masuk") — Factory Admin Review](<../assets/[A] Item Masuk.png>)
The hub for receiving and evaluating Incoming Items submissions from outlet Leaders, with statuses "Diproses" / "Perbaikan" / "Disetujui" / "Ditolak" (Processing / Correction / Approved / Rejected).

**Outgoing Items ("Item Keluar") — Daily History (Leader)**
![Outgoing Items ("Item Keluar") — Daily History (Leader)](<../assets/[L] Item Keluar - Closed Table.png>)
Leaders record and review the daily outgoing-items history per transaction, including who recorded it and the total materials.

**Stock Transfer ("Transfer Stok") — Shipments Between Outlets**
![Stock Transfer ("Transfer Stok") — Shipments Between Outlets](<../assets/[A] Transfer Stok.png>)
Shipments of raw materials from one outlet to another, using the same status flow as Incoming Items.

**Pre-Adjustment — Recording Stock Discrepancies (Leader)**
![Pre-Adjustment — Recording Stock Discrepancies (Leader)](<../assets/[L] Pre-Adjustment - V2.png>)
Leaders record the discrepancy between physical stock and the system record per material — the main stock is not changed until an Admin approves.

**Recipe Management ("Manajemen Resep") — Material Conversion (Admin)**
![Recipe Management ("Manajemen Resep") — Material Conversion (Admin)](<../assets/[A] Aturan Konversi.png>)
List of dough recipes with a dough code and "Sekali Pembuatan" (per production run) as the output descriptor ("1 Batch", "1 Loyang" (1 baking tray), "1 Kg").

### Design system

Built on **DaisyUI** with a custom brand theme `dea` (26 color tokens mapped), **Inter** for UI text and **JetBrains Mono** for stock numbers and transaction codes so they are easy to scan. All copy is in Bahasa Indonesia with the date format `DD MMM YYYY`, and every low/negative stock warning always pairs an icon and text with color — never relying on color alone.

---

## 8. Impact & Design Progress

This module is **not yet live in outlets** — this section reports real progress in flight, not post-release results.

### Design Progress (as of September 2026)

**Milestone 1: 5/5** — Milestone 1 design stories complete: Unit Management, Incoming Items, Outgoing Items, Stock Transfer, Pre-Adjustment.

### Target Operational Impact

| Metric | Meaning |
|---|---|
| **~33%** | Of the monthly operational case load (7 of 21) targeted by this module |
| **13 phases** | Full rollout plan — 57 tasks, 8–12 weeks post-foundation |
| **1 gate** | Mandatory end-to-end smoke test + a two-line patch to the view before go-live |

---

## 9. Reflection

**Don't build parallel infrastructure when what already exists can be reused.** The first draft spent real effort designing nine custom tables before a single round of schema review revealed what the system already had. One review round saved major complexity and let this new module automatically inherit the audit trail and reporting the team already trusts.

**"Technically correct" doesn't mean "natural to use."** The dual-SKU model with explicit conversion (v2.0) was valid as a data model, but it forced outlets through a step that doesn't reflect how they think about physical stock. Moving to a per-item unit system wasn't about adding a feature — it was about removing an entire step from their daily workflow.
