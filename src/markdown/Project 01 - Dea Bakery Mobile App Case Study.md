# Project 01 — A Digital Home for Dea Bakery's Reputation: Four Design Decisions and Their Proof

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

The channel audit found four friction points:

| Friction Point | Situation |
|---|---|
| **Hard-to-Trace Reputation** | Trust built through walk-ins and word of mouth leaves no digital trail — there's no history that customers or the business owner can refer back to. |
| **Loyalty Without a System** | Loyal customers are rewarded informally, but there are no incentives or progress that are actually visible — loyalty feels one-way. |
| **Fragmented Channels** | Orders go through WhatsApp, promos live on social media, complaints require showing up in person — customers have to remember which channel to use for which need. |
| **Expectations Have Shifted** | Customers compare the experience with GrabFood, Shopee Food, and Tokopedia. Their tolerance for an unstructured experience has been calibrated high. |

**How might we** bring an organically trusted reputation into a structured digital system, without losing the personal trust that is its foundation?

## 3. How Decisions Were Made

Research combined competitive benchmarking (GrabFood, Tokopedia, Kopi Kenangan), an audit of walk-in, WhatsApp and social media, and stakeholder interviews with the bakery owner.

### Reputation Channel Audit — Pre-App Conditions

| Aspect | Before | Impact on Perception | Opportunity |
|---|---|---|---|
| 🧾 **Transaction History** | No structured records — orders were logged manually through WhatsApp chats | Neither customers nor the owner had proof of a transaction they could refer back to | A digital order history with statuses that can be tracked at any time |
| 🏆 **Loyalty Program** | Loyalty was rewarded informally — no visible incentives or progress | Loyal customers didn't feel "remembered" by the system, only by the people | Points, member ranks, and rewards that are visible in real time |
| 📞 **Contact Channels** | Scattered across walk-ins, WhatsApp broadcasts, and several different social accounts | Customers had to remember which channel to use for which need — a small, recurring friction | One official app as a single point of entry |
| 📱 **Social Media Presence** | Active but running on its own, disconnected from the loyalty system and customer history | The reputation built on social media wasn't tied to the real transaction experience | Social media links integrated into the app's account page |

### Key Insights

**01 — Personal trust needs an equivalent form of digital proof** · *Digital Trust*
The trust once built through walk-in interactions doesn't automatically carry over to digital. Customers look for equivalent proof — transaction history, order status, something they can refer back to.

**02 — Loyalty feels real when it's visible, not just promised** · *Behavior Pattern*
Points and rank displayed in real time on the main screen are far more convincing than a verbal promise like "you'll get a discount if you buy often" that customers struggle to track themselves.

**03 — Fragmented channels add to customers' memory load** · *Mental Model*
Customers don't want to remember which route to take for what — order via WA, check Instagram for promos, show up in person to complain. Every additional channel is additional friction.

**04 — Social media still matters — but as an entry point, not the center of the system** · *Channel Architecture*
Social media is effective for reaching new customers, but it isn't built to store history or loyalty data. It needs to connect to one core system rather than stand alone.

### Design Principles

Three principles were set at the start. A new idea had to pass all three:

**1 — Traceable Trust**
Every interaction — transactions, points, order status — must leave a trail that can be referred back to. Digital trust is built on proof, not verbal promises.

**2 — One Door for All Channels**
Customers shouldn't need to remember which route to take for what. Loyalty, transactions, and social media are unified in one app, not split by function.

**3 — Consistent from Walk-in to Digital**
The personal warmth that defines Dea Bakery offline must still be felt in the digital experience — through a personal greeting, transparency, and fast responses.

The proof behind each decision comes from this research. It is not usage data or customer testing.

## 4. Decision 1: Build a loyalty system, not only an ordering app

**The question:** The brief asked for ordering. What problem should the app solve?

| Option | Verdict | Why |
|---|---|---|
| Catalog-and-order app | Rejected | Sells products, but gives no proof of loyalty and no history. It moves the old problem onto a new platform. |
| Digital home for the reputation | **Chosen** | Ordering, plus visible loyalty, transaction history, and linked channels. |

**Proof (stakeholder interviews and channel audit):** Discovery showed the business was not lacking reputation or product quality. It lacked a system that makes the reputation visible and recorded.

**Final call:** Design five tabs around trust: Home, Menu, Points, Orders, and Account.

**Decided by:** Me, as Product Designer. I pushed back on the plain catalog-and-order direction.

**Status:** Live in early rollout.

## 5. Decision 2: Home opens with loyalty

**The question:** What should a returning customer see first?

| Option | Verdict | Why |
|---|---|---|
| Product catalog first | Rejected | Serves direct sales, but the relationship stays invisible. |
| Loyalty dashboard first | **Chosen** | Greeting, points balance, and scan-to-earn on the first screen. |

**Proof (research insight):** Loyalty feels real when it is visible. Points and rank shown in real time convince more than a verbal promise that customers cannot track.

**Final call:** Open with the greeting, points balance, and scan button.

**Trade-off:** The product catalog is not on the first screen. Recognition comes before direct sales for customers who already came back.

**Decided by:** Me, as Product Designer.

**Status:** Live in early rollout.

![Home screen — Dea Bakery app](<../assets/Home V3.png>)

## 6. Decision 3: Show every order status, including cancelled

**The question:** Should order history show the orders that failed?

| Option | Verdict | Why |
|---|---|---|
| Only successful orders | Rejected | Looks tidy, but hides what happened and leaves disputes unresolved. |
| Full history with status | **Chosen** | In Progress, Completed, and Cancelled, with items and totals. |

**Proof (channel audit and research insight):** Orders were logged by hand in WhatsApp chats, so neither side had proof to refer to. Trust from walk-ins does not carry over without equivalent digital proof.

**Final call:** The Orders tab (Belanja) keeps a complete history customers can revisit.

**Trade-off:** Failures are visible too. Honest status builds more trust than an interface that always looks perfect.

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

**Proof (channel audit and research insight):** Social media was active but disconnected. It is effective for reaching new customers, and needs to connect to one core system.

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

| Decision | Support so far | Still to measure |
|---|---|---|
| Loyalty system | Owner interviews, channel audit | Returning customers who use the app again |
| Loyalty-first Home | Research insight | Scan-to-earn use per visit |
| Full order history | Channel audit, research insight | Order disputes before and after |
| Social links | Channel audit, research insight | Taps on social links |

## 10. Reflection

**The real decision was how, not whether.** The question was how an existing reputation survives the move to digital, not whether an app was needed.

**Honest status earns trust.** Showing cancelled orders is part of the proof the app offers.

**Next time, test with customers before launch,** and record a baseline so projected impact can be checked.
