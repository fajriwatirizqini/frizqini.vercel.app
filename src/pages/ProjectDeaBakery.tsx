import ProjectHeader from "@/components/ProjectHeader";
import MetaRow from "@/components/MetaRow";
import SectionBlock from "@/components/SectionBlock";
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

const DesignExplorationCards = () => (
  <div className="space-y-5">
    {[
      {
        area: "Loyalty Dashboard as the Entry Point",
        challenge: "Loyal customers had no way to see 'how far along' their relationship with the bakery was — loyalty felt one-way and was never formally acknowledged.",
        decision: "Make the Home dashboard open with a personal greeting, the points balance, and a scan-to-earn CTA that is immediately visible — rather than leading with a product catalog.",
        rationale: "Putting loyalty at the main entry point sends the message that the relationship is remembered by the system, not just by a cashier who happens to recognize a face.",
        tradeoff: "Featured products no longer appear on the first screen without scrolling. A conscious trade-off: prioritizing recognition of loyalty over direct sales for customers who have already come back.",
      },
      {
        area: "Order History as Proof of Transparency",
        challenge: "Without transaction records to refer to, small disputes over orders (quantity, price, status) were hard to resolve and eroded the trust already built through walk-ins.",
        decision: "Design the \"Belanja\" (Orders) tab as a complete history — order statuses (\"Proses\", \"Berhasil\", \"Batal\": In Progress, Completed, Cancelled), item details, and totals — that customers can always revisit.",
        rationale: "Transaction transparency is the digital form of the personal trust that used to happen face to face — customers know exactly what is happening with their order.",
        tradeoff: "Showing transaction statuses explicitly (including cancelled ones) means failures are visible too, not hidden. This is deliberate: honest status builds more trust than an interface that always looks perfect.",
      },
      {
        area: "Unifying Social Channels on the Account Page",
        challenge: "The reputation built on social media ran separately from the app — customers arriving from Instagram weren't automatically connected to the loyalty system, and vice versa.",
        decision: "Place Social Media links (Instagram, TikTok, YouTube, Facebook) directly on the \"Akun\" (Account) page, alongside core services such as \"Alamat Tersimpan\" (Saved Addresses) and \"Pusat Layanan\" (Help Center).",
        rationale: "Social media will stay a slow-to-adapt channel if it stands alone. Bringing it together with the core system in one place ties the reputation built there to the real transaction experience.",
        tradeoff: "This isn't a solution that redesigns the content strategy itself — it only bridges existing channels. It's enough to close the connection gap, but the quality of the content on those channels remains a separate responsibility.",
      },
    ].map((item, i) => (
      <div key={item.area} className="rounded-xl border border-border overflow-hidden">
        <div className="bg-secondary px-5 py-3 flex items-center gap-3">
          <span className="text-xs font-display font-semibold text-accent tracking-widest uppercase">
            Design Decision {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-display font-bold text-foreground">{item.area}</span>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Challenge</p>
            <p className="text-sm text-secondary-foreground">{item.challenge}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Decision</p>
            <p className="text-sm text-secondary-foreground">{item.decision}</p>
          </div>
          <div>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-1">Design Rationale</p>
            <p className="text-sm text-secondary-foreground">{item.rationale}</p>
          </div>
          <div className="bg-accent/5 border border-accent/20 rounded-lg px-4 py-3">
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-accent mb-1">Conscious Trade-off</p>
            <p className="text-sm text-muted-foreground">{item.tradeoff}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const AppScreens = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {[
      { src: screenHome, label: "Home", desc: "Loyalty dashboard, points balance, promos, scan-to-earn" },
      { src: screenMenu, label: "Menu & Product Detail", desc: "Category catalog, variants, and streamlined checkout" },
      { src: screenPoin, label: "Points", desc: "Member rank, member code, progress, referral" },
      { src: screenBelanja, label: "Order History", desc: "Transaction status — In Progress, Completed, Cancelled" },
      { src: screenAkun, label: "Account", desc: "Profile, services, and Social Media links" },
    ].map((screen) => (
      <figure key={screen.label} className="space-y-2">
        <div className="rounded-xl overflow-hidden border border-border bg-card">
          <img
            src={screen.src}
            alt={`${screen.label} screen — Dea Bakery app`}
            className="w-full h-auto block"
            loading="lazy"
          />
        </div>
        <figcaption>
          <p className="font-display font-semibold text-xs text-foreground">{screen.label}</p>
          <p className="text-xs text-muted-foreground">{screen.desc}</p>
        </figcaption>
      </figure>
    ))}
  </div>
);

const ImpactGrid = () => (
  <div className="space-y-6">
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">User Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "↑ Trust", label: "A transparent transaction history replaces manual records kept in chat" },
          { metric: "↑ Loyalty", label: "Points and rank visible in real time make loyalty feel acknowledged" },
          { metric: "↓ Channel Friction", label: "One app replaces the need to remember many different channels" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-accent mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
    <div>
      <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted-foreground mb-3">Business Impact</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { metric: "Reputation", label: "The trust once built through walk-ins now has a consistent digital home" },
          { metric: "Connected Channels", label: "Social media becomes an entry point tied to the loyalty system, not something running on its own" },
          { metric: "Scale-Ready", label: "Centralized customer history and data — ready to inform further business decisions" },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border text-center">
            <p className="text-xl font-display font-bold text-foreground mb-1">{item.metric}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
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

const SolutionFeatures = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      {
        title: "Loyalty-First Home Dashboard",
        desc: "Home opens with a personal greeting and a real-time points balance — making loyalty visible from the moment the app opens. Promo banners and scan-to-earn give people a reason to engage even without an immediate intent to buy.",
      },
      {
        title: "Catalog & Product Detail",
        desc: "The Menu tab organizes products by category with search and location filters, complete with variant details and a streamlined checkout on the same screen.",
      },
      {
        title: "Visible Points & Rewards",
        desc: "The \"Poin\" (Points) tab shows member rank, member code, progress toward the next tier, and a referral code for sharing — making loyalty something visible, not just promised.",
      },
      {
        title: "Connected History & Account",
        desc: "The Orders tab (\"Belanja\") records every transaction with a transparent status. The Account tab (\"Akun\") brings customer service, saved addresses, and Social Media links together in one place.",
      },
    ].map((item) => (
      <div key={item.title} className="bg-card rounded-xl p-4 border border-border">
        <p className="font-display font-semibold text-sm text-foreground mb-1.5">{item.title}</p>
        <p className="text-sm text-muted-foreground">{item.desc}</p>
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
          title="Transforming Dea Bakery's Reputation Through a Digital Customer Experience"
          subtitle="Designing a mobile order & loyalty app for a local bakery whose reputation has long been built organically — but whose ability to adapt to digital channels, including social media, has lagged behind customer expectations."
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

        {/* 01 — Introduction */}
        <SectionBlock
          label="01 — Introduction"
          title="Giving an organically trusted reputation a digital home."
          index={0}
        >
          <p>
            Dea Bakery built its reputation the classic way — through walk-in customers, word of
            mouth, and WhatsApp broadcasts. This approach succeeded in building a personal
            closeness with longtime customers. But once customer expectations shifted toward a more
            structured experience, the gap started to show: a reputation built through direct
            interaction and social media had no digital "home" — no transaction history, no formal
            loyalty system, and the existing channels (walk-in, WhatsApp, social media) each ran on
            their own without being connected.
          </p>
          <p>
            The initial brief was broad: <strong>build a mobile app that lets customers order
            bakery products.</strong> But early discovery revealed a more fundamental problem —
            the business wasn't lacking in reputation or product quality. What was missing was a
            system that makes that reputation visible, recorded, and reliable in digital channels.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Customers</strong> — want real proof that their loyalty is remembered by the
              system, not just by someone who happens to recognize their face
            </li>
            <li>
              <strong>Business Owner</strong> — wants one official channel that brings together
              loyalty, transactions, and the social media presence that already exists
            </li>
          </ul>
          <p>
            This tension — between a reputation that formed organically and a system that hadn't
            adapted to hold it — became the core design problem to solve.
          </p>
        </SectionBlock>

        {/* 02 — Scope */}
        <SectionBlock label="02 — Project Scope" index={1}>
          <p>
            A mobile order & loyalty app design project for iOS and Android. I worked as the
            Product Designer for 6 weeks (research and design), alongside 1 PM, 2 engineers, and 2
            business stakeholders.
          </p>
        </SectionBlock>

        {/* 03 — Challenge */}
        <SectionBlock
          label="03 — The Challenge"
          title="Bringing an already-trusted reputation into a structured digital system."
          index={2}
        >
          <p>
            An audit of the existing channels revealed four friction points that made digitization
            feel slow, even though the product and its reputation were already strong:
          </p>
          <FrictionCards />
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
            <p className="font-display font-semibold text-sm text-foreground mb-1">Design Challenge</p>
            <p className="text-sm text-muted-foreground italic">
              "How might we bring an organically trusted reputation into a structured digital
              system — without losing the personal trust that is its foundation?"
            </p>
          </div>
        </SectionBlock>

        {/* 04 — Design Approach */}
        <SectionBlock
          label="04 — Design Approach"
          title="Designing through channel research, clear principles, and decisions with conscious trade-offs."
          index={3}
        >
          <SubHeading>Understanding Channels & Customer Behavior</SubHeading>
          <p>
            The research phase combined competitive benchmarking across F&B apps (GrabFood,
            Tokopedia, Kopi Kenangan), an audit of the reputation channels already in use
            (walk-in, WhatsApp, social media), and stakeholder interviews with the bakery owner.
            The goal wasn't to collect a mountain of data — but to identify the smallest set of
            insights that most directly shaped design decisions.
          </p>
          <ResearchInsights />

          <SubHeading>Mapping the Reputation Channel Audit</SubHeading>
          <p>
            Before designing a solution, the state of each existing channel was mapped by aspect —
            to align with the business owner on what actually made digitization feel "slow to
            adapt", rather than leaving it as a vague impression.
          </p>
          <ChannelAuditTable />

          <SubHeading>Establishing Design Principles</SubHeading>
          <p>
            Three principles were set at the start and used as a filter for every design decision
            throughout the project. When a new idea came up, it had to pass all three.
          </p>
          <DesignPrinciples />

          <SubHeading>Exploration & Design Decisions</SubHeading>
          <p>
            This exploration phase wasn't about producing option after option. Every design
            decision was tied to a specific customer behavior or business constraint — and each
            came with a conscious trade-off.
          </p>
          <DesignExplorationCards />
        </SectionBlock>

        {/* 05 — Final Solution */}
        <SectionBlock
          label="05 — Final Solution"
          title="One digital home for loyalty, transactions, and social channels."
          index={4}
        >
          <p>
            Before this app existed, Dea Bakery's reputation lived in scattered places — the
            memories of loyal customers, easily lost WhatsApp chat histories, and social media
            accounts running on their own. Afterward, all of it has one digital home: a loyalty
            dashboard, transaction history, and social media links connected to each other across
            five core screens.
          </p>
          <AppScreens />
          <p>
            The final design delivers a 5-tab mobile experience — Home, Menu, "Poin" (Points),
            "Belanja" (Orders), and "Akun" (Account) — that unifies loyalty, transactions, and the
            social media presence that previously ran separately:
          </p>
          <SolutionFeatures />

          <SubHeading>Projected Impact</SubHeading>
          <p>
            The app is already live in its early rollout phase. The design rationale maps directly
            to outcomes that can be measured as customer adoption grows:
          </p>
          <ImpactGrid />
        </SectionBlock>

        {/* 06 — Reflection */}
        <SectionBlock
          label="06 — Reflection"
          title="Designing a digital home for an existing reputation, not building from scratch."
          index={5}
        >
          <p>
            The biggest challenge in this project wasn't about features — it was about translating
            something intangible: a reputation that is organically trusted, into a structured
            digital system. The initial temptation was to build a standard catalog-and-order app
            without really thinking through how that existing trust would carry over.
          </p>
          <p>
            But an app that can only sell products, without delivering proof of loyalty and a
            history people can trust, just moves the old problem onto a new platform. I pushed back
            in that direction — not to add complexity, but to make sure the system truly addressed
            the root problem: channels slow to adapt, not merely the absence of an app.
          </p>
          <p>
            The real design decision was about <em>how</em> an existing reputation can survive the
            transition to digital, not <em>whether</em> an app was needed:
          </p>
          <div className="space-y-3">
            {[
              { label: "Transparency", value: "Order History shows statuses as they are — including cancelled ones — because honest status builds more trust than an interface that always looks perfect." },
              { label: "Recognition", value: "The loyalty dashboard puts points and rank at the main entry point, not buried in a menu — turning informal loyalty into something the system acknowledges." },
              { label: "Channel Connection", value: "Social Media links on the Account page close the gap between the reputation built outside the app and the transaction experience inside it." },
            ].map((item) => (
              <div key={item.label} className="flex gap-3 bg-card rounded-xl p-4 border border-border">
                <span className="font-display font-semibold text-sm text-accent whitespace-nowrap">{item.label}:</span>
                <p className="text-sm text-muted-foreground">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-card rounded-xl p-5 border border-border">
            <p className="font-display font-semibold text-sm text-foreground mb-2">Key Takeaway</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              "Slow to adapt" here isn't about a lack of effort or content — the products and
              photography were already good enough. The problem was in the system: there was no
              place for an already-trusted reputation to live digitally. Designing a digital home
              for an existing reputation, rather than building a reputation from scratch, is the
              heart of this project.
            </p>
          </div>
        </SectionBlock>
      </div>
    </div>
  );
};

export default ProjectDeaBakery;
