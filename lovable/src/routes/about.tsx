import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import aboutBackground from "@/assets/about-background.jpg.asset.json";
import worldmap from "@/assets/worldmap.png.asset.json";
import niFullLogo from "@/assets/Navigator_International_Original_Logo_with_White_Outline.png.asset.json";
import { MapPin, ArrowRight, Globe, Shield, Users, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Navigator International" },
      { name: "description", content: "Learn the story, mission, and global footprint of Navigator International, a Service Disabled, Veteran-Owned Business supporting the Department of Defense." },
      { property: "og:title", content: "About Us — Navigator International" },
      { property: "og:description", content: "A Service Disabled, Veteran-Owned Business with headquarters in Huntsville, Alabama and regional offices across the U.S., Europe, and the Middle East." },
    ],
  }),
  component: AboutUsPage,
});

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block relative">
      <h2 className="text-4xl md:text-5xl font-extrabold">{children}</h2>
      <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
    </div>
  );
}

function GreenArrowButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="group inline-flex items-stretch text-sm font-extrabold tracking-widest uppercase border border-primary text-foreground">
      <span className="px-6 py-3.5">{children}</span>
      <span className="flex items-center justify-center w-12 bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="w-5 h-5" />
      </span>
    </button>
  );
}

function StarsDecor({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" aria-hidden>
      <path d="M30 10l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="currentColor" opacity=".9" />
      <path d="M75 25l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="currentColor" opacity=".7" />
      <path d="M95 55l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="currentColor" opacity=".5" />
      <path d="M50 60l1 3 3 1-2 2 1 3-3-2-3 2 1-3-2-2 3-1z" fill="currentColor" opacity=".6" />
    </svg>
  );
}

const OFFICES = [
  {
    city: "Huntsville, AL",
    role: "Corporate Headquarters",
    coords: { left: "23.4%", top: "48.2%" },
    description: "Our headquarters drives corporate strategy, program management, and business development across every region.",
    region: "North America",
  },
  {
    city: "Enterprise, AL",
    role: "Regional Office",
    coords: { left: "23.9%", top: "51.2%" },
    description: "Close to key military installations and training centers across the southeastern United States.",
    region: "North America",
  },
  {
    city: "Istanbul, Turkey",
    role: "Regional Office",
    coords: { left: "53.4%", top: "45.4%" },
    description: "A strategic hub connecting European partners and Middle East programs with program controls and logistics support.",
    region: "Europe / Middle East",
  },
];

const VALUES = [
  {
    icon: Shield,
    title: "Mission First",
    body: "Every decision is measured by its impact on the warfighter and the success of the mission.",
  },
  {
    icon: Globe,
    title: "Global Reach, Local Accountability",
    body: "We operate across continents while keeping decision-making close to the customer and the project.",
  },
  {
    icon: Users,
    title: "Veteran-Led Culture",
    body: "Our veteran ownership shapes a culture of discipline, integrity, and service before self.",
  },
  {
    icon: Target,
    title: "Precision Delivery",
    body: "From program start to final turnover, we execute with clear accountability and measurable outcomes.",
  },
];

