# Project 04 — Raw Materials Recording for Chocoa POS: Four Design Decisions and Their Proof

**Project 04 · Chocoa POS — Raw Materials Module**

Turning an empty placeholder page into an audited factory-to-outlet stock record. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven.

|  |  |
|---|---|
| **Role** | Product Designer & Assistant Project Manager |
| **Duration** | May 2026 — ongoing (target Sep 2026) |
| **Team** | PM/FE, Backend, Integration, Mobile, Ops Reviewer |
| **Product** | Chocoa POS — Raw Materials Module |

---

## 1. Context

Chocoa runs a central factory and a network of outlets that use dozens of raw materials every day. Chocoa POS is mature on the sales side, but the raw materials menu opened an empty page.

I own this module as Product Designer and Assistant Project Manager: information architecture, data-model UX, transaction flows, screen specifications, and cross-team validation.

## 2. Problem

Stock is estimated by hand, restocking is coordinated over WhatsApp, and a wrong entry has no formal correction path. Case data from June 2026 shows the size of the gap:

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

**How might we** give outlets an official way to record, correct, and account for raw materials, without adding steps that feel unnatural?

## 3. How Decisions Were Made

There was no prototype to test with outlets before the build. Decisions went through spec reviews with the PM/Frontend owner and backend, and the spec was overhauled twice before any code.

| Version | Date | What changed |
|---|---|---|
| v1.0 | May 21 | First draft: nine standalone tables, dual-unit model |
| v2.0 | May 22 | Rebuilt on existing production infrastructure |
| v3.0 | May 29 | Per-material units replace explicit conversion |

The proof is schema review, spec review, and case data. It is not user testing.

## 4. Decision 1: Reuse what already works in production

**The question:** Does raw materials need its own stock ledger?

| Option | Verdict | Why |
|---|---|---|
| Nine new tables and a custom ledger | Rejected | Duplicates working infrastructure, and existing reports would not see raw materials. |
| Build on existing logs and stock tables | **Chosen** | sy_logs, sy_logs_konversi, and pos_stok_outlet already have proven reporting views. |

**Proof (schema review):** Reviewing the live schema showed that production-grade logging already existed. This changed the draft from v1.0 to v2.0 in one day.

**Final call:** Drop the parallel ledger and inherit the existing audit trail and reports.

**Decided by:** Me, after reviewing the schema with the PM/Frontend owner.

**Status:** In the current spec.

## 5. Decision 2: One material, one code, many units

**The question:** How do outlets record a material that arrives in sacks but is used in grams?

| Option | Verdict | Why |
|---|---|---|
| One item per unit, plus conversion | Rejected | Duplicates items, and outlets must convert before recording usage. |
| Units defined on the material | **Chosen** | Outlets pick the unit they hold. Ratios convert in the background. |

**Proof (spec review):** Review of v2.0 found that explicit conversion was an extra admin chore: two steps for one intent. It was valid as a data model, but unnatural to use.

**Final call:** Every flow is Select Material, Select Unit, Enter Quantity. A live preview shows the ratio before a unit is saved.

**Trade-off:** A wrong ratio affects every transaction that uses it, so the preview has to catch it.

**Decided by:** Me, after spec review with PM/Frontend and backend.

**Status:** In v3.0. Screens not tested with outlets.

**Example: Wheat Flour**

| Unit | Ratio to base unit | Base? | Default? |
|---|---:|:---:|:---:|
| Gram | 1 | Yes | |
| Kg | 1,000 | | Yes |
| Sack (Karung) | 25,000 | | |

Outlet input `2 Sacks` → automatically stored as `50,000 Gram`. Outlets never touch a conversion screen — they simply pick the unit they physically hold.

## 6. Decision 3: Block stock that cannot physically happen

**The question:** Should the system let stock go below zero?

| Option | Verdict | Why |
|---|---|---|
| Allow it in every flow | Rejected | The v2.0 behavior. It records something physically impossible. |
| Warn after saving | Rejected | Documents bad data instead of preventing it. |
| Block before saving | **Chosen** | Lock the button, highlight the row, show the deficit. |

**Proof (spec review):** The gap was found in the v2.0 design, before it reached code.

**Final call:** Block at the two points where stock cannot go negative: Outgoing Items and Production.

**Trade-off:** An outlet with a wrong stock figure cannot record usage until the figure is corrected.

**Decided by:** Me, after spec review with PM/Frontend and backend.

**Status:** Outgoing Items designed. Production in progress.

## 7. Decision 4: A correction path with an owner

**The question:** Who fixes a wrong stock entry, and how is it traced?

| Option | Verdict | Why |
|---|---|---|
| Fix by hand and leave it | Rejected | No owner and no trail. A wrong entry can stay wrong forever. |
| Outlet reports, admin decides | **Chosen** | The outlet knows the right value, and the admin is the gatekeeper. |

**Proof (case data):** Stock corrections were the largest category in June 2026: 6 of 21 cases. This confirms the need.

**Final call:** Approve (reverse and apply), Void (reverse only), or Reject (no change). Every decision is logged.

**Decided by:** Me, as module owner.

**Status:** Specified. The module is not live yet.

This pattern was later reused for attendance corrections in Chocoa Online Attendance (Project 05).

## 8. Milestone 1 Screens

Milestone 1 design is complete: 5 of 5 stories. Recipe Management is also designed, and Production is in progress. Outlets see low and negative stock as icon and text, not color alone.

![Raw Materials Catalog](<../assets/[A] Bahan Baku.png>)

![Incoming Items](<../assets/[A] Item Masuk.png>)

![Outgoing Items](<../assets/[L] Item Keluar - Closed Table.png>)

![Stock Transfer](<../assets/[A] Transfer Stok.png>)

![Pre-Adjustment](<../assets/[L] Pre-Adjustment - V2.png>)

![Recipe Management](<../assets/[A] Aturan Konversi.png>)

## 9. Proven and Not Yet Proven

The module is not live in outlets, so no decision has been proven in use.

| Decision | Support so far | Still to measure |
|---|---|---|
| Reuse infrastructure | Schema review | Existing reports show raw materials correctly |
| Per-material units | Spec review | Unit entry errors by outlets |
| Block negative stock | Spec review | Blocked saves caused by wrong stock figures |
| Correction path | Case data | Share of stock corrections handled in the system |

**Target:** raw materials and stock cases were 7 of 21 (33%) in June 2026. Go-live needs an end-to-end smoke test and a small patch to one reporting view.

## 10. Reflection

**Do not build parallel infrastructure.** One schema review removed major complexity.

**Technically correct is not the same as natural to use.** The better model removed a step from the daily workflow.
