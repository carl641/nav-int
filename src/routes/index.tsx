import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import heroConstruction from "@/assets/hero-construction.jpg.asset.json";
import reviewsBanner from "@/assets/reviews-banner.jpg.asset.json";
import worldmap from "@/assets/worldmap.png.asset.json";
import aboutBackground from "@/assets/about-background.jpg.asset.json";
import legacyPhoto from "@/assets/legacy-photo.jpg.asset.json";
import projectFeature from "@/assets/project-feature.jpg.asset.json";
import logoVeteran from "@/assets/veteran-owned-busness.webp.asset.json";
import logoGsa from "@/assets/General-Services-Administration-Logo.webp.asset.json";
import logoItar from "@/assets/itar.webp.asset.json";
import logoHsv from "@/assets/hsvchamber.webp.asset.json";
import logoEnterprise from "@/assets/Enterprise-Chamber-of-Commerce.webp.asset.json";
import logoGenContractors from "@/assets/GenContractors.webp.asset.json";
import niFullLogo from "@/assets/Navigator_International_Original_Logo_with_White_Outline.png.asset.json";

const certLogos = [
  { src: logoVeteran.url, alt: "Alabama Veteran Owned Business" },
  { src: logoGsa.url, alt: "GSA Contract Holder" },
  { src: logoItar.url, alt: "ITAR Compliant" },
  { src: logoHsv.url, alt: "Huntsville/Madison County Chamber" },
  { src: logoEnterprise.url, alt: "Enterprise Chamber of Commerce" },
  { src: logoGenContractors.url, alt: "Alabama Licensing Board for General Contractors" },
];


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navigator International — Service Disabled, Veteran-Owned Business" },
      { name: "description", content: "Navigator International LLC (NI) is a Service Disabled, Veteran-Owned Business specializing in on-site programmatic logistic support for the Department of Defense." },
      { property: "og:title", content: "Navigator International" },
      { property: "og:description", content: "Build. Train. Sustain. — Global Service Disabled, Veteran-Owned Business partner to the DoD." },
    ],
  }),
  component: HomePage,
});

/* ---------- Shared bits ---------- */

