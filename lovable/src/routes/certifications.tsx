import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import logoVeteran from "@/assets/veteran-owned-busness.webp.asset.json";
import logoSdvosb from "@/assets/sdvosb.webp.asset.json";
import logoGsa from "@/assets/General-Services-Administration-Logo.webp.asset.json";
import logoItar from "@/assets/itar.webp.asset.json";
import logoHsv from "@/assets/hsvchamber.webp.asset.json";
import logoEnterprise from "@/assets/Enterprise-Chamber-of-Commerce.webp.asset.json";
import logoGenContractors from "@/assets/GenContractors.webp.asset.json";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Navigator International" },
      { name: "description", content: "Navigator International is a certified Service Disabled, Veteran-Owned Business, GSA Contract Holder, and active member of multiple chambers of commerce and industry associations." },
      { property: "og:title", content: "Certifications — Navigator International" },
      { property: "og:description", content: "Explore Navigator International's certifications, memberships, and industry credentials." },
    ],
  }),
  component: CertificationsPage,
});

const CERTS = [
  {
    title: "Alabama Veteran Owned Business",
    src: logoVeteran.url,
    description:
      "Recognized by the State of Alabama as a Veteran-Owned Business, reflecting our commitment to hiring, supporting, and empowering veterans across our operations.",
  },
  {
    title: "Service-Disabled Veteran-Owned Business",
    src: logoSdvosb.url,
    description:
      "Certified Service Disabled, Veteran-Owned Business through the U.S. Department of Veterans Affairs. This status allows us to participate in federal set-aside programs and prime/subcontracting opportunities with the Department of Defense and other federal agencies.",
  },
  {
    title: "GSA Contract Holder",
    src: logoGsa.url,
    description:
      "Holds an active GSA Multiple Award Schedule (MAS) contract, enabling streamlined procurement for federal clients under pre-negotiated terms, rates, and compliance standards.",
  },
  {
    title: "ITAR Compliant",
    src: logoItar.url,
    description:
      "Maintains full compliance with the International Traffic in Arms Regulations (ITAR), ensuring controlled technical data, defense articles, and services are handled with required security and oversight.",
  },
  {
    title: "Huntsville / Madison County Chamber of Commerce",
    src: logoHsv.url,
    description:
      "Active member of the Huntsville/Madison County Chamber, connecting with the region's defense, aerospace, and technology ecosystem.",
  },
  {
    title: "Enterprise Chamber of Commerce",
    src: logoEnterprise.url,
    description:
      "Proud member of the Enterprise Chamber of Commerce, supporting local business growth and workforce development in the Wiregrass region.",
  },
  {
    title: "Alabama Licensing Board for General Contractors",
    src: logoGenContractors.url,
    description:
      "Licensed by the Alabama Licensing Board for General Contractors, authorizing us to perform commercial and industrial construction across the state and on federal installations.",
  },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block relative">
      <h2 className="text-4xl md:text-5xl font-extrabold">{children}</h2>
      <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
    </div>
  );
}

function CertificationsPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative min-h-[420px] flex items-center bg-card">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,var(--primary),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
          <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">
            About Us
          </p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl mb-6">
            Certifications &amp; Memberships
          </h1>
          <p className="text-foreground/85 max-w-2xl leading-relaxed">
            Navigator International maintains the certifications, licenses, and
            industry memberships that qualify us to work with the Department of
            Defense, federal agencies, and commercial partners — and that reflect
            our commitment to integrity, compliance, and excellence.
          </p>
        </div>
      </section>

      <SiteHeader />

      {/* Certifications Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <SectionHeading>Our Credentials</SectionHeading>
            <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">
              Each certification and membership represents a standard we hold
              ourselves to — in safety, security, contracting, and community
              engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTS.map((cert) => (
              <article
                key={cert.title}
                className="bg-card p-8 flex flex-col items-center text-center"
              >
                <div className="h-20 flex items-center justify-center mb-6">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
                <h3 className="text-lg font-extrabold mb-4">{cert.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-card py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Questions about our qualifications?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team is happy to provide documentation, past performance
            references, or capability statements for your procurement review.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm font-extrabold tracking-widest uppercase border border-primary px-6 py-3.5 hover:bg-primary/10 transition-colors"
          >
            Contact Our Team
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
