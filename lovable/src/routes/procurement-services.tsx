import { createFileRoute } from "@tanstack/react-router";
import TeamPageTemplate from "@/components/TeamPageTemplate";
import sertacDemirezen from "@/assets/sertac-demirezen.webp.asset.json";
import billBaker from "@/assets/bill-baker.webp.asset.json";
import albertPatterson from "@/assets/albert-patterson.webp.asset.json";

export const Route = createFileRoute("/procurement-services")({
  head: () => ({
    meta: [
      { title: "Procurement Services — Navigator International" },
      { name: "description", content: "Fabrication, paving, telecom, and sustainment services to round out every program." },
      { property: "og:title", content: "Procurement Services — Navigator International" },
      { property: "og:description", content: "Fabrication, paving, telecom, and sustainment services to round out every program." },
    ],
  }),
  component: ProcurementServicesPage,
});

function ProcurementServicesPage() {
  return (
    <TeamPageTemplate
      eyebrow="Teams / Procurement Services"
      title="Sourcing and self-perform capabilities that round out every program."
      intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our Procurement Services team provides fabrication, paving, telecom, and sustainment capabilities that keep programs moving."
      whatWeDo={[
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Navigator International integrates strategic sourcing with self-perform trades so mission-critical work is never bottlenecked by a vendor gap.",
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. From long-lead equipment to specialty fabrication, we source, deliver, and install.",
      ]}
      capabilities={[
        "Strategic sourcing and vendor qualification",
        "Custom fabrication and modular assemblies",
        "Paving, site work, and asphalt operations",
        "Telecom, ISP/OSP, and low-voltage installations",
        "Sustainment, maintenance, and facilities support",
        "Global freight, customs, and delivery coordination",
      ]}
      highlights={[
        { title: "Long-Lead Equipment Package", location: "CONUS", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore." },
        { title: "Airfield Paving", location: "Southeast Region", body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
        { title: "Telecom Infrastructure", location: "Multiple Sites", body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      ]}
      leadershipBlurb="Sourcing and self-perform leaders who keep programs moving from procurement through installation."
      leadership={[
        { name: "Sertac Demirezen", title: "Director, Procurement Services", img: sertacDemirezen.url },
        { name: "Bill Baker", title: "Sourcing & Fabrication Manager", img: billBaker.url },
        { name: "Albert Patterson", title: "Field Services Lead", img: albertPatterson.url },
      ]}
    />
  );
}
