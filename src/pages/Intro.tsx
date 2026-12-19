import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Phone, Linkedin, Instagram, Layers, BarChart2, Shapes } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import profilePhoto from "@/assets/profile-photo.webp";
import deaBakeryAppMockup from "@/assets/Home V3.png";
import deaBakeryPoinScreen from "@/assets/Point - Hadiah.png";
import staffAppMockup from "@/assets/project-staff-app-mockup.webp";
import staffAppHomeScreen from "@/assets/[V5] Presensi Online - Home Page.png";
import staffAppCheckoutScreen from "@/assets/Dashboard Absen - Checkout.png";
import staffAppHistoryScreen from "@/assets/Dashboard Absen - History.png";
import websiteDeaBakeryMockup from "@/assets/project-card-thumb.webp";
import webHomeThumb from "@/assets/thumbs/web-home.jpg";
import attHrisThumb from "@/assets/thumbs/att-hris.jpg";
import bbCatalogThumb from "@/assets/thumbs/bb-catalog.jpg";
import PlaygroundTab from "@/components/PlaygroundTab";


type Tab = "about" | "resume" | "work";

// Project covers share one layout: headline top-left, one large product visual, at most one supporting screen
const PhoneShot = ({ src, className }: { src: string; className: string }) => (
  <div className={`absolute rounded-[11px] bg-neutral-900 p-[2px] shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition-transform duration-500 ${className}`}>
    <img src={src} alt="" className="block w-full aspect-[440/956] object-cover object-top rounded-[9px]" />
  </div>
);

const BrowserShot = ({ src, className }: { src: string; className: string }) => (
  <div className={`absolute overflow-hidden rounded-[7px] bg-neutral-900 p-[2px] shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition-transform duration-500 ${className}`}>
    <div className="flex gap-[2px] px-1 pb-[3px] pt-[1px]">
      <span className="h-[3px] w-[3px] rounded-full bg-red-400" />
      <span className="h-[3px] w-[3px] rounded-full bg-amber-300" />
      <span className="h-[3px] w-[3px] rounded-full bg-emerald-400" />
    </div>
    <img src={src} alt="" className="block w-full aspect-[4/3] object-cover object-left-top rounded-[5px]" />
  </div>
);

const Cover = ({ tone, label, headline, children }: { tone: string; label: string; headline: [string, string]; children: React.ReactNode }) => (
  <div className={`relative w-44 h-32 md:w-52 md:h-36 shrink-0 rounded-xl overflow-hidden border border-border shadow-sm bg-gradient-to-br ${tone}`}>
    <div className="absolute top-2.5 left-2.5 z-30 text-white">
      <p className="text-[6.5px] md:text-[7px] font-display font-semibold uppercase tracking-[0.14em] text-white/75 mb-1">{label}</p>
      <p className="font-display font-bold text-[11px] md:text-[13px] leading-[1.1]">
        {headline[0]}
        <br />
        {headline[1]}
      </p>
    </div>
    {children}
  </div>
);

const DeaBakeryHeroThumbnail = () => (
  <Cover tone="from-[#D12A30] via-[#A81B22] to-[#560A10]" label="Dea Bakery" headline={["Order.", "Earn points."]}>
    <PhoneShot src={deaBakeryPoinScreen} className="w-[29%] right-[31%] top-[40%] group-hover:-translate-x-1" />
    <PhoneShot src={deaBakeryAppMockup} className="z-20 w-[36%] right-[6%] top-[9%] group-hover:-translate-y-1.5" />
  </Cover>
);

const StaffAppHeroThumbnail = () => (
  <Cover tone="from-[#4F46E5] via-[#3730A3] to-[#17134A]" label="Staff App" headline={["Your work,", "one app."]}>
    <PhoneShot src={staffAppHistoryScreen} className="w-[29%] right-[31%] top-[40%] group-hover:-translate-x-1" />
    <PhoneShot src={staffAppHomeScreen} className="z-20 w-[36%] right-[6%] top-[9%] group-hover:-translate-y-1.5" />
  </Cover>
);