function LocationMarker({ active }: { active?: boolean }) {
  return (
    <div className="relative group">
      <div className={["w-4 h-4 rounded-full ring-2 ring-background transition-transform", active ? "bg-primary scale-110" : "bg-primary"].join(" ")} />
      <div className="absolute -inset-2 rounded-full bg-primary/20 animate-ping" />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative">
      <div className="relative min-h-[680px] overflow-hidden">
        <img
          src={aboutBackground.url}
          alt="Aerial view of a Navigator International large-span facility project site"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/50 to-background/90" />
        <SiteHeader />

        <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">People / About Us</p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl mb-6">
              A veteran-owned company with a global footprint.
            </h1>
            <p className="text-foreground/85 max-w-lg leading-relaxed mb-8">
              Navigator International LLC (NI) is a Service Disabled, Veteran-Owned Business specializing in
              on-site programmatic logistic support to the Department of Defense. Headquartered in Huntsville,
              Alabama, we deliver construction, government services, and procurement support across the United
              States, Europe, the Middle East, and beyond.
            </p>
            <GreenArrowButton>Contact Us</GreenArrowButton>
          </div>

          <div className="bg-card/90 border border-border p-8">
            <img src={niFullLogo.url} alt="Navigator International" className="mb-6 w-full max-w-sm h-auto" />
            <div className="space-y-4">
              {[
                { label: "Founded", value: "By veterans, for mission-critical programs" },
                { label: "Headquarters", value: "Huntsville, Alabama" },
                { label: "Focus", value: "DoD construction, logistics, and procurement" },
                { label: "Reach", value: "U.S., Europe, Middle East, Africa, Asia" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between border-b border-border/40 pb-3">
                  <span className="text-muted-foreground text-sm font-semibold">{item.label}</span>
                  <span className="text-foreground text-sm font-bold text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="bg-background py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading>Our Story</SectionHeading>
          <p className="text-foreground/85 leading-relaxed mt-8 mb-4">
            Navigator International was built on a simple idea: the same discipline, planning, and accountability
            that drive military operations should define how we deliver programs for the Department of Defense.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            What began as a veteran-owned small business in Alabama has grown into a multi-regional organization
            supporting complex construction, logistics, and procurement missions across the globe. We have kept the
            entrepreneurial mindset that built us — fast decisions, flat communication, and leaders who stay close to
            the work.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Today, our teams operate from corporate headquarters in Huntsville and regional offices in Enterprise
            and Istanbul. We are proud to be a Service Disabled, Veteran-Owned Business and even prouder of the
            mission outcomes our people deliver every day.
          </p>
        </div>
        <div className="bg-card p-10 border border-border">
          <div className="grid grid-cols-2 gap-8">
            {[
              { value: "3", label: "Offices" },
              { value: "5+", label: "Continents Served" },
              { value: "100%", label: "Veteran Owned" },
              { value: "DoD", label: "Primary Partner" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-primary">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalFootprintSection() {
  const [activeOffice, setActiveOffice] = React.useState<number | null>(0);

  return (
    <section className="bg-card py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <SectionHeading>Global Footprint</SectionHeading>
          <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">
            Our offices are positioned to support U.S. government programs at home and in theater. Select a location to learn how each hub contributes to our mission.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2 relative">
            <div className="bg-secondary/40 border border-border p-4">
              <div className="relative">
              <img
                src={worldmap.url}
                alt="World map showing Navigator International office locations across North America, Europe, and the Middle East"
                className="w-full h-auto object-contain"
              />
              {OFFICES.map((office, i) => (
                <button
                  key={office.city}
                  className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none focus:ring-2 focus:ring-primary rounded-full"
                  style={{ left: office.coords.left, top: office.coords.top }}
                  onClick={() => setActiveOffice(i)}
                  aria-label={office.city}
                >
                  <LocationMarker active={activeOffice === i} />
                </button>
              ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-2">
              <MapPin className="w-3 h-3 text-primary" /> Click a marker to view office details.
            </p>
          </div>

          {/* Office details */}
          <div className="space-y-4">
            {OFFICES.map((office, i) => (
              <button
                key={office.city}
                onClick={() => setActiveOffice(i)}
                className={[
                  "w-full text-left p-5 border transition-colors",
                  activeOffice === i ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/60",
                ].join(" ")}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-extrabold">{office.city}</h3>
                  <span className={["text-[10px] font-bold uppercase tracking-widest", activeOffice === i ? "text-primary-foreground/80" : "text-primary"].join(" ")}>
                    {office.region}
                  </span>
                </div>
                <p className={["text-xs font-bold uppercase tracking-widest mb-2", activeOffice === i ? "text-primary-foreground/80" : "text-muted-foreground"].join(" ")}>
                  {office.role}
                </p>
                <p className={["text-sm leading-relaxed", activeOffice === i ? "text-primary-foreground/90" : "text-foreground/80"].join(" ")}>
                  {office.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="bg-background py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionHeading>What Guides Us</SectionHeading>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="bg-card p-8 border border-border hover:border-primary transition-colors">
                <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center text-primary mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-extrabold mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-card py-16">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold">Work with a global partner.</h2>
          <p className="text-muted-foreground mt-2">Reach our team in Huntsville or any regional office to discuss your program.</p>
        </div>
        <GreenArrowButton>Contact Us</GreenArrowButton>
      </div>
    </section>
  );
}

function AboutUsPage() {
  return (
    <main className="bg-background text-foreground">
      <HeroSection />
      <StorySection />
      <GlobalFootprintSection />
      <ValuesSection />
      <CTASection />
      <SiteFooter />
    </main>
  );
}
