import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PartnerEventsIndex } from "@/components/sections/PartnerEvents";
import { breadcrumbJsonLd } from "@/lib/seo";

const description =
  "Find your next Living Water Network gathering, from meals and conversations to Headwaters, the Living Water Network Gala.";

export const metadata: Metadata = {
  alternates: { canonical: "/events" },
  title: "Events",
  description,
  openGraph: {
    title: "Events",
    description,
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Living Water Network" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events",
    description,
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
      <header className="bg-navy px-4 pb-14 pt-20 text-white sm:px-6 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <p className="section-label !text-spring">Living Water Network Events</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-tight md:text-7xl">
            There&apos;s a place for you here.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Welcome to Living Water Network. Join us around the table for honest conversation,
            make space to grow in your faith, and celebrate what God is building in our community.
          </p>
          <a href="#upcoming-events" className="mt-7 inline-flex min-h-11 items-center rounded-md bg-white px-5 font-semibold text-navy hover:bg-mist">
            Explore upcoming events
          </a>
        </div>
      </header>
      <PartnerEventsIndex />
      <section aria-labelledby="headwaters-heading" className="bg-mist px-4 pb-16 sm:px-6 md:pb-20">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#102a40] to-[#060f1a] text-white md:grid-cols-[1fr_1.08fr]">
          <figure className="relative min-h-52 overflow-hidden bg-navy sm:min-h-64 md:min-h-full">
            <Image
              src="/images/outdoor-night-gathering.jpg"
              alt="Guests gather under string lights at an earlier community event"
              fill
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-md bg-[#060f1a]/90 px-3 py-2 text-xs font-medium text-white">
              From an earlier community gathering
            </figcaption>
          </figure>
          <div className="px-6 py-9 sm:px-10 md:py-12">
            <p className="section-label !text-spring">Living Water Network Gala</p>
            <h2 id="headwaters-heading" className="mt-3 font-serif text-4xl font-semibold md:text-5xl">Headwaters</h2>
            <p className="mt-3 text-sm font-semibold text-white/90">Planned for Summer 2027 · Black tie · By invitation</p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/85">
              An evening to celebrate what God has built and share what&apos;s next for Living Water Network.
              Dates and venue will be shared once confirmed.
            </p>
            <Link href="/events/headwaters" className="mt-6 inline-flex min-h-11 items-center rounded-md border border-white/60 px-5 font-semibold text-white hover:bg-white/15">
              Explore Headwaters
            </Link>
            <Link id="notify" href="/events/headwaters#notify" className="ml-0 mt-3 inline-flex min-h-11 scroll-mt-24 items-center rounded-md px-3 font-semibold text-spring underline underline-offset-4 sm:ml-3">
              Get Gala updates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
