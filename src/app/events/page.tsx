import type { Metadata } from "next";
import { PartnerEventsIndex } from "@/components/sections/PartnerEvents";
import { EventsContent } from "@/components/sections/EventsContent";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/events" },
  title: "Events",
  description:
    "Upcoming Living Water Network events: The Masculine Journey brunch and cabin retreat, co-hosted by Living Water Network and Malchut Impact Collective, and Headwaters, the Living Water Network Gala.",
  openGraph: {
    title: "Events",
    description:
      "The Masculine Journey, co-hosted by Living Water Network and Malchut Impact Collective, and the Headwaters gala.",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Living Water Network" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events",
    description:
      "The Masculine Journey, co-hosted by Living Water Network and Malchut Impact Collective, and the Headwaters gala.",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Living Water Network" }],
  },
};

export default function EventsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Events", path: "/events" }])),
        }}
      />
      <PartnerEventsIndex />
      <EventsContent />
    </>
  );
}
