import { createFileRoute } from "@tanstack/react-router";
import TeamPageTemplate from "@/components/TeamPageTemplate";
import sertacDemirezen from "@/assets/sertac-demirezen.webp.asset.json";
import billBaker from "@/assets/bill-baker.webp.asset.json";
import albertPatterson from "@/assets/albert-patterson.webp.asset.json";

export const Route = createFileRoute("/government-services")({
  head: () => ({
    meta: [
      { title: "Government Services — Navigator International" },
      { name: "description", content: "Programmatic logistics and contract support tailored for the Department of Defense." },
      { property: "og:title", content: "Government Services — Navigator International" },
      { property: "og:description", content: "Programmatic logistics and contract support tailored for the Department of Defense." },
    ],
  }),
  component: GovernmentServicesPage,
});

function GovernmentServicesPage() {
  return (
    <TeamPageTemplate
      eyebrow="Teams / Government Services"
      title="Programmatic support built for the Department of Defense."
      intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our Government Services team delivers contract, logistics, and sustainment support tailored to the mission."
      whatWeDo={[
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Navigator International provides end-to-end programmatic support for federal customers, integrating contracts, logistics, and operations.",
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Our team brings deep DoD experience across acquisition, sustainment, and technical services.",
      ]}
      capabilities={[
        "IDIQ and MATOC contract management",
        "Base operations support (BOS) and sustainment",
        "Logistics, warehousing, and property accountability",
        "Technical and professional services support",
        "Program management office (PMO) stand-up and support",
        "FAR/DFARS-compliant proposal and contract execution",
      ]}
      highlights={[
        { title: "BOS Support Contract", location: "Continental U.S.", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore." },
        { title: "Logistics Sustainment", location: "OCONUS", body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
        { title: "Technical Services Task Order", location: "Multiple Regions", body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      ]}
      leadershipBlurb="Program leaders with deep DoD acquisition, sustainment, and contract execution expertise."
      leadership={[
        { name: "Sertac Demirezen", title: "Director, Government Services", img: sertacDemirezen.url },
        { name: "Bill Baker", title: "Senior Contracts Manager", img: billBaker.url },
        { name: "Albert Patterson", title: "Program Operations Lead", img: albertPatterson.url },
      ]}
    />
  );
}
