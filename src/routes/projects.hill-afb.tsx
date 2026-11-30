import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Calendar, Building2, X, ChevronLeft, ChevronRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import hero from "@/assets/hill-afb-tams.jpg.asset.json";
import g1 from "@/assets/hill-041a0038.jpg.asset.json";
import g2 from "@/assets/hill-041a0042.jpg.asset.json";
import g3 from "@/assets/hill-041a0066.jpg.asset.json";
import g4 from "@/assets/hill-041a0294.jpg.asset.json";
import g5 from "@/assets/hill-041a0289.jpg.asset.json";
import g6 from "@/assets/hill-041a0330.jpg.asset.json";
import g7 from "@/assets/hill-041a0340-b.jpg.asset.json";
import g8 from "@/assets/hill-041a0351.jpg.asset.json";
import g9 from "@/assets/hill-img_0521.jpg.asset.json";
import g10 from "@/assets/hill-041a0387.jpg.asset.json";
import g11 from "@/assets/hill-041a0328.jpg.asset.json";
import g12 from "@/assets/hill-img_0527.jpg.asset.json";
import g13 from "@/assets/hill-img_0531.jpg.asset.json";
import g14 from "@/assets/hill-img_0536.jpg.asset.json";

export const Route = createFileRoute("/projects/hill-afb")({
  head: () => ({
    meta: [
      { title: "Hill AFB TAMS — Navigator International" },
      { name: "description", content: "Turnkey aircraft maintenance support facility at Hill Air Force Base — site work, steel erection, crane lifts, and full envelope installation for the U.S. Air Force." },
      { property: "og:title", content: "Hill AFB TAMS — Navigator International" },
      { property: "og:description", content: "Inside Navigator International's Hill AFB TAMS project for the U.S. Air Force." },
      { property: "og:image", content: hero.url },
    ],
  }),
  component: HillAfbPage,
});

const GALLERY = [
  { src: g1.url, alt: "Foundation excavation and rebar formwork with mountains in background" },
  { src: g2.url, alt: "Precast trench drain installation along the apron" },
  { src: g3.url, alt: "Detail of poured trench drain forms and rebar cage" },
  { src: g4.url, alt: "Steel hangar superstructure under erection at dusk" },
  { src: g5.url, alt: "Wide view of the hangar steel frame at twilight" },
  { src: g6.url, alt: "Interior view of the completed roof trusses against a blue sky" },
  { src: g7.url, alt: "Crane lifting a curved roof section into place" },
  { src: g8.url, alt: "Liebherr LR 1250 crawler crane rigging a steel truss" },
  { src: g9.url, alt: "Interior hangar door installation with man-lift" },
  { src: g10.url, alt: "Completed hangar shell with crane on overcast day" },
  { src: g11.url, alt: "Snowy exterior corridor between completed hangar bays" },
  { src: g12.url, alt: "Large hangar door viewed from inside the finished structure" },
  { src: g13.url, alt: "Interior tunnel-like steel framing view through the completed bay" },
  { src: g14.url, alt: "Wide interior view of the completed aircraft maintenance bay" },
];


function GallerySection() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);
  const [lightbox, setLightbox] = React.useState<number | null>(null);
  const SPEED = 30; // px/sec

  // Continuous auto-scroll using rAF on a duplicated track
  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && lightbox === null) {
        const half = el.scrollWidth / 2;
        el.scrollLeft += SPEED * dt;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, lightbox]);

  // Lightbox keyboard nav
  React.useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? 0 : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? 0 : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const loop = [...GALLERY, ...GALLERY];

  return (
    <section className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="inline-block relative">
          <h2 className="text-3xl md:text-4xl font-extrabold">Project Gallery</h2>
          <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
        </div>
        <p className="text-muted-foreground mt-6 max-w-xl">
          Progress photos from foundations to completed envelope. Hover to pause, click any image to enlarge.
        </p>
      </div>
      <div
        className="relative group [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-hidden px-6 pb-2"
        >
          {loop.map((img, i) => (
            <figure
              key={i}
              onClick={() => setLightbox(i % GALLERY.length)}
              className="shrink-0 w-[80%] sm:w-[55%] md:w-[40%] lg:w-[30%] bg-card cursor-zoom-in group/card"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
          >
            <X className="w-5 h-5" />
          </button>
          <button
            aria-label="Previous"
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? 0 : (i - 1 + GALLERY.length) % GALLERY.length)); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            aria-label="Next"
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? 0 : (i + 1) % GALLERY.length)); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY[lightbox].src}
              alt={GALLERY[lightbox].alt}
              className="w-full max-h-[80vh] object-contain"
            />
            <figcaption className="text-center text-sm text-muted-foreground mt-4">
              {GALLERY[lightbox].alt} <span className="ml-2 opacity-60">({lightbox + 1} / {GALLERY.length})</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function HillAfbPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative min-h-[560px] overflow-hidden">
        <img src={hero.url} alt="Crane lifting a large steel roof truss at Hill AFB TAMS" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/95" />
        <SiteHeader />
        <div className="relative max-w-7xl mx-auto px-6 pt-44 pb-20">
          <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">
            <Link to="/domestic-construction" className="hover:underline">Projects</Link> / Hill AFB TAMS
          </p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">
            Hill AFB TAMS
          </h1>
          <p className="text-foreground/85 max-w-2xl leading-relaxed mt-6">
            A turnkey aircraft maintenance support facility delivered for the U.S. Air Force —
            site development, foundations, structural steel, and full envelope installation.
          </p>
          <div className="flex flex-wrap gap-6 mt-8 text-sm">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Hill Air Force Base, Utah</div>
            <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-primary" /> U.S. Air Force</div>
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> 2024 – 2025</div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-card py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-5 leading-relaxed text-foreground/90">
            <div className="inline-block relative mb-2">
              <h2 className="text-3xl md:text-4xl font-extrabold">Project Overview</h2>
              <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
            </div>
            <p className="mt-6">
              The Hill AFB TAMS (Tactical Aircraft Maintenance Support) project delivered a
              mission-critical maintenance facility on an active flight line. Navigator
              International self-performed and managed the full lifecycle — from site work and
              deep foundations to structural steel erection and full building envelope.
            </p>
            <p>
              Crews installed precast trench drains and apron infrastructure, set
              cast-in-place foundations and grade beams, then erected the long-span steel
              superstructure using a Liebherr LR 1250 crawler crane. Roof trusses and curved
              eave sections were rigged and flown into place across multiple lifts during a
              compressed winter schedule.
            </p>
            <p>
              The completed facility provides the U.S. Air Force with a hardened, climate-
              controlled hangar capable of supporting heavy maintenance operations year-round.
            </p>
          </div>
          <aside className="bg-background border border-border p-6 h-fit">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-primary mb-4">Scope</h3>
            <ul className="space-y-3 text-sm">
              {[
                "Site work & utilities",
                "Precast trench drains",
                "Cast-in-place foundations",
                "Structural steel erection",
                "Heavy crane lifts",
                "Building envelope & roofing",
                "Hangar door installation",
              ].map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 bg-primary shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Scrolling Gallery */}
      <GallerySection />


      {/* CTA */}
      <section className="bg-card py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold">Have a mission-critical facility to build?</h3>
            <p className="text-muted-foreground mt-2">Talk to our Domestic Construction team.</p>
          </div>
          <Link to="/domestic-construction" className="group inline-flex items-stretch text-sm font-extrabold tracking-widest uppercase border border-primary text-foreground">
            <span className="px-6 py-3.5">Meet the Team</span>
            <span className="flex items-center justify-center w-12 bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
