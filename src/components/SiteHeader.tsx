import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, Menu, X } from "lucide-react";
import niLogo from "@/assets/NI_Logo_-_White_Outline.png.asset.json";

type MegaItem = { name: string; desc: string; to?: string };

const MEGA_MENUS: Record<string, MegaItem[]> = {
  People: [
    { name: "Executive Team", desc: "Meet the seasoned leadership guiding Navigator International's mission worldwide.", to: "/executive-team" },
    { name: "About Us", desc: "Learn the story, values, and veteran-owned roots behind Navigator International.", to: "/about" },
    { name: "Careers", desc: "Join a team of professionals supporting the Department of Defense around the globe.", to: "/careers" },
  ],
  Teams: [
    { name: "Domestic Construction", desc: "Full-service construction for U.S. Government and commercial projects nationwide.", to: "/domestic-construction" },
    { name: "Global Construction", desc: "International construction expertise across the Middle East, Europe, Asia, and Africa.", to: "/global-construction" },
    { name: "Government Services", desc: "Programmatic logistics and contract support tailored for the Department of Defense.", to: "/government-services" },
    { name: "Procurement Services", desc: "Fabrication, paving, telecom, and sustainment services to round out every program.", to: "/procurement-services" },
  ],
  Projects: [
    { name: "Hill AFB TAMS", desc: "Turnkey aircraft maintenance support facility for the U.S. Air Force.", to: "/projects/hill-afb" },
    { name: "Aviation", desc: "Hangars, flight line facilities, and mission-ready aviation infrastructure.", to: "/projects/hill-afb" },
    { name: "Institutional", desc: "Schools, offices, and institutional facilities built to exacting standards.", to: "/projects/hill-afb" },
    { name: "Expeditionary Structures", desc: "Rapidly deployable structures engineered for austere and forward environments.", to: "/projects/hill-afb" },
  ],
};

const MENU_LABELS = ["People", "Teams", "Projects", "Contact"] as const;

function MegaPanel({ items }: { items: MegaItem[] }) {
  const [hovered, setHovered] = React.useState(0);
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] bg-background shadow-2xl flex border-t-2 border-primary">
      <ul className="w-1/2 bg-card">
        {items.map((s, i) => (
          <li
            key={s.name}
            onMouseEnter={() => setHovered(i)}
            className={[
              "border-b border-border/40",
              hovered === i ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10",
            ].join(" ")}
          >
            {s.to ? (
              <Link to={s.to} className="flex items-center justify-between px-6 py-4 text-sm font-semibold">
                <span>{s.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <div className="flex items-center justify-between px-6 py-4 text-sm font-semibold cursor-pointer">
                <span>{s.name}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="w-1/2 bg-background p-6">
        <p className="text-sm text-foreground border-l-2 border-primary pl-3 leading-relaxed">
          {items[hovered].desc}
        </p>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [expanded, setExpanded] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
  }, [mobileOpen]);

  return (
    <header className="absolute top-0 inset-x-0 z-30">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center py-3">
          <img src={niLogo.url} alt="Navigator International" className="h-10 w-auto" />
        </Link>

        <nav className="hidden md:flex items-stretch">
          {MENU_LABELS.map((label) => {
            const items = MEGA_MENUS[label];
            const hasMenu = !!items;
            return (
              <div
                key={label}
                className="relative"
                onMouseEnter={() => setOpenMenu(label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {hasMenu ? (
                  <a
                    href={`#${label.toLowerCase()}`}
                    className={[
                      "flex items-center gap-1 px-5 py-6 text-sm font-semibold transition-colors",
                      openMenu === label
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground/90 hover:bg-primary hover:text-primary-foreground",
                    ].join(" ")}
                  >
                    {label}
                    <span className="text-xs">▾</span>
                  </a>
                ) : (
                  <Link
                    to={label === "Contact" ? "/contact" : "/"}
                    className="flex items-center gap-1 px-5 py-6 text-sm font-semibold transition-colors text-foreground/90 hover:bg-primary hover:text-primary-foreground"
                  >
                    {label}
                  </Link>
                )}
                {openMenu === label && items && <MegaPanel items={items} />}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="hidden sm:flex w-10 h-10 rounded-full border-2 border-primary items-center justify-center text-primary"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-primary"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-background flex flex-col animate-fade-in">
          <div className="flex items-center justify-between px-6 py-3 border-b border-border">
            <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center">
              <img src={niLogo.url} alt="Navigator International" className="h-10 w-auto" />
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center text-primary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-2 py-4">
            {MENU_LABELS.map((label) => {
              const items = MEGA_MENUS[label];
              const isOpen = expanded === label;
              if (!items) {
                return (
                  <Link
                    key={label}
                    to={label === "Contact" ? "/contact" : "/"}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-4 text-base font-semibold border-b border-border/40"
                  >
                    {label}
                  </Link>
                );
              }
              return (
                <div key={label} className="border-b border-border/40">
                  <button
                    onClick={() => setExpanded(isOpen ? null : label)}
                    className="w-full flex items-center justify-between px-4 py-4 text-base font-semibold"
                  >
                    <span>{label}</span>
                    <span className={["text-xs transition-transform", isOpen ? "rotate-180" : ""].join(" ")}>▾</span>
                  </button>
                  {isOpen && (
                    <ul className="pb-2">
                      {items.map((it) =>
                        it.to ? (
                          <li key={it.name}>
                            <Link
                              to={it.to}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center justify-between px-8 py-3 text-sm text-foreground/90 hover:bg-primary/10"
                            >
                              <span>{it.name}</span>
                              <ArrowRight className="w-4 h-4 text-primary" />
                            </Link>
                          </li>
                        ) : (
                          <li
                            key={it.name}
                            className="flex items-center justify-between px-8 py-3 text-sm text-muted-foreground"
                          >
                            <span>{it.name}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
