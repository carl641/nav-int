import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Globe2, ShieldCheck, HeartHandshake, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import heroImg from "@/assets/domestic-hero.jpg.asset.json";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Navigator International" },
      { name: "description", content: "Join a veteran-owned team delivering mission-critical construction and services worldwide." },
      { property: "og:title", content: "Careers — Navigator International" },
      { property: "og:description", content: "Explore open roles across our global offices and mission teams." },
    ],
  }),
  component: CareersPage,
});

const VALUES = [
  { icon: ShieldCheck, title: "Mission First", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duty, discipline, and delivery on every project." },
  { icon: Globe2, title: "Global Reach", body: "Ut enim ad minim veniam, quis nostrud exercitation. Work across three offices and five continents." },
  { icon: HeartHandshake, title: "Veteran-Led Culture", body: "Duis aute irure dolor in reprehenderit. Built by veterans, for teams that value service." },
  { icon: Briefcase, title: "Career Growth", body: "Excepteur sint occaecat cupidatat non proident. Invest in your craft with training and advancement." },
];

const OPENINGS = [
  { title: "Project Manager, Construction", location: "Huntsville, AL", type: "Full-time" },
  { title: "Site Superintendent", location: "Hill AFB, UT", type: "Full-time" },
  { title: "Contracts Administrator", location: "Enterprise, AL", type: "Full-time" },
  { title: "Procurement Specialist", location: "Istanbul, Türkiye", type: "Full-time" },
  { title: "Estimator", location: "Huntsville, AL", type: "Full-time" },
];

function CareersPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative">
        <div className="relative min-h-[520px] overflow-hidden">
          <img src={heroImg.url} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/95" />
          <SiteHeader />
          <div className="relative max-w-7xl mx-auto px-6 pt-44 pb-20">
            <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">People / Careers</p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">Build your career on a mission that matters.</h1>
            <p className="text-foreground/85 max-w-2xl leading-relaxed mt-6 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Join a veteran-owned team delivering construction, logistics, and procurement wherever the mission takes us.
            </p>
            <a href="#openings" className="group inline-flex items-stretch text-sm font-extrabold tracking-widest uppercase border border-primary text-foreground">
              <span className="px-6 py-3.5">See Open Roles</span>
              <span className="flex items-center justify-center w-12 bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-5 h-5" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-block relative mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold">Why Navigator</h2>
            <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-card p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="openings" className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-block relative mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold">Open Positions</h2>
            <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {OPENINGS.map((job) => (
              <li key={job.title} className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6">
                <div>
                  <h3 className="text-xl font-extrabold">{job.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> {job.location} · {job.type}
                  </p>
                </div>
                <Link to="/contact" className="group inline-flex items-stretch text-xs font-extrabold tracking-widest uppercase border border-primary text-foreground self-start md:self-auto">
                  <span className="px-5 py-3">Apply</span>
                  <span className="flex items-center justify-center w-10 bg-primary text-primary-foreground">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground mt-8">
            Don't see the right fit? <Link to="/contact" className="text-primary font-bold">Send us your resume</Link>.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