const WebsiteHeroThumbnail = () => (
  <Cover tone="from-[#F59E0B] via-[#C2560C] to-[#4A1D06]" label="Website Redesign" headline={["A clearer", "bakery site."]}>
    <BrowserShot src={webHomeThumb} className="z-20 w-[88%] left-[22%] top-[43%] -rotate-[4deg] group-hover:-translate-y-1.5" />
  </Cover>
);

const AttendanceHeroThumbnail = () => (
  <Cover tone="from-[#9333EA] via-[#6B21A8] to-[#2A0A45]" label="GPS Attendance" headline={["Payroll can", "trust it."]}>
    <BrowserShot src={attHrisThumb} className="w-[62%] left-[6%] top-[50%] -rotate-[4deg] group-hover:-translate-x-1" />
    <PhoneShot src={staffAppCheckoutScreen} className="z-20 w-[36%] right-[6%] top-[9%] group-hover:-translate-y-1.5" />
  </Cover>
);

const BahanBakuHeroThumbnail = () => (
  <Cover tone="from-[#0D9488] via-[#0F615C] to-[#06211F]" label="Chocoa POS" headline={["Every stock", "move, logged."]}>
    <BrowserShot src={bbCatalogThumb} className="z-20 w-[88%] left-[22%] top-[43%] -rotate-[4deg] group-hover:-translate-y-1.5" />
  </Cover>
);

const skills = [
  { title: "UX & UI Design", desc: "Applied across every case study, from mobile apps to website redesigns." },
  { title: "Information Architecture", desc: "Restructured sitemap & navigation on the Dea Bakery website redesign." },
  { title: "UX Writing", desc: "Rewrote headings & microcopy on the Dea Bakery website redesign." },
  { title: "Design Systems", desc: "Built style guides for Bahan Baku, Online Attendance, and the Dea Bakery website." },
  { title: "Wireframing & Prototyping", desc: "Wireframe through Figma prototype for the Dea Bakery App & website redesign." },
  { title: "Interaction & Responsive Design", desc: "Mobile-first, responsive layout on the Dea Bakery website redesign." },
  { title: "Access & Permission Design", desc: "Designed tiered access for the Dea Bakery Staff Personal App." },
  { title: "Design Handoff", desc: "Prepared developer handoff documentation for the Dea Bakery website." },
  { title: "Cross-functional Coordination", desc: "Coordinated developers & marketing across all Asst. PM projects." },
  { title: "Release & Sprint Planning", desc: "Built the partial release plan for the HRIS Release Planning project." },
  { title: "Scope Management", desc: "Managed scope across 3 parallel systems on the Online Attendance Rollout." },
  { title: "Stakeholder Communication", desc: "Bridged business & technical teams on the Dea Bakery App and PM projects." },
  { title: "Problem Solving", desc: "Turned real problems into measurable design decisions in every case study." },
];



const experiences = [
  {
    company: "CV. Dea Bakery",
    role: "Product Designer – Assistant Project Manager",
    period: "July 2024 – Present",
  },
  {
    company: "PT. Kalbe Radha Mustika (Kalbe Group)",
    role: "UI/UX Designer Intern",
    period: "Sept 2022 – Dec 2022",
  },
  {
    company: "PT. Tanigo Indonesia",
    role: "UI/UX Designer Intern",
    period: "April 2022 – July 2022",
  },
  {
    company: "Rumah Penalaran",
    role: "UI/UX Designer Intern",
    period: "Mar 2022 – June 2022",
  },
];

const education = [
  {
    degree: "Bachelor of Informatics Engineering",
    school: "State University of Malang",
    period: "2019 – 2023",
  },
  {
    degree: "Studi Independen Binar Academy",
    school: "Kampus Merdeka (MBKM)",
    period: "Feb 2022 – July 2022",
  },
  {
    degree: "UI/UX Design Scholarship",
    school: "Simpul Talenta",
    period: "Sept 2021 – Oct 2021",
  },
];

