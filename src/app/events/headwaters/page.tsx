import type { Metadata } from "next";
import Link from "next/link";
import { EventsContent } from "@/components/sections/EventsContent";
import { breadcrumbJsonLd } from "@/lib/seo";

const path = "/events/headwaters";
const title = "Headwaters | The Living Water Network Gala";
const description =
  "Headwaters is Living Water Network’s black-tie, by-invitation gala, planned for Summer 2027. Get updates as details are confirmed.";

export const metadata: Metadata = {
  alternates: { canonical: path },
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Living Water Network" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-image.png"] },
};

export default function HeadwatersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([
            { name: "Events", path: "/events" },
            { name: "Headwaters", path },
          ])),
        }}
      />
      <nav aria-label="Event navigation" className="bg-navy px-4 pb-2 pt-16 text-white sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/events" className="inline-flex min-h-11 items-center underline underline-offset-4">
            ← All events
          </Link>
        </div>
      </nav>
      <EventsContent />
    </>
  );
}
