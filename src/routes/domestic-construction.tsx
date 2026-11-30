import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import domesticHero from "@/assets/domestic-hero.jpg.asset.json";
import hillAfbTams from "@/assets/hill-afb-tams.jpg.asset.json";
import sertacDemirezen from "@/assets/sertac-demirezen.webp.asset.json";
import billBaker from "@/assets/bill-baker.webp.asset.json";
import albertPatterson from "@/assets/albert-patterson.webp.asset.json";


export const Route = createFileRoute("/domestic-construction")({
  head: () => ({
    meta: [
      { title: "Domestic Construction — Navigator International" },
      { name: "description", content: "Navigator International's Domestic Construction team delivers end-to-end facility, infrastructure, and specialty construction services across the United States." },
      { property: "og:title", content: "Domestic Construction — Navigator International" },
      { property: "og:description", content: "Meet the team building world-class facilities for the DoD and federal partners across the U.S." },
    ],
  }),
  component: DomesticConstructionPage,
});

/* ---------- Local UI helpers (kept page-local to match home page style) ---------- */

function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={[
        "flex items-center justify-center bg-secondary/60 border border-dashed border-border text-muted-foreground text-xs uppercase tracking-widest",
        className,
      ].join(" ")}
    >
      [ {label} ]
    </div>
  );
}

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




/* ---------- Data ---------- */

const TEAM = [
  { name: "Sertac Demirezen", title: "Director, Domestic Construction", img: sertacDemirezen.url },
  { name: "Bill Baker", title: "Senior Project Manager", img: billBaker.url },
  { name: "Albert Patterson", title: "Field Operations Lead", img: albertPatterson.url },
];

const CAPABILITIES = [
  "Design-build and CMc delivery for federal and commercial clients",
  "Hardened facilities, motor pools, hangars, and shooting ranges",
  "Site development, paving, and underground utilities",
  "Renovation, modernization, and tenant fit-out",
  "Self-perform concrete, steel, and finishes with vetted trade partners",
  "Quality control, safety, and CQM-C compliance on every project",
];

const PROJECTS = [
  {
    title: "Hill AFB TAMS",
    location: "Utah",
    body: "Turnkey aircraft maintenance support facility including steel erection, crane lifts, and full envelope installation for the U.S. Air Force.",
    img: hillAfbTams.url,
    imgAlt: "Crane lifting a large steel roof truss at Hill AFB TAMS project site",
    to: "/projects/hill-afb",
  },
  {
    title: "Joint Base Facility Modernization",
    location: "Continental U.S.",
    body: "Full renovation of a multi-building operations complex including envelope, MEP, and secure spaces.",
    img: "project-jointbase.jpg",
  },
  {
    title: "Brigade Motor Pool Expansion",
    location: "Southeast Region",
    body: "Ground-up motor pool with maintenance bays, wash racks, and supporting site infrastructure.",
    img: "project-motorpool.jpg",
  },
];

/* ---------- Sections ---------- */

function Hero() {
  return (
    <section className="relative">
      <div className="relative min-h-[520px] overflow-hidden">
        <img
          src={domesticHero.url}
          alt="Crane lifting a large steel truss during a domestic construction project"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/95" />
        <SiteHeader />
        <div className="relative max-w-7xl mx-auto px-6 pt-44 pb-20">
          <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">Teams / Domestic Construction</p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">
            Building world-class facilities across the United States.
          </h1>
          <p className="text-foreground/85 max-w-2xl leading-relaxed mt-6 mb-8">
            Our Domestic Construction team partners with the Department of Defense, federal agencies,
            and commercial clients to deliver complex facilities on schedule, on budget, and to spec —
            from secure operations buildings to expeditionary infrastructure.
          </p>
          <GreenArrowButton>Work With Our Team</GreenArrowButton>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <SectionHeading>Leadership Team</SectionHeading>
          <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">
            Decades of combined experience in federal construction, project controls, and field operations.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((m) => (
            <div key={m.name} className="bg-card p-6 text-center">
              <div className="aspect-square w-full mb-5 rounded-full overflow-hidden">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-extrabold">{m.name}</h3>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mt-2">{m.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutAndCapabilities() {
  return (
    <section className="bg-card py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <SectionHeading>What We Do</SectionHeading>
          <p className="text-foreground/85 leading-relaxed mt-6 mb-4">
            Navigator International's Domestic Construction team self-performs and manages the full
            lifecycle of federal and commercial construction projects. We integrate pre-construction,
            estimating, field operations, and quality control under a single accountable team.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether the mission calls for a hardened facility, a hangar, a motor pool, or a campus-wide
            modernization, we bring the people, process, and trade partners to deliver it safely.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold mb-6">Core Capabilities</h3>
          <ul className="space-y-3">
            {CAPABILITIES.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <span className="mt-1 inline-flex w-5 h-5 items-center justify-center bg-primary text-primary-foreground shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
                <span className="text-foreground/90 leading-relaxed">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase() {
  return (
    <section className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <SectionHeading>Project Showcase</SectionHeading>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article key={p.title} className="bg-card flex flex-col">
              {p.img.startsWith("/__l5e/") ? (
                <img
                  src={p.img}
                  alt={(p as { imgAlt?: string }).imgAlt ?? p.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <ImagePlaceholder label={p.img} className="aspect-[4/3] w-full" />
              )}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-extrabold uppercase tracking-widest text-primary mb-2">{p.location}</p>
                <h3 className="text-xl font-extrabold mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{p.body}</p>
                {(p as { to?: string }).to ? (
                  <Link
                    to={(p as { to: string }).to}
                    className="mt-auto text-primary text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2"
                  >
                    View Project <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <a href="#" className="mt-auto text-primary text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2">
                    View Project <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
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
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to build with us?</h2>
          <p className="text-muted-foreground mt-2">Tell us about your project and our team will be in touch.</p>
        </div>
        <GreenArrowButton>Contact Us</GreenArrowButton>
      </div>
    </section>
  );
}

function DomesticConstructionPage() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <TeamSection />
      <AboutAndCapabilities />
      <ProjectShowcase />
      <CTASection />
      <SiteFooter />
    </main>
  );
}
