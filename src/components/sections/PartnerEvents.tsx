import Image from "next/image";
import Link from "next/link";
import {
  COHOST_LINE,
  brunchEvent,
  formatUSD,
  isRetreatPublic,
  partnerEventPath,
  retreatEvent,
} from "@/lib/partner-events";

export function PartnerEventsIndex() {
  const showRetreat = isRetreatPublic();
  return (
    <section id="upcoming-events" aria-labelledby="partner-events-heading" className="scroll-mt-20 bg-mist px-4 pb-16 pt-12 sm:px-6 md:pb-20 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <p className="section-label !text-deep-sea">Gather with us</p>
        <h2 id="partner-events-heading" className="section-heading mt-3">
          Upcoming events
        </h2>
        <p className="mt-6 text-2xl font-semibold">The Masculine Journey</p>
        <p className="section-subheading">
          A series for honest conversation about faith, family and leadership. {COHOST_LINE}.
        </p>

        <div className={`mt-8 grid gap-6 ${showRetreat ? "md:grid-cols-2" : ""}`}>
          {/* Brunch: warm, tableside */}
          <Link
            href={partnerEventPath(brunchEvent)}
            aria-label={`Men’s Brunch at Fogo de Chão Buckhead, ${brunchEvent.dateLabel}. Tickets from ${formatUSD(brunchEvent.priceFrom)}`}
            className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-[#1a100b] p-6 text-[#fbf3e4] sm:p-8"
          >
            <Image
              src={brunchEvent.hero.src}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              style={{ objectPosition: brunchEvent.hero.position }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1a100b] via-[#1a100b]/70 to-[#1a100b]/20" />
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3c06a]">
              <time dateTime={brunchEvent.dateTime}>Sat, Jan 16, 2027</time> · Buckhead
            </p>
            <h3 className="mt-2 font-serif text-4xl font-semibold leading-tight">Men’s Brunch</h3>
            <p className="mt-1 font-serif text-xl italic text-[#f3d9a6]">at Fogo de Chão Buckhead</p>
            <p className="mt-3 max-w-md leading-relaxed text-[#fbf3e4]/90">Brazilian churrasco included with every ticket, and a conversation worth sitting down for.</p>
            <p className="mt-5 inline-flex min-h-11 w-fit items-center rounded-md bg-[#e8a33d] px-5 text-sm font-bold text-[#2a1608]">
              Take a seat · from {formatUSD(brunchEvent.priceFrom)} →
            </p>
          </Link>

          {/* Retreat: the same property photo as the detail page */}
          {showRetreat && (
            <Link
              href={partnerEventPath(retreatEvent)}
              aria-label={`Men’s Cabin Retreat, ${retreatEvent.dateLabel}. Request to join on Luma`}
              className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl bg-[#0b1f1a] p-6 text-[#fbf3e4] sm:p-8"
            >
              <Image
                src="/images/events/cabin-retreat/lakeside-sunset.webp"
                alt=""
                fill
                sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
                className="-z-20 object-cover object-[61%_center] transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b1f1a] via-[#0b1f1a]/85 via-[43%] to-[#0b1f1a]/5" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f2a65a]">{retreatEvent.dateLabel} · North Georgia</p>
              <h3 className="mt-2 font-serif text-4xl font-semibold leading-tight">Men’s Cabin Retreat</h3>
              <p className="mt-1 font-serif text-xl italic text-[#cfe6d6]">Friday to Sunday</p>
              <p className="mt-3 max-w-md leading-relaxed text-[#fbf3e4]/90">A weekend away: fire, meals, quiet and honest conversation with other men.</p>
              <p className="mt-5 inline-flex min-h-11 w-fit items-center rounded-md border border-[#f2a65a] px-5 text-sm font-bold text-[#f8c48c]">
                Explore the retreat · request a place →
              </p>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