function GreenArrowButton({ children, variant = "solid" }: { children: React.ReactNode; variant?: "solid" | "outline" }) {
  return (
    <button
      className={[
        "group inline-flex items-stretch text-sm font-extrabold tracking-widest uppercase",
        variant === "solid"
          ? "border border-primary text-foreground"
          : "border border-primary text-foreground",
      ].join(" ")}
    >
      <span className="px-6 py-3.5">{children}</span>
      <span className="flex items-center justify-center w-12 bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="w-5 h-5" />
      </span>
    </button>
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

function StarsDecor({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" aria-hidden>
      <path d="M30 10l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="currentColor" opacity=".9"/>
      <path d="M75 25l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="currentColor" opacity=".7"/>
      <path d="M95 55l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="currentColor" opacity=".5"/>
      <path d="M50 60l1 3 3 1-2 2 1 3-3-2-3 2 1-3-2-2 3-1z" fill="currentColor" opacity=".6"/>
    </svg>
  );
}

/* Image placeholder block — leave blanks for the user */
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

/* ---------- Sections ---------- */

/* ---------- Sections ---------- */


/* Section 1 — Hero + Build/Train/Sustain */
function HeroSection() {
  return (
    <section className="relative">
      <div className="relative min-h-[760px] overflow-hidden">
        <img
          src={heroConstruction.url}
          alt="Construction crew erecting a steel-framed facility with cranes and aerial lifts"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/90" />
        <SiteHeader />

        <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={niFullLogo.url}
              alt="Navigator International"
              className="mb-6 w-full max-w-lg h-auto"
            />
            <p className="text-foreground/85 max-w-lg leading-relaxed mb-8">
              is a Service Disabled, Veteran-Owned Business specializing in on-site
              programmatic logistic support to the Department of the Defense.
            </p>
            <GreenArrowButton>Contact Us</GreenArrowButton>
          </div>

          {/* Project carousel card */}
          <div className="relative">
            <button className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 text-foreground/70 hover:text-foreground">
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-foreground/70 hover:text-foreground">
              <ChevronRight className="w-8 h-8" />
            </button>
            <div className="bg-background/95 p-4 shadow-2xl max-w-md mx-auto">
              <img
                src={projectFeature.url}
                alt="Interior of a large steel-frame construction hangar with HVAC ducting"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-extrabold mb-2">Build</h3>
                <p className="font-bold text-sm mb-2">Total End to End Services</p>
                <p className="text-sm text-muted-foreground mb-4">
                  From office buildings to shooting ranges and motor pools, we provide customers
                  with world class capabilities.
                </p>
                <a href="#" className="text-primary text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 2 — Customer Reviews */
function ReviewsSection() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={reviewsBanner.url}
        alt="Steel structure framing viewed from below"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative pt-16 pb-0">
        <StarsDecor className="absolute top-4 right-10 w-32 text-foreground/80" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-10">
            <Quote className="w-10 h-10 text-muted-foreground/40 rotate-180" />
            <h2 className="text-4xl md:text-5xl font-extrabold">Customer Reviews</h2>
            <Quote className="w-10 h-10 text-muted-foreground/40" />
          </div>

          <div className="relative">
            <button className="absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 border border-primary p-2 text-foreground">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 border border-primary p-2 text-foreground">
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="italic text-foreground/90 leading-relaxed mb-6">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras eleifend tincidunt justo
              sit amet ultricies. Vivamus malesuada suscipit magna, ut mattis orci fringilla sit amet.
              Fusce euismod ligula sit amet arcu vehicula, sit amet vulputate nibh sagittis."
            </p>
            <p className="text-sm text-muted-foreground pb-16">— Lorem ipsum</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 3 — Global Reach */
function GlobalReachSection() {
  return (
    <section className="relative bg-background py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <img
          src={worldmap.url}
          alt="World map showing Navigator International project locations across the globe"
          className="aspect-[5/4] w-full object-contain"
        />
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Our Global Reach in<br />International Construction
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            In today's interconnected world, why settle for a local approach when you can work with a global construction company?{" "}
            <a className="text-foreground underline">Navigator International</a> excels in delivering international construction services across the United States, the Middle East, Europe, Asia, and Africa. As a leading international construction company, we are committed to overcoming the complexities of working in diverse regions, ensuring projects are executed precisely and efficiently. We understand that every region presents unique challenges and opportunities; our team is equipped to handle them all.
          </p>
          <GreenArrowButton>Learn More</GreenArrowButton>
        </div>
      </div>

      <StarsDecor className="absolute left-10 bottom-24 w-32 text-foreground/80" />

      {/* Certifications row */}
      <div className="relative mt-20 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-lg p-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 items-center">
          {certLogos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className="max-h-16 w-auto mx-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* Section 4 — Blogs + Legacy timeline */
function BlogsAndLegacySection() {
  const blogs = [
    { img: "blog-1.jpg", title: "Building Beyond Borders: Navigating the World of International Construction" },
    { img: "blog-2.jpg", title: "NI Representatives Attend Army Aviation Association of America (AAAA) Aviation Summit" },
    { img: "blog-3.jpg", title: "Navigator International, LLC Personnel Complete Safety Certification Training" },
  ];
  const decades = ["1960s","1970s","1980s","1990s","2000s","2010s","2020s","2025s"];
  return (
    <section className="bg-background py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading>Blogs</SectionHeading>
          <a href="#" className="text-sm font-bold underline underline-offset-4">View All</a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((b) => (
            <article key={b.title} className="bg-card">
              <ImagePlaceholder label={b.img} className="aspect-[4/3] w-full" />
              <div className="p-6">
                <h3 className="font-bold text-lg leading-snug mb-6 min-h-[84px]">{b.title}</h3>
                <a href="#" className="text-primary text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-2">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Legacy */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mt-28">
          <div className="flex items-stretch gap-0">
            <img
              src={legacyPhoto.url}
              alt="Cranes lifting a large steel truss frame during a legacy Navigator International project"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="hidden md:flex flex-col self-stretch justify-between py-4 pl-1">
              {decades.map((d, i) => (
                <span key={d} className={["text-xs font-bold whitespace-nowrap", i === 0 ? "text-primary" : "text-muted-foreground"].join(" ")}>
                  — {d}
                </span>
              ))}
            </div>
          </div>
          <div className="p-6">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Creating a Lasting Legacy</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras eleifend tincidunt justo sit amet ultricies. Vivamus malesuada suscipit magna, ut mattis orci fringilla sit amet. Fusce euismod ligula sit amet arcu vehicula, sit amet vulputate nibh sagittis. Nunc tempor, nunc sed gravida tristique, diam nisl blandit quam, nec convallis odio turpis non quam. Proin maximus ex eget leo facilisis pellentesque. Aliquam interdum volutpat ex quis venenatis. Curabitur pretium in velit non semper.
            </p>
            <GreenArrowButton>Learn More</GreenArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Section 5 — About + Footer */
function AboutAndFooterSection() {
  return (
    <section className="bg-background">
      <div className="relative min-h-[560px] overflow-hidden">
        <img
          src={aboutBackground.url}
          alt="Aerial view of a Navigator International large-span facility project site"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
        <StarsDecor className="absolute top-6 right-10 w-32 text-foreground/80" />

        <div className="relative max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-lg">
            <h2 className="text-5xl font-extrabold mb-6">About Us</h2>
            <p className="text-foreground/85 leading-relaxed mb-8">
              Navigator International LLC (NI) is a Service Disabled, Veteran-Owned Business specializing in on-site programmatic logistic support to the Department of the Defense. Our corporate headquarters is in Huntsville, AL. We have regional offices located in Enterprise AL and Istanbul Turkey.
            </p>
            <GreenArrowButton>Learn More</GreenArrowButton>
          </div>
        </div>
      </div>

      <SiteFooter />
    </section>
  );
}

function HomePage() {
  return (
    <main className="bg-background">
      <HeroSection />
      <ReviewsSection />
      <GlobalReachSection />
      <BlogsAndLegacySection />
      <AboutAndFooterSection />
    </main>
  );
}
