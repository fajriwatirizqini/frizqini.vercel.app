import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
import { SimpleTable, Decision, Screen } from "@/components/CaseStudy";
import screenHome from "@/assets/Home V3.png";
import screenMenu from "@/assets/Product.png";
import screenPoin from "@/assets/Point - Hadiah.png";
import screenBelanja from "@/assets/Belanja.png";
import screenAkun from "@/assets/Akun.png";

// ─── Inline UX Artifact Components ──────────────────────────────────────────

const ChannelAuditTable = () => (
  <div className="rounded-xl border border-border overflow-hidden text-sm">
    <div className="bg-secondary px-4 py-2.5 flex items-center gap-2">
      <span className="font-display font-semibold text-foreground text-xs tracking-widest uppercase">
        Reputation Channel Audit — Pre-App Conditions
      </span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-card">
            {["Aspect", "Before", "Impact on Perception", "Opportunity"].map((h) => (
              <th key={h} className="px-4 py-2.5 font-display font-semibold text-xs text-foreground whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {[
            {
              aspect: "🧾 Transaction History",
              before: "No structured records — orders were logged manually through WhatsApp chats",
              impact: "Neither customers nor the owner had proof of a transaction they could refer back to",
              opp: "A digital order history with statuses that can be tracked at any time",
            },
            {
              aspect: "🏆 Loyalty Program",
              before: "Loyalty was rewarded informally — no visible incentives or progress",
              impact: "Loyal customers didn't feel 'remembered' by the system, only by the people",
              opp: "Points, member ranks, and rewards that are visible in real time",
            },
            {
              aspect: "📞 Contact Channels",
              before: "Scattered across walk-ins, WhatsApp broadcasts, and several different social accounts",
              impact: "Customers had to remember which channel to use for which need — a small, recurring friction",
              opp: "One official app as a single point of entry",
            },
            {
              aspect: "📱 Social Media Presence",
              before: "Active but running on its own, disconnected from the loyalty system and customer history",
              impact: "The reputation built on social media wasn't tied to the real transaction experience",
              opp: "Social media links integrated into the app's account page",
            },
          ].map((row) => (
            <tr key={row.aspect} className="hover:bg-card/60 transition-colors">
              <td className="px-4 py-3 font-display font-medium text-foreground whitespace-nowrap">{row.aspect}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.before}</td>
              <td className="px-4 py-3 text-red-400/80">{row.impact}</td>
              <td className="px-4 py-3 text-accent">{row.opp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ResearchInsights = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      {
        num: "01",
        title: "Personal trust needs an equivalent form of digital proof",
        body: "The trust once built through walk-in interactions doesn't automatically carry over to digital. Customers look for equivalent proof — transaction history, order status, something they can refer back to.",
        tag: "Digital Trust",
      },
      {
        num: "02",
        title: "Loyalty feels real when it's visible, not just promised",
        body: "Points and rank displayed in real time on the main screen are far more convincing than a verbal promise like 'you'll get a discount if you buy often' that customers struggle to track themselves.",
        tag: "Behavior Pattern",
      },
      {
        num: "03",
        title: "Fragmented channels add to customers' memory load",
        body: "Customers don't want to remember which route to take for what — order via WA, check Instagram for promos, show up in person to complain. Every additional channel is additional friction.",
        tag: "Mental Model",
      },
      {
        num: "04",
        title: "Social media still matters — but as an entry point, not the center of the system",
        body: "Social media is effective for reaching new customers, but it isn't built to store history or loyalty data. It needs to connect to one core system rather than stand alone.",
        tag: "Channel Architecture",
      },
    ].map((insight) => (
      <div key={insight.num} className="bg-card rounded-xl p-5 border border-border space-y-2">
        <div className="flex items-start justify-between gap-2">
          <span className="font-display font-bold text-3xl text-accent/20 leading-none">{insight.num}</span>
          <span className="text-xs font-display font-medium tracking-wide px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
            {insight.tag}
          </span>
        </div>
        <p className="font-display font-semibold text-sm text-foreground">{insight.title}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{insight.body}</p>
      </div>
    ))}
  </div>
);

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="font-display font-semibold text-base text-foreground pt-4">{children}</h4>
);

const FrictionCards = () => (
  <div className="space-y-3">
    {[
      {
        title: "Hard-to-Trace Reputation",
        body: "Trust built through walk-ins and word of mouth leaves no digital trail — there's no history that customers or the business owner can refer back to.",
      },
      {
        title: "Loyalty Without a System",
        body: "Loyal customers are rewarded informally, but there are no incentives or progress that are actually visible — loyalty feels one-way.",
      },
      {
        title: "Fragmented Channels",
        body: "Orders go through WhatsApp, promos live on social media, complaints require showing up in person — customers have to remember which channel to use for which need.",
      },
      {
        title: "Expectations Have Shifted",
        body: "Customers compare the experience with GrabFood, Shopee Food, and Tokopedia. Their tolerance for an unstructured experience has been calibrated high.",
      },
    ].map((item) => (
      <div key={item.title} className="bg-card rounded-xl p-4 border border-border">
        <p className="font-display font-semibold text-sm text-foreground mb-1">{item.title}</p>
        <p className="text-sm text-muted-foreground">{item.body}</p>
      </div>
    ))}
  </div>
);

const DesignPrinciples = () => (
  <div className="space-y-4">
    {[
      {
        num: "1",
        title: "Traceable Trust",
        body: "Every interaction — transactions, points, order status — must leave a trail that can be referred back to. Digital trust is built on proof, not verbal promises.",
      },
      {
        num: "2",
        title: "One Door for All Channels",
        body: "Customers shouldn't need to remember which route to take for what. Loyalty, transactions, and social media are unified in one app, not split by function.",
      },
      {
        num: "3",
        title: "Consistent from Walk-in to Digital",
        body: "The personal warmth that defines Dea Bakery offline must still be felt in the digital experience — through a personal greeting, transparency, and fast responses.",
      },
    ].map((p) => (
      <div key={p.num} className="flex gap-4 bg-card rounded-xl p-5 border border-border">
        <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
          <span className="font-display font-bold text-xs text-accent">{p.num}</span>
        </div>
        <div>
          <p className="font-display font-semibold text-sm text-foreground mb-1">{p.title}</p>
          <p className="text-sm text-muted-foreground">{p.body}</p>
        </div>
      </div>
    ))}
  </div>
);

// ─── Page Component ──────────────────────────────────────────────────────────

const ProjectDeaBakery = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-20">
        <ProjectHeader
          projectNumber="Project 01"
          title="A Digital Home for Dea Bakery's Reputation: Four Design Decisions and Their Proof"
          subtitle="A mobile order & loyalty app for a local bakery. This case study shows what I chose, what I rejected, what supports each call, and what is still unproven."
          tags={["Product Strategy", "Loyalty System", "Digital Transformation", "Mobile App", "Food & Beverage"]}
        />

        <MetaRow
          items={[
            { label: "Client", value: "Dea Bakery" },
            { label: "Category", value: "Mobile App, Loyalty System" },
            { label: "Role", value: "Product Designer" },
            { label: "Tools", value: "Figma" },
          ]}
        />

        <SectionBlock label="01 — Context" title="Giving an organically trusted reputation a digital home." index={0}>
          <p>
            Dea Bakery built its reputation through walk-in customers, word of mouth, and WhatsApp broadcasts. It
            had no digital home: no transaction history, no formal loyalty system, and channels that each ran on
            their own.
          </p>
          <p>
            The brief was broad: <strong>build a mobile app that lets customers order bakery products.</strong> I
            worked as Product Designer for 6 weeks (research and design), alongside 1 PM, 2 engineers, and 2
            business stakeholders.
          </p>
        </SectionBlock>

        <SectionBlock label="02 — Problem" index={1}>
          <p>The channel audit found four friction points:</p>
          <FrictionCards />
          <p>
            <strong className="text-foreground">How might we</strong> bring an organically trusted reputation into
            a structured digital system, without losing the personal trust that is its foundation?
          </p>
        </SectionBlock>

        <SectionBlock label="03 — How Decisions Were Made" index={2}>
          <p>
            Research combined competitive benchmarking (GrabFood, Tokopedia, Kopi Kenangan), an audit of walk-in,
            WhatsApp and social media, and stakeholder interviews with the bakery owner.
          </p>
          <ChannelAuditTable />
          <p>It produced four insights:</p>
          <ResearchInsights />
          <p>Three principles were set at the start. A new idea had to pass all three:</p>
          <DesignPrinciples />
          <p>The proof behind each decision comes from this research. It is not usage data or customer testing.</p>
        </SectionBlock>

        <SectionBlock label="04 — Decision 1" title="Build a loyalty system, not only an ordering app" index={3}>
          <Decision
            question="The brief asked for ordering. What problem should the app solve?"
            options={[
              { name: "Catalog-and-order app", why: "Sells products, but gives no proof of loyalty and no history. It moves the old problem onto a new platform." },
              { name: "Digital home for the reputation", why: "Ordering, plus visible loyalty, transaction history, and linked channels.", chosen: true },
            ]}
            proof={{
              type: "Stakeholder interviews and channel audit",
              text: "Discovery showed the business was not lacking reputation or product quality. It lacked a system that makes the reputation visible and recorded.",
            }}
            call="Design five tabs around trust: Home, Menu, Points, Orders, and Account."
            owner="Me, as Product Designer. I pushed back on the plain catalog-and-order direction."
            status="Live in early rollout."
          />
        </SectionBlock>

        <SectionBlock label="05 — Decision 2" title="Home opens with loyalty" index={4}>
          <Decision
            question="What should a returning customer see first?"
            options={[
              { name: "Product catalog first", why: "Serves direct sales, but the relationship stays invisible." },
              { name: "Loyalty dashboard first", why: "Greeting, points balance, and scan-to-earn on the first screen.", chosen: true },
            ]}
            proof={{
              type: "Research insight",
              text: "Loyalty feels real when it is visible. Points and rank shown in real time convince more than a verbal promise that customers cannot track.",
            }}
            call="Open with the greeting, points balance, and scan button."
            tradeoff="The product catalog is not on the first screen. Recognition comes before direct sales for customers who already came back."
            owner="Me, as Product Designer."
            status="Live in early rollout."
          />
          <Screen narrow src={screenHome} label="Home" desc="Promo banner, then greeting with points and the scan button." alt="Home screen — Dea Bakery app" />
        </SectionBlock>

        <SectionBlock label="06 — Decision 3" title="Show every order status, including cancelled" index={5}>
          <Decision
            question="Should order history show the orders that failed?"
            options={[
              { name: "Only successful orders", why: "Looks tidy, but hides what happened and leaves disputes unresolved." },
              { name: "Full history with status", why: "In Progress, Completed, and Cancelled, with items and totals.", chosen: true },
            ]}
            proof={{
              type: "Channel audit and research insight",
              text: "Orders were logged by hand in WhatsApp chats, so neither side had proof to refer to. Trust from walk-ins does not carry over without equivalent digital proof.",
            }}
            call="The Orders tab (Belanja) keeps a complete history customers can revisit."
            tradeoff="Failures are visible too. Honest status builds more trust than an interface that always looks perfect."
            owner="Me, as Product Designer."
            status="Live in early rollout."
          />
          <Screen narrow src={screenBelanja} label="Order History" desc="Each order carries its status: Proses, Berhasil, or Batal." alt="Order history screen — Dea Bakery app" />
        </SectionBlock>

        <SectionBlock label="07 — Decision 4" title="Social media is an entry point, not the center" index={6}>
          <Decision
            question="How should the app relate to social media that already works on its own?"
            options={[
              { name: "Leave it separate", why: "The reputation built there stays disconnected from the transaction experience." },
              { name: "Make it the center", why: "Social platforms are not built to store history or loyalty data." },
              { name: "Link it from Account", why: "Instagram, TikTok, YouTube, and Facebook sit beside core services.", chosen: true },
            ]}
            proof={{
              type: "Channel audit and research insight",
              text: "Social media was active but disconnected. It is effective for reaching new customers, and needs to connect to one core system.",
            }}
            call="Put social media links on the Account page."
            tradeoff="This leads from the app to social media. It does not yet bring social visitors into the app, and it does not change content strategy."
            owner="Me, as Product Designer."
            status="Live in early rollout."
          />
          <Screen narrow src={screenAkun} label="Account" desc="Social media links beside saved addresses and help center." alt="Account screen — Dea Bakery app" />
        </SectionBlock>

        <SectionBlock label="08 — Rest of the App" index={7}>
          <div className="grid grid-cols-2 gap-4">
            <Screen src={screenMenu} label="Menu & Product Detail" desc="Category catalog, variants, and streamlined checkout." alt="Menu and product detail screen — Dea Bakery app" />
            <Screen src={screenPoin} label="Points" desc="Member rank, member code, progress, and referral." alt="Points screen — Dea Bakery app" />
          </div>
        </SectionBlock>

        <SectionBlock label="09 — Proven and Not Yet Proven" index={8}>
          <p>
            The app is live in early rollout. Impact on trust, loyalty, and channel friction is projected, and can
            only be measured as adoption grows.
          </p>
          <SimpleTable
            headers={["Decision", "Support so far", "Still to measure"]}
            rows={[
              ["Loyalty system", "Owner interviews, channel audit", "Returning customers who use the app again"],
              ["Loyalty-first Home", "Research insight", "Scan-to-earn use per visit"],
              ["Full order history", "Channel audit, research insight", "Order disputes before and after"],
              ["Social links", "Channel audit, research insight", "Taps on social links"],
            ]}
          />
        </SectionBlock>

        <SectionBlock label="10 — Reflection" index={9}>
          <p>
            <strong>The real decision was how, not whether.</strong> The question was how an existing reputation
            survives the move to digital, not whether an app was needed.
          </p>
          <p>
            <strong>Honest status earns trust.</strong> Showing cancelled orders is part of the proof the app offers.
          </p>
          <p>
            <strong>Next time, test with customers before launch,</strong> and record a baseline so projected
            impact can be checked.
          </p>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectDeaBakery;