const projects = [
  {
    id: "dea-bakery-mobile-app",
    number: "01",
    title: "Transforming Dea Bakery's Reputation Through a Digital Customer Experience",
    type: "Product Strategy",
    description:
      "Designing a loyalty and ordering app for a local bakery whose reputation was built organically through walk-ins, word of mouth, and social media — but whose adaptation to digital channels had fallen behind.",
    tags: ["Product Strategy", "Loyalty System", "Digital Transformation"],
    section: "uiux",
    image: deaBakeryAppMockup,
    imagePosition: "top",
    thumbnailStyle: "hero-collage",
  },
  {
    id: "staff-app-dea-bakery",
    number: "02",
    title: "Bringing a Personal HR App to Dea Bakery Employees",
    type: "Operational Design",
    description:
      "An internal mobile app for Dea Bakery employees — self-service access to digital payslips, attendance, benefit requests, and HR info.",
    tags: ["Access Design", "Mobile App", "HR & People Ops"],
    section: "uiux",
    image: staffAppMockup,
    thumbnailStyle: "hero-collage-hr",
  },
  {
    id: "website-dea-bakery-redesign",
    number: "03",
    title: "Restructuring the Official Website of a Local Bakery Brand",
    type: "Web Redesign",
    description:
      "A website redesign focused on solving real problems — unclear navigation, messy content, and a broken visual system — within the constraints of Elementor and a fast business timeline.",
    tags: ["UI Design", "Information Architecture", "UX Writing"],
    section: "uiux",
    image: websiteDeaBakeryMockup,
    thumbnailStyle: "hero-collage-web",
  },
  {
    id: "bahan-baku-inventory-system",
    number: "04",
    title: "Fixing Raw Material Tracking for Chocoa POS",
    type: "Data Model UX",
    description:
      "Designing a raw materials module to address stock-related issues that accounted for 33% of recorded operational cases in June 2026.",
    tags: ["Product Design", "Asst. PM", "Internal Tool", "Live"],
    section: "uiux",
    thumbnailStyle: "hero-collage-bahanbaku",
  },
  {
    id: "online-attendance-system",
    number: "05",
    title: "Unifying GPS Attendance Across Three Systems for Chocoa HR Suite",
    type: "System Design",
    description:
      "Redesigning attendance for 1,000+ employees across 56+ outlets, moving from fixed fingerprint machines to three connected systems — a mobile app, an HR dashboard, and a shift schedule planner — that share one data domain so it can be trusted as the basis for payroll.",
    tags: ["Product Design", "System Design", "Mobile App", "Ongoing"],
    section: "uiux",
    thumbnailStyle: "hero-collage-attendance",
  },
  {
    id: "online-attendance-rollout-coordination",
    number: "01",
    title: "GPS Attendance Rollout — 3-Track Coordination",
    type: "Cross-team Coordination",
    description:
      "Coordinating the rollout of 153 story points for the Dea Bakery GPS attendance system across the mobile, HR, and outlet planner teams — writing the scope boundaries and work sequencing that kept 4 teams moving without scope drift.",
    tags: ["Scope Management", "Sprint Sequencing", "Cross-team Coordination"],
    section: "pm",
    period: "Jul 2026 – Ongoing",
    outcome: "56+ outlets live in Part A; 3 tracks sequenced with 0 unaudited data edits",
  },
  {
    id: "production-workflow-optimization",
    number: "02",
    title: "Feature Rollout Coordination",
    type: "Process & Coordination",
    description:
      "Coordinating end-to-end feature rollouts across the dev and design teams — tracking progress in Jira, running sprint ceremonies, and aligning stakeholders every week.",
    tags: ["Sprint Planning", "Jira", "Stakeholder Sync"],
    section: "pm",
    period: "Jan 2025 – Mar 2025",
    outcome: "2 features shipped on schedule, 0 critical blockers missed",
  },
  {
    id: "hris-release-planning",
    number: "03",
    title: "Second Proposal: Phased HRIS Feature Release",
    type: "Release Planning",
    description:
      "My first project as Assistant PM — rewriting an unrealistic full-release proposal for Personal Account (HRIS) into a partial release plan, with a person-in-charge and progress percentage per person from October to December 2024.",
    tags: ["Release Planning", "Figma", "Cross-functional Coordination"],
    section: "pm",
    period: "Sep 2024 – Dec 2024",
    outcome: "6 features live in the first release; 4 features mapped for the next release",
  },
];



const tabVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

// APM covers: same layout as the design covers, with a diagram of the coordination work instead of screens
const PMPanel = ({ children }: { children: React.ReactNode }) => (
  <div className="absolute left-2.5 right-2.5 bottom-2.5 rounded-lg bg-white p-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1">
    {children}
  </div>
);

const Chip = ({ children, className }: { children: React.ReactNode; className: string }) => (
  <span className={`block rounded px-1 py-0.5 text-center text-[7px] font-display font-bold leading-tight ${className}`}>{children}</span>
);

const pmCovers: Record<string, () => JSX.Element> = {
  // Three tracks: mobile first, then HR dashboard and outlet planner depend on it
  "online-attendance-rollout-coordination": () => (
    <Cover tone="from-[#2563EB] via-[#1E3A8A] to-[#0B1437]" label="GPS Rollout" headline={["Three tracks,", "one plan."]}>
      <PMPanel>
        <div className="flex items-center gap-1.5">
          <Chip className="w-14 bg-blue-600 text-white">Mobile</Chip>
          <span className="text-[9px] text-neutral-400">→</span>
          <div className="flex-1 space-y-1">
            <Chip className="bg-blue-100 text-blue-900">HR Dashboard</Chip>
            <Chip className="bg-blue-100 text-blue-900">Outlet Planner</Chip>
          </div>
        </div>
      </PMPanel>
    </Cover>
  ),
  // Jira-style board
  "production-workflow-optimization": () => (
    <Cover tone="from-[#DB2777] via-[#9D174D] to-[#3F0A22]" label="Feature Rollout" headline={["Work made", "visible."]}>
      <PMPanel>
        <div className="grid grid-cols-3 gap-1">
          {[
            { name: "Backlog", cards: 3, tone: "bg-neutral-200" },
            { name: "Doing", cards: 2, tone: "bg-amber-300" },
            { name: "Done", cards: 3, tone: "bg-emerald-300" },
          ].map((col) => (
            <div key={col.name} className="space-y-0.5">
              <p className="text-[6px] font-display font-bold text-neutral-500">{col.name}</p>
              {Array.from({ length: col.cards }, (_, i) => (
                <div key={i} className={`h-1.5 rounded-sm ${col.tone}`} />
              ))}
            </div>
          ))}
        </div>
      </PMPanel>
    </Cover>
  ),
  // Partial release plan: first release, then the next one
  "hris-release-planning": () => (
    <Cover tone="from-[#059669] via-[#065F46] to-[#022C22]" label="HRIS Release" headline={["Ship in", "phases."]}>
      <PMPanel>
        <div className="flex items-stretch gap-1.5">
          <Chip className="flex-[3] bg-emerald-600 text-white">
            Release 1<br />6 features
          </Chip>
          <span className="self-center text-[9px] text-neutral-400">→</span>
          <Chip className="flex-[2] border border-dashed border-emerald-500 text-emerald-900">
            Next
            <br />4 features
          </Chip>
        </div>
      </PMPanel>
    </Cover>
  ),
};

// ─── WorkTab: dual-layout (UI/UX = image cards, PM = timeline) ───────────────

type Project = typeof projects[number];

type WorkView = "uiux" | "pm" | "playground";

const toWorkView = (role: string | null): WorkView =>
  role === "pm" || role === "playground" ? role : "uiux";

