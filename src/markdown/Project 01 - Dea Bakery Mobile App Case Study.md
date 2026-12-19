# Project 01 — A Digital Home for Dea Bakery's Reputation: Four Design Decisions and Their Evidence

**Project 01 · Mobile Order & Loyalty App — Dea Bakery**

A mobile order & loyalty app for a local bakery. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven.

|  |  |
|---|---|
| **Client** | Dea Bakery |
| **Category** | Mobile App, Loyalty System |
| **Role** | Product Designer |
| **Tools** | Figma |
| **Tags** | Product Strategy · Loyalty System · Digital Transformation · Mobile App · Food & Beverage |

---

## 1. Context

Dea Bakery built its reputation through walk-in customers, word of mouth, and WhatsApp broadcasts. It had no digital home: no transaction history, no formal loyalty system, and channels that each ran on their own.

The brief was broad: **build a mobile app that lets customers order bakery products.** I worked as Product Designer for 6 weeks (research and design), alongside 1 PM, 2 engineers, and 2 business stakeholders.

## 2. Problem

The channel audit showed three frictions. The fourth point is an assumption from benchmarking:

| Friction Point | Situation |
|---|---|
| **Hard-to-Trace Reputation** | Trust built through walk-ins and word of mouth leaves no digital trail — there's no history that customers or the business owner can refer back to. |
| **Loyalty Without a System** | Loyal customers are rewarded informally, with no incentives or progress they can see. |
| **Fragmented Channels** | Orders go through WhatsApp, promos live on social media, complaints require showing up in person — each need sits in a different channel. |
| **Rising Expectations (assumption)** | GrabFood and Tokopedia set a structured ordering standard. I assume customers compare Dea Bakery against it; this was not checked with them. |

**How might we** bring an organically trusted reputation into a structured digital system, without losing the personal trust that is its foundation?

## 3. How Decisions Were Made

Research combined competitive benchmarking (GrabFood, Tokopedia, Kopi Kenangan), an audit of walk-in, WhatsApp and social media, and stakeholder interviews with the bakery owner.

Evidence in this case study has four levels, and they do not carry the same weight:

| Level | What it means | Source here |
|---|---|---|
| **Stakeholder insight** | What the business says it needs | Interviews with the bakery owner |
| **Observed friction** | What is visible in how the channels work today | Audit of walk-in, WhatsApp, and social media |
| **Design hypothesis** | What I assume about customers, still untested | Inferred from the audit, interviews, and benchmarking |
| **Customer-validated insight** | Confirmed directly with customers | None yet. No customer interviews or testing were done |

### Reputation Channel Audit — Pre-App Conditions

| Aspect | Observed Before | Possible Effect (assumed) | Opportunity |
|---|---|---|---|
| 🧾 **Transaction History** | No structured records — orders were logged manually through WhatsApp chats | Customers and the owner may have nothing to refer back to when a question comes up | A digital order history with statuses that can be tracked at any time |
| 🏆 **Loyalty Program** | Loyalty was rewarded informally — no visible incentives or progress | Loyal customers may feel remembered only by the people, not by the business's system | Points, member ranks, and rewards that are visible in real time |
| 📞 **Contact Channels** | Scattered across walk-ins, WhatsApp broadcasts, and several different social accounts | Customers may have to remember which channel serves which need | One official app as a single point of entry |
| 📱 **Social Media Presence** | Active but running on its own, disconnected from the loyalty system and customer history | Reputation built on social media may not connect to the transaction experience | Social media links integrated into the app's account page |

### Design Hypotheses

From these sources I formed four hypotheses about customers. None has been tested with them yet.

**01 — Personal trust may need an equivalent form of digital proof** · *Digital Trust*
Trust built through walk-in interactions may not carry over to digital on its own. I expect customers to look for equivalent proof — transaction history, order status, something they can refer back to.

**02 — Loyalty may feel more real when it's visible, not just promised** · *Behavior Pattern*
I expect points and rank shown in real time on the main screen to convince more than a verbal promise like "you'll get a discount if you buy often" that customers cannot track.

**03 — Fragmented channels may add to customers' memory load** · *Mental Model*
I expect customers would rather not remember which route to take for what — order via WA, check Instagram for promos, show up in person to complain.

**04 — Social media may work best as an entry point, not the center of the system** · *Channel Architecture*
Social media may help reach new customers, but it isn't built to store history or loyalty data. It needs to connect to one core system rather than stand alone.

### Design Principles

Three principles were set at the start. A new idea had to pass all three:

**1 — Traceable Trust**
Every interaction — transactions, points, order status — must leave a trail that can be referred back to. My working assumption is that digital trust is built on proof, not verbal promises.

**2 — One Door for All Channels**
Customers shouldn't need to remember which route to take for what. Loyalty, transactions, and social media are unified in one app, not split by function.

