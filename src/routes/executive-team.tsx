import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import sertacDemirezen from "@/assets/sertac-demirezen.webp.asset.json";
import billBaker from "@/assets/bill-baker.webp.asset.json";
import albertPatterson from "@/assets/albert-patterson.webp.asset.json";

export const Route = createFileRoute("/executive-team")({
  head: () => ({
    meta: [
      { title: "Executive Team — Navigator International" },
      { name: "description", content: "Meet Navigator International's executive leadership and the directors of each operating department." },
      { property: "og:title", content: "Executive Team — Navigator International" },
      { property: "og:description", content: "The seasoned leaders and department directors guiding Navigator International's mission worldwide." },
    ],
  }),
  component: ExecutiveTeamPage,
});

type Leader = { name: string; title: string; img: string; bio?: string };

const CEO: Leader = {
  name: "Albert Patterson",
  title: "Chief Executive Officer",
  img: albertPatterson.url,
  bio: "Sets the strategic vision and stewards every client relationship across Navigator International's global portfolio.",
};

const C_SUITE: Leader[] = [
  { name: "Bill Baker", title: "Chief Operating Officer", img: billBaker.url, bio: "Owns delivery excellence across construction, government services, and procurement." },
  { name: "Sertac Demirezen", title: "Chief Financial Officer", img: sertacDemirezen.url, bio: "Leads finance, contracts, and corporate compliance across every program." },
];

const DEPARTMENTS: { department: string; lead: Leader }[] = [
  { department: "Domestic Construction", lead: { name: "Sertac Demirezen", title: "Director, Domestic Construction", img: sertacDemirezen.url } },
  { department: "Global Construction", lead: { name: "Bill Baker", title: "Director, Global Construction", img: billBaker.url } },
  { department: "Government Services", lead: { name: "Bill Baker", title: "Director, Government Services", img: billBaker.url } },
  { department: "Procurement Services", lead: { name: "Sertac Demirezen", title: "Director, Procurement Services", img: sertacDemirezen.url } },
];

function LeaderCard({ leader, accent = false }: { leader: Leader; accent?: boolean }) {
  return (
    <div
      className={[
        "relative flex flex-col items-center text-center px-6 py-6 border transition-colors",
        accent
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-card border-border hover:border-primary",
      ].join(" ")}
    >
      <div className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-primary/60 mb-4">
        <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-base font-extrabold leading-tight">{leader.name}</h3>
      <p
        className={[
          "text-[11px] font-bold uppercase tracking-widest mt-1",
          accent ? "text-primary-foreground/85" : "text-primary",
        ].join(" ")}
      >
        {leader.title}
      </p>
      {leader.bio && (
        <p
          className={[
            "text-xs leading-relaxed mt-3",
            accent ? "text-primary-foreground/90" : "text-muted-foreground",
          ].join(" ")}
        >
          {leader.bio}
        </p>
      )}
    </div>
  );
}

function ExecutiveTeamPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative bg-secondary/30 border-b border-border">
        <SiteHeader />
        <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-16">
          <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">People / Executive Team</p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">
            The leaders steering Navigator International.
          </h1>
          <p className="text-foreground/80 max-w-2xl leading-relaxed mt-6">
            A veteran-led team of executives and department directors accountable end to end for every
            program we deliver. The chart below shows how our leadership is organized across the company.
          </p>
        </div>
      </section>

      {/* Org chart */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="inline-block relative mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold">Organizational Chart</h2>
            <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
          </div>

          {/* CEO */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <LeaderCard leader={CEO} accent />
            </div>
          </div>

          {/* Connector down */}
          <div className="flex justify-center">
            <div className="w-px h-10 bg-primary/60" />
          </div>

          {/* C-suite row */}
          <div className="relative">
            {/* Horizontal spine */}
            <div className="hidden md:block absolute top-0 left-1/4 right-1/4 h-px bg-primary/60" />
            <div className="grid md:grid-cols-2 gap-6 md:gap-10 max-w-3xl mx-auto pt-0">
              {C_SUITE.map((leader) => (
                <div key={leader.name} className="relative">
                  <div className="hidden md:block absolute -top-0 left-1/2 w-px h-6 bg-primary/60" />
                  <div className="pt-6">
                    <LeaderCard leader={leader} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connector down */}
          <div className="flex justify-center mt-4">
            <div className="w-px h-10 bg-primary/60" />
          </div>

          {/* Departments header bar */}
          <div className="text-center mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-primary">Department Directors</p>
          </div>

          {/* Departments row */}
          <div className="relative">
            <div className="hidden lg:block absolute top-0 left-[12.5%] right-[12.5%] h-px bg-primary/60" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DEPARTMENTS.map(({ department, lead }) => (
                <div key={department} className="relative">
                  <div className="hidden lg:block absolute -top-0 left-1/2 w-px h-6 bg-primary/60" />
                  <div className="pt-6 flex flex-col">
                    <div className="bg-secondary/60 border border-border px-4 py-2 text-center text-[11px] font-extrabold uppercase tracking-widest text-foreground/80 mb-3">
                      {department}
                    </div>
                    <LeaderCard leader={lead} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section className="bg-card border-t border-border py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold">One team. One accountability chain.</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            Every program at Navigator International rolls up to a director, and every director rolls up
            to the executive team. Clear lines of ownership mean faster decisions and predictable delivery.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
