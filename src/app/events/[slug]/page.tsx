import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrunchPage } from "@/components/events/BrunchPage";
import { RetreatPage } from "@/components/events/RetreatPage";
import {
  COHOST_LINE,
  COHOSTS,
  getPartnerEvent,
  partnerEventPath,
  visiblePartnerEvents,
} from "@/lib/partner-events";
import { breadcrumbJsonLd, canonical } from "@/lib/seo";

type Props = { params: { slug: string } };

export const dynamicParams = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lwnetwork.org";

export function generateStaticParams() {
  return visiblePartnerEvents().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const event = getPartnerEvent(params.slug);
  if (!event) return {};
  const title = `The Masculine Journey: ${event.name}`;
  const where =
    event.kind === "brunch" ? `${event.venue} ${event.neighborhood}` : event.region;
  const description = `${COHOST_LINE}. ${event.dateLabel} · ${where}. ${event.tagline}`;
  return {
    ...canonical(partnerEventPath(event)),
    title,
    description,
    // The retreat is blocked from public launch: keep it out of search results.
    ...(event.kind === "retreat" && event.launchStatus === "blocked"
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: { title, description, type: "website" },
    twitter: { title, description, card: "summary_large_image" },
  };
}

function eventJsonLd(slug: string) {
  const event = getPartnerEvent(slug);
  // Structured data only for the brunch: its venue and ticket prices are public and verified.
  if (!event || event.kind !== "brunch") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `The Masculine Journey: ${event.name} at ${event.venue} ${event.neighborhood.split(",")[0]}`,
    description: event.tagline,
    startDate: event.startISO,
    endDate: event.endISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${SITE_URL}${partnerEventPath(event)}`,
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        streetAddress: "3101 Piedmont Rd NE",
        addressLocality: "Atlanta",
        addressRegion: "GA",
        postalCode: "30305",
        addressCountry: "US",
      },
    },
    organizer: COHOSTS.map((h) => ({ "@type": "Organization", name: h.name })),
    offers: event.tickets.map((t) => ({
      "@type": "Offer",
      name: t.name,
      price: t.price,
      priceCurrency: "USD",
      url: event.lumaUrl,
      availability: "https://schema.org/InStock",
    })),
  };
}

export default function PartnerEventPage({ params }: Props) {
  const event = getPartnerEvent(params.slug);
  if (!event) notFound();
  const eventLd = eventJsonLd(params.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Events", path: "/events" },
              { name: event.name, path: partnerEventPath(event) },
            ]),
          ),
        }}
      />
      {eventLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }}
        />
      )}
      {event.kind === "brunch" ? <BrunchPage event={event} /> : <RetreatPage event={event} />}
    </>
  );
}
