import { createFileRoute } from "@tanstack/react-router";
import TeamPageTemplate from "@/components/TeamPageTemplate";
import sertacDemirezen from "@/assets/sertac-demirezen.webp.asset.json";
import billBaker from "@/assets/bill-baker.webp.asset.json";
import albertPatterson from "@/assets/albert-patterson.webp.asset.json";

export const Route = createFileRoute("/global-construction")({
  head: () => ({
    meta: [
      { title: "Global Construction — Navigator International" },
      { name: "description", content: "Navigator International's Global Construction team delivers international construction across the Middle East, Europe, Asia, and Africa." },
      { property: "og:title", content: "Global Construction — Navigator International" },
      { property: "og:description", content: "International construction expertise for U.S. Government and allied partners worldwide." },
    ],
  }),
  component: GlobalConstructionPage,
});

function GlobalConstructionPage() {
  return (
    <TeamPageTemplate
      eyebrow="Teams / Global Construction"
      title="Delivering construction excellence across the globe."
      intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our Global Construction team supports missions across the Middle East, Europe, Asia, and Africa with proven expertise in expeditionary and permanent facilities."
      whatWeDo={[
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Navigator International executes complex international construction programs on behalf of the Department of Defense and allied partners across four continents.",
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      ]}
      capabilities={[
        "OCONUS project management in complex regulatory environments",
        "Expeditionary construction in austere and contingency locations",
        "Host-nation coordination, permits, and customs logistics",
        "Design-build for embassies, bases, and mission facilities",
        "Force protection, hardened structures, and secure facilities",
        "Long-haul procurement and multi-modal freight coordination",
      ]}
      highlights={[
        { title: "Middle East Program", location: "CENTCOM AOR", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt." },
        { title: "European Partner Facility", location: "EUCOM AOR", body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo." },
        { title: "Indo-Pacific Support", location: "INDOPACOM AOR", body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
      ]}
      leadershipBlurb="Seasoned leaders with decades of experience delivering OCONUS construction across complex regulatory and security environments."
      leadership={[
        { name: "Sertac Demirezen", title: "Director, Global Construction", img: sertacDemirezen.url },
        { name: "Bill Baker", title: "Senior Program Manager", img: billBaker.url },
        { name: "Albert Patterson", title: "International Operations Lead", img: albertPatterson.url },
      ]}
    />
  );
}