const WorkTab = ({ projects }: { projects: Project[] }) => {
  const [searchParams] = useSearchParams();
  const roleParam = toWorkView(searchParams.get("role"));
  const [workTab, setWorkTab] = useState<WorkView>(roleParam);

  useEffect(() => {
    setWorkTab(toWorkView(searchParams.get("role")));
  }, [searchParams]);

  const uiuxProjects = projects.filter((p) => p.section === "uiux");
  const pmProjects = projects.filter((p) => p.section === "pm");

  return (
    <motion.div
      key="work"
      variants={tabVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      {/* Sub-tab toggle */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-3xl border border-border bg-card/60 w-fit">
        <button
          type="button"
          onClick={() => setWorkTab("uiux")}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${workTab === "uiux"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Layers className="w-3 h-3" />
          Product Designer
        </button>
        <button
          type="button"
          onClick={() => setWorkTab("pm")}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${workTab === "pm"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <BarChart2 className="w-3 h-3" />
          Asst. Project Manager
        </button>
        <button
          type="button"
          onClick={() => setWorkTab("playground")}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${workTab === "playground"
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <Shapes className="w-3 h-3" />
          Playground
        </button>
      </div>

      {/* Context label */}
      <p className="text-xs text-muted-foreground/70">
        {workTab === "uiux" && "Visual design work — from mobile apps to internal tooling."}
        {workTab === "pm" && "Process & coordination work — sprint management, ops design, and team alignment."}
        {workTab === "playground" && "Selected UI explorations across different industries."}
      </p>

      <div className="border-t border-border" />

      <AnimatePresence mode="wait">
        {/* ── UI/UX: Image cards ── */}
        {workTab === "uiux" && (
          <motion.div
            key="uiux-list"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="space-y-0"
          >
            {uiuxProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
              >
                <Link
                  to={`/project/${project.id}`}
                  className="group flex items-start gap-4 py-5 border-b border-border hover:bg-card/50 -mx-6 px-6 transition-colors"
                >
                  {/* Thumbnail */}
                  {"thumbnailStyle" in project && project.thumbnailStyle === "hero-collage" ? (
                    <DeaBakeryHeroThumbnail />
                  ) : "thumbnailStyle" in project && project.thumbnailStyle === "hero-collage-hr" ? (
                    <StaffAppHeroThumbnail />
                  ) : "thumbnailStyle" in project && project.thumbnailStyle === "hero-collage-web" ? (
                    <WebsiteHeroThumbnail />
                  ) : "thumbnailStyle" in project && project.thumbnailStyle === "hero-collage-attendance" ? (
                    <AttendanceHeroThumbnail />
                  ) : "thumbnailStyle" in project && project.thumbnailStyle === "hero-collage-bahanbaku" ? (
                    <BahanBakuHeroThumbnail />
                  ) : (
                    "image" in project && project.image && (
                      <div className="w-20 h-14 shrink-0 rounded-md overflow-hidden border border-border bg-secondary">
                        <img
                          src={project.image as string}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          style={{
                            objectPosition:
                              "imagePosition" in project && project.imagePosition
                                ? (project.imagePosition as string)
                                : "center",
                          }}
                        />
                      </div>
                    )
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-display font-medium text-accent">
                        {project.number}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-medium">
                        Product Designer
                      </span>
                      <span className="text-xs text-muted-foreground/60">{project.type}</span>
                    </div>
                    <h2 className="text-sm font-display font-semibold text-foreground mb-1 group-hover:text-accent transition-colors leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all mt-1 shrink-0" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* ── PM: Minimal timeline (no descriptions) ── */}

        {workTab === "pm" && (
          <motion.div
            key="pm-list"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            {/* Vertical timeline line */}
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />

            <div className="space-y-6">
              {pmProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="relative pl-6"
                >
                  {/* Timeline dot */}
                  <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-foreground/30 bg-background" aria-hidden="true" />

                  {/* Period */}
                  {"period" in project && project.period && (
                    <span className="inline-block text-[10px] font-medium text-muted-foreground bg-secondary border border-border rounded-full px-2 py-0.5 mb-2 tracking-wide">
                      {project.period as string}
                    </span>
                  )}

                  {/* Title row */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border font-medium shrink-0">
                      Asst. PM
                    </span>
                    <p className="text-sm font-display font-semibold text-foreground leading-snug">
                      {project.title}
                    </p>
                  </div>

                  {/* Clickable card body */}
                  <Link
                    to={`/project/${project.id}`}
                    className="group flex flex-col sm:flex-row items-start gap-4 bg-card border border-border rounded-xl p-4 hover:border-accent/40 hover:bg-card/80 transition-colors"
                  >
                    {pmCovers[project.id]?.()}
                    <div className="flex-1 min-w-0 space-y-3">
                      {/* Type */}
                      <p className="text-[10px] font-display font-semibold tracking-widest uppercase text-muted-foreground/60">
                        {project.type}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Outcome + Arrow */}
                      <div className="flex items-center justify-between pt-1 border-t border-border">
                        {"outcome" in project && project.outcome && (
                          <div className="flex items-start gap-2">
                            <span className="text-accent font-bold text-xs mt-0.5 shrink-0">↗</span>
                            <p className="text-xs text-accent font-medium leading-snug">
                              {project.outcome as string}
                            </p>
                          </div>
                        )}
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0 ml-auto" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Playground: UI explorations ── */}
        {workTab === "playground" && (
          <motion.div
            key="playground"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <PlaygroundTab />
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  );
};

const Intro = () => {

  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<Tab>(
    (searchParams.get("tab") as Tab) ?? "about"
  );

  useEffect(() => {
    const tab = (searchParams.get("tab") as Tab) ?? "about";
    setActiveTab(tab);
  }, [searchParams]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "about", label: "About me" },
    { id: "resume", label: "Resume" },
    { id: "work", label: "Work" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 md:px-8">

        {/* Hero — always visible */}
        <motion.header
          className="pt-16 pb-12 md:pt-24 md:pb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            <div className="w-44 md:w-56 rounded-2xl overflow-hidden border-2 border-border shrink-0">
              <img
                src={profilePhoto}
                alt="Fajriwati Qoyyum Rizqini"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex-1">
              <p className="section-label mb-3">Hello! 🌺 I'm</p>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight mb-4">
                Fajriwati Qoyyum<br />Rizqini
              </h1>
              <p className="text-foreground text-base md:text-lg font-display font-medium mb-3">
                Product Designer | UX/UI &amp; Digital Product Experience
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
                Product Designer with 3+ years of experience turning complex user needs and business challenges into{" "}
                <span className="text-foreground underline decoration-accent/40 underline-offset-2 decoration-[1.5px]">intuitive, scalable digital experiences</span>. Skilled in{" "}
                <span className="text-foreground underline decoration-accent/40 underline-offset-2 decoration-[1.5px]">end-to-end product design</span>, UX strategy, interaction design, and{" "}
                <span className="text-foreground underline decoration-accent/40 underline-offset-2 decoration-[1.5px]">cross-functional collaboration</span> — from problem discovery and prototyping to implementation and design handoff.
              </p>

              {/* Get In Touch — below hero description */}
              <div className="mt-6 pt-5">
                <p className="text-xs text-muted-foreground/60 uppercase tracking-[0.12em] mb-3 font-medium">Get in touch</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="mailto:fajriwatirizqini@gmail.com"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    Email
                  </a>
                  <a
                    href="tel:+6285156527137"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    Phone
                  </a>
                  <a
                    href="https://linkedin.com/in/fajriwatiqoyyumrizqini/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 shrink-0" />
                    LinkedIn
                  </a>
                  <a
                    href="https://instagram.com/frizqinii_/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 shrink-0" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Tab Bar */}
        <div className="border-t border-border">
          <div className="flex items-center gap-1 pt-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-sm font-medium font-display tracking-wide rounded-t-md transition-colors relative ${activeTab === tab.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground rounded-full"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="py-10 border-t border-border min-h-[400px]">
          <AnimatePresence mode="wait">

            {/* ── ABOUT ME ── */}
            {activeTab === "about" && (
              <motion.div
                key="about"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-10"
              >

                {/* — Bio — */}
                <div className="space-y-3">
                  <p className="text-2xl font-display font-semibold text-foreground leading-snug">
                    I design for clarity, not complexity.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    With a background in Informatics Engineering and hands-on experience across mobile apps,
                    internal tools, and web dashboards — I translate user needs into structured, intentional design.
                    I've gone through the full process: research, wireframes, prototypes, testing, and handoff.
                    Every project sharpens how I think, not just how I design.
                  </p>
                </div>

                {/* — Design values pills — */}
                <div className="flex flex-wrap gap-2">
                  {["Empathy-first", "Structured thinking", "Communicative style", "Curious by nature"].map((v) => (
                    <span
                      key={v}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border border-border text-muted-foreground bg-card"
                    >
                      {v}
                    </span>
                  ))}
                </div>

                <div className="border-t border-border" />

                {/* — Freelance — */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <p className="section-label">Freelance Services</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      Open for work
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
                    {[
                      { title: "Mobile App Design", desc: "End-to-end UI/UX for iOS & Android" },
                      { title: "Web App / Dashboard", desc: "Data-heavy interfaces & internal tools" },
                      { title: "Design System", desc: "Component libraries & style guides" },
                      { title: "UX Audit & Consulting", desc: "Review, feedback & improvement plan" },
                    ].map((service) => (
                      <div
                        key={service.title}
                        className="bg-card px-5 py-4 flex flex-col gap-1"
                      >
                        <p className="text-sm font-display font-semibold text-foreground">{service.title}</p>
                        <p className="text-xs text-muted-foreground">{service.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* ── RESUME ── */}
            {activeTab === "resume" && (
              <motion.div
                key="resume"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-14">

                  {/* Left column: Experience + Education timelines */}
                  <div className="space-y-10">

                    {/* ── Experience Timeline ── */}
                    <div>
                      <h2 className="text-xs font-display font-bold text-foreground uppercase tracking-[0.15em] mb-6">
                        Experience
                      </h2>
                      <div className="relative">
                        {/* Vertical line */}
                        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />

                        <div className="space-y-7">
                          {experiences.map((exp, i) => (
                            <motion.div
                              key={exp.company}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.35, delay: i * 0.07 }}
                              className="relative pl-6"
                            >
                              {/* Dot */}
                              <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-accent bg-background" aria-hidden="true" />

                              {/* Period badge */}
                              <span className="inline-block text-[10px] font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-2 py-0.5 mb-1.5 tracking-wide">
                                {exp.period}
                              </span>
                              <p className="text-sm font-semibold text-foreground leading-snug">
                                {exp.role}
                              </p>
                              <p className="text-sm text-foreground/60 mt-0.5">{exp.company}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-border" />

                    {/* ── Education Timeline ── */}
                    <div>
                      <h2 className="text-xs font-display font-bold text-foreground uppercase tracking-[0.15em] mb-6">
                        Education
                      </h2>
                      <div className="relative">
                        {/* Vertical line */}
                        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />

                        <div className="space-y-7">
                          {education.map((edu, i) => (
                            <motion.div
                              key={edu.degree}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.35, delay: i * 0.07 + 0.28 }}
                              className="relative pl-6"
                            >
                              {/* Dot */}
                              <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-muted-foreground/40 bg-background" aria-hidden="true" />

                              {/* Period badge */}
                              <span className="inline-block text-[10px] font-medium text-muted-foreground bg-secondary border border-border rounded-full px-2 py-0.5 mb-1.5 tracking-wide">
                                {edu.period}
                              </span>
                              <p className="text-sm font-semibold text-foreground leading-snug">
                                {edu.degree}
                              </p>
                              <p className="text-sm text-foreground/60 mt-0.5">{edu.school}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Right column: Skills */}
                  <div className="md:w-72">
                    <h2 className="text-xs font-display font-bold text-foreground uppercase tracking-[0.15em] mb-6">
                      Skills
                    </h2>
                    <div className="space-y-3">
                      {skills.map((skill) => (
                        <div key={skill.title}>
                          <p className="text-sm font-medium text-foreground/90">
                            {skill.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                            {skill.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* ── WORK ── */}
            {activeTab === "work" && (
              <WorkTab projects={projects} />
            )}



          </AnimatePresence>
        </div>

        <footer className="py-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © 2026 Fajriwati Qoyyum Rizqini. Available for new opportunities.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Intro;