**3 — Consistent from Walk-in to Digital**
The personal warmth that defines Dea Bakery offline must still be felt in the digital experience — through a personal greeting, transparency, and fast responses.

Each decision below labels its evidence by level. None of it is customer-validated or based on usage data.

## 4. Decision 1: Build a loyalty system, not only an ordering app

**The question:** The brief asked for ordering. What problem should the app solve?

| Option | Verdict | Why |
|---|---|---|
| Catalog-and-order app | Rejected | Sells products, but gives no proof of loyalty and no history. It moves the old problem onto a new platform. |
| Digital home for the reputation | **Chosen** | Ordering, plus visible loyalty, transaction history, and linked channels. |

**Evidence:**

- **Stakeholder insight:** Reputation and product quality are the business's strengths; they are not the gap the app has to fill.
- **Observed friction:** No channel records that reputation: no transaction history and no loyalty progress.
- **Design hypothesis:** Customers will value a visible, recorded relationship, not only a way to order.

**Final call:** Design five tabs around trust: Home, Menu, Points, Orders, and Account.

**Decided by:** Me, as Product Designer. I pushed back on the plain catalog-and-order direction.

**Status:** Live in early rollout.

## 5. Decision 2: Home opens with loyalty

**The question:** What should a returning customer see first?

| Option | Verdict | Why |
|---|---|---|
| Product catalog first | Rejected | Serves direct sales, but the relationship stays invisible. |
| Loyalty dashboard first | **Chosen** | Greeting, points balance, and scan-to-earn on the first screen. |

**Evidence:**

- **Observed friction:** Loyalty was rewarded informally, with no visible progress.
- **Design hypothesis:** Points and rank shown in real time will convince more than a verbal promise customers cannot track.

**Final call:** Open with the greeting, points balance, and scan button.

**Trade-off:** The product catalog is not on the first screen. Recognition comes before direct sales for customers who already came back.

**Decided by:** Me, as Product Designer.

**Status:** Live in early rollout.

![Home screen — Dea Bakery app](<../assets/Home V3.png>)

## 6. Decision 3: Show every order status, including cancelled

**The question:** Should order history show the orders that failed?

| Option | Verdict | Why |
|---|---|---|
| Only successful orders | Rejected | Looks tidy, but hides what happened and gives disputes nothing to refer to. |
| Full history with status | **Chosen** | In Progress, Completed, and Cancelled, with items and totals. |

**Evidence:**

- **Observed friction:** Orders were logged by hand in WhatsApp chats, with no structured record to refer to.
- **Design hypothesis:** A complete history, including cancellations, will help carry walk-in trust into digital.

**Final call:** The Orders tab (Belanja) keeps a complete history customers can revisit.

**Trade-off:** Failures are visible too. I am betting that honest status builds more trust than an interface that always looks perfect.

**Decided by:** Me, as Product Designer.

**Status:** Live in early rollout.

![Order history screen — Dea Bakery app](<../assets/Belanja.png>)

## 7. Decision 4: Social media is an entry point, not the center

**The question:** How should the app relate to social media that already works on its own?

| Option | Verdict | Why |
|---|---|---|
| Leave it separate | Rejected | The reputation built there stays disconnected from the transaction experience. |
| Make it the center | Rejected | Social platforms are not built to store history or loyalty data. |
| Link it from Account | **Chosen** | Instagram, TikTok, YouTube, and Facebook sit beside core services. |

**Evidence:**

- **Observed friction:** Social media was active but disconnected from loyalty and customer history.
- **Design hypothesis:** Social media works better as a way into one core system than as the center of it.

**Final call:** Put social media links on the Account page.

**Trade-off:** This leads from the app to social media. It does not yet bring social visitors into the app, and it does not change content strategy.

**Decided by:** Me, as Product Designer.

**Status:** Live in early rollout.

![Account screen — Dea Bakery app](<../assets/Akun.png>)

## 8. Rest of the App

![Menu & Product Detail screen — Dea Bakery app](<../assets/Product.png>)

![Points screen — Dea Bakery app](<../assets/Point - Hadiah.png>)

## 9. Proven and Not Yet Proven

The app is live in early rollout. Impact on trust, loyalty, and channel friction is projected, and can only be measured as adoption grows.

| Decision | Evidence so far | Customer-validated | Still to measure |
|---|---|---|---|
| Loyalty system | Stakeholder insight, observed friction | No | Returning customers who use the app again |
| Loyalty-first Home | Observed friction, design hypothesis | No | Scan-to-earn use per visit |
| Full order history | Observed friction, design hypothesis | No | Order disputes before and after |
| Social links | Observed friction, design hypothesis | No | Taps on social links |

## 10. Reflection

**The real decision was how, not whether.** The question was how an existing reputation survives the move to digital, not whether an app was needed.

**Honest status is a bet on trust.** Showing cancelled orders is meant to be part of the proof the app offers.

**Next time, test with customers before launch,** and record a baseline so projected impact can be checked.
