import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import heroImg from "@/assets/domestic-hero.jpg.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Navigator International" },
      { name: "description", content: "Get in touch with Navigator International. Offices in Huntsville, Enterprise, and Istanbul." },
      { property: "og:title", content: "Contact — Navigator International" },
      { property: "og:description", content: "Reach out to our global team about your next project." },
    ],
  }),
  component: ContactPage,
});

const OFFICES = [
  { city: "Huntsville, AL", addr: "301 Franklin Street SE, Huntsville, AL 35801", phone: "(334) 348-1550", email: "huntsville@navigatorintl.com" },
  { city: "Enterprise, AL", addr: "500 East Lee Street, Enterprise, AL 36330", phone: "(334) 348-1550", email: "enterprise@navigatorintl.com" },
  { city: "Istanbul, Türkiye", addr: "Levent, 34330 Beşiktaş/İstanbul", phone: "+90 212 000 0000", email: "istanbul@navigatorintl.com" },
];

function ContactPage() {
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <main className="bg-background text-foreground">
      <section className="relative">
        <div className="relative min-h-[460px] overflow-hidden">
          <img src={heroImg.url} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/95" />
          <SiteHeader />
          <div className="relative max-w-7xl mx-auto px-6 pt-44 pb-16">
            <p className="text-primary font-extrabold tracking-[0.25em] uppercase text-xs mb-4">Get in Touch</p>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl">Let's build what's next.</h1>
            <p className="text-foreground/85 max-w-2xl leading-relaxed mt-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tell us about your project and our team will be in touch within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="inline-block relative mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold">Send us a message</h2>
              <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
            </div>
            {submitted ? (
              <div className="bg-card border border-primary p-8">
                <h3 className="text-xl font-extrabold mb-2">Thanks — we got it.</h3>
                <p className="text-muted-foreground">A member of our team will follow up shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="First name" name="first" />
                  <Field label="Last name" name="last" />
                </div>
                <Field label="Email" name="email" type="email" />
                <Field label="Company" name="company" required={false} />
                <Field label="Subject" name="subject" />
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-widest text-muted-foreground mb-2">Message</label>
                  <textarea required rows={5} className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                </div>
                <button type="submit" className="group inline-flex items-stretch text-sm font-extrabold tracking-widest uppercase border border-primary text-foreground">
                  <span className="px-6 py-3.5">Send Message</span>
                  <span className="flex items-center justify-center w-12 bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
              </form>
            )}
          </div>

          <div>
            <div className="inline-block relative mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold">Our Offices</h2>
              <span className="absolute left-0 -bottom-2 h-[3px] w-16 bg-primary" />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {OFFICES.map((o) => (
                <div key={o.city} className="bg-card p-6">
                  <h3 className="text-lg font-extrabold mb-3">{o.city}</h3>
                  <p className="text-sm text-muted-foreground flex items-start gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" /> {o.addr}
                  </p>
                  <p className="text-sm flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4 text-primary" /> {o.phone}
                  </p>
                  <p className="text-sm flex items-center gap-2 break-all">
                    <Mail className="w-4 h-4 text-primary" /> {o.email}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function Field({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-extrabold uppercase tracking-widest text-muted-foreground mb-2">{label}</label>
      <input id={name} name={name} type={type} required={required} className="w-full bg-card border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary" />
    </div>
  );
}
