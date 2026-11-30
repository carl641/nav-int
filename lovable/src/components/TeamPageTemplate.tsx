import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import domesticHero from "@/assets/domestic-hero.jpg.asset.json";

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

export type TeamMember = { name: string; title: string; img: string };

export type TeamPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  whatWeDo: string[];
  capabilities: string[];
  highlights: { title: string; location: string; body: string }[];
  leadership: TeamMember[];
  leadershipBlurb?: string;
};

export function TeamPageTemplate({ eyebrow, title, intro, whatWeDo, capabilities, highlights, leadership, leadershipBlurb }: TeamPageProps) {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative">
        <div className="relative min-h-[520px] overflow-hidden">
          <img
            src={domesticHero.url}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/95" />
          <SiteHeader />
          <div className="relative max-w-7xl mx-auto px-6 pt-44 pb-20">
            <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">{eyebrow}</p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">{title}</h1>
            <p className="text-foreground/85 max-w-2xl leading-relaxed mt-6 mb-8">{intro}</p>
            <GreenArrowButton>Work With Our Team</GreenArrowButton>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <SectionHeading>Leadership Team</SectionHeading>
            {leadershipBlurb && (
              <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">{leadershipBlurb}</p>
            )}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((m) => (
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

      {/* What we do + capabilities */}
      <section className="bg-card py-20">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading>What We Do</SectionHeading>
            {whatWeDo.map((p, i) => (
              <p key={i} className={i === 0 ? "text-foreground/85 leading-relaxed mt-6 mb-4" : "text-muted-foreground leading-relaxed mb-4"}>
                {p}
              </p>
            ))}
          </div>
          <div>
            <h3 className="text-2xl font-extrabold mb-6">Core Capabilities</h3>
            <ul className="space-y-3">
              {capabilities.map((c) => (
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

      {/* Highlights */}
      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <SectionHeading>Highlights</SectionHeading>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((p) => (
              <article key={p.title} className="bg-card flex flex-col">
                <div className="aspect-[4/3] w-full flex items-center justify-center bg-secondary/60 border border-dashed border-border text-muted-foreground text-xs uppercase tracking-widest">
                  [ Image ]
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-primary mb-2">{p.location}</p>
                  <h3 className="text-xl font-extrabold mb-3">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{p.body}</p>
                  <a href="#" className="mt-auto text-primary text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card py-16">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Ready to work with us?</h2>
            <p className="text-muted-foreground mt-2">Tell us about your project and our team will be in touch.</p>
          </div>
          <GreenArrowButton>Contact Us</GreenArrowButton>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export default TeamPageTemplate;
