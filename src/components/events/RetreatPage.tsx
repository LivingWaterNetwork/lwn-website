import { EventTicketCard, EventTicketGrid, ticketActionClasses, ticketHintClasses } from "./EventTicketCard";
import Image from "next/image";
import Link from "next/link";
import { CoHostLockup } from "@/components/events/CoHostLockup";
import { EventGallery } from "@/components/events/EventGallery";
import { EventTicketCheckout } from "@/components/events/EventTicketCheckout";
import { StickyTicketBar } from "@/components/events/StickyTicketBar";
import { type PartnerEventImage, type RetreatEvent, EVENTS_CONTACT_EMAIL, RETREAT_FINAL_DUE_LABEL, formatUSD, retreatPaymentOptions } from "@/lib/partner-events";

const rise = (ms: number) => ({ "--ev-delay": `${ms}ms` }) as React.CSSProperties;

// Property photos shown on the co-host’s retreat page. No bedroom
// photos were identified in this set, so room cards keep their diagrams.
const propertyPhotos = [
  { src: "/images/events/cabin-retreat/lakeside-sunset.webp", alt: "Lakeside cabin and pool terrace at sunset", caption: "The property at sunset", position: "61% center" },
  { src: "/images/events/cabin-retreat/covered-terrace.webp", alt: "Covered terrace with cushioned seating overlooking the water", caption: "Covered lakeside terrace" },
  { src: "/images/events/cabin-retreat/kitchen.webp", alt: "Open kitchen with a large island and dining space beyond", caption: "Kitchen and dining space" },
  { src: "/images/events/cabin-retreat/cabin-at-dusk.webp", alt: "The illuminated cabin seen from the water at dusk", caption: "Cabin exterior at dusk" },
  { src: "/images/events/cabin-retreat/outdoor-lounge.webp", alt: "Outdoor lounge with seating and a lake view", caption: "Outdoor lounge" },
  { src: "/images/events/cabin-retreat/games-room.webp", alt: "Games room with table football and arcade games", caption: "Games room" },
] as const satisfies readonly PartnerEventImage[];

const dayPhotos = [propertyPhotos[3], propertyPhotos[2], propertyPhotos[4]] as const;

export function RetreatPage({ event }: { event: RetreatEvent }) {
  const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

  return (
    <div data-event-page="retreat" className="bg-[#f6f2e8] pb-20 text-[#10261f] md:pb-0">
      <StickyTicketBar
        href="#registration"
        external={false}
        label="See retreat tickets"
        detail="Retreat · Late spring 2027"
        heroId="retreat-hero"
        endId="registration"
        theme="forest"
      />

      {/* ───────────── HERO ───────────── */}
      <section id="retreat-hero" aria-labelledby="retreat-title" className="relative isolate overflow-hidden bg-[#0b1f1a] text-[#fbf3e4]">
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <Image src={propertyPhotos[0].src} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: propertyPhotos[0].position }} />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#081b16]/80 via-[#081b16]/55 to-[#081b16]/85" />

        <div className="mx-auto flex min-h-[clamp(33rem,84svh,42rem)] max-w-6xl flex-col px-5 pb-10 pt-8 sm:px-6 md:min-h-[620px] md:pb-14">
          <Link href="/events" className="ev-rise inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#cfe6d6] underline-offset-4 hover:underline">
            <span aria-hidden="true" className="mr-2">←</span> All events
          </Link>

          <div className="mx-auto mt-4 max-w-3xl text-center md:mt-16">
            <div className="ev-rise flex justify-center" style={rise(60)}>
              <CoHostLockup tone="dark" center />
            </div>
            <p className="ev-rise mt-5 text-xs font-extrabold uppercase tracking-[0.24em] text-[#f2a65a] md:mt-8" style={rise(120)}>
              The Masculine Journey
            </p>
            <h1 id="retreat-title" className="ev-rise mt-2 font-serif text-[clamp(2.65rem,7.2vw,5rem)] font-normal leading-[0.96] tracking-[-0.025em]" style={rise(180)}>
              Men’s Cabin Retreat
            </h1>
            <p className="ev-rise mx-auto mt-5 max-w-[32rem] text-base leading-relaxed text-[#fbf3e4]/95 sm:text-lg" style={rise(240)}>
              Two nights in the mountains for shared meals, quiet, and guided conversation.
            </p>
          </div>

          <div className="ev-rise mx-auto mt-auto w-full max-w-3xl pt-8 md:pt-14" style={rise(320)}>
            <dl className="grid grid-cols-3 divide-x divide-[#fbf3e4]/30 border-y border-[#fbf3e4]/30 text-center">
              {[
                ["Dates", "Late spring 2027 (tentatively May 28–30)"],
                ["From", "Fri 4:00 p.m."],
                ["To", "Sun 10:30 a.m."],
              ].map(([k, v]) => (
                <div key={k} className="px-2 py-4 sm:px-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f2a65a]">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold sm:text-lg">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-center text-sm text-[#fbf3e4]/90">{event.region} · exact location shared privately with confirmed guests</p>
            <div className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-3">
              <a href="#registration" className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#e9cc9a] px-7 py-3 text-sm font-semibold text-[#2a1608] transition hover:bg-[#f3dcba] sm:w-auto focus-visible:ring-[#f2a65a] focus-visible:ring-offset-[#0b1f1a]">
                See retreat tickets
              </a>
              <a href="#weekend" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#cfe6d6] underline underline-offset-4">
                See the weekend ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cabin-photos-heading" className="bg-[#10302a] px-5 py-14 text-[#fbf3e4] sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f2a65a]">The setting</p>
          <h2 id="cabin-photos-heading" className="mt-3 font-serif text-4xl font-semibold md:text-5xl">A look inside the retreat</h2>
          <p className="mb-7 mt-4 max-w-2xl text-[#fbf3e4]/90">See the cabin, the spaces we’ll share, and the view from the terrace.</p>
          <EventGallery images={propertyPhotos} tone="forest" label="Retreat property photos" />
        </div>
      </section>

      {/* ───────────── FRIDAY → SATURDAY → SUNDAY ───────────── */}
      <section id="weekend" aria-labelledby="weekend-heading" className="scroll-mt-4 px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b4f]">The weekend</p>
          <h2 id="weekend-heading" className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Friday, Saturday, Sunday
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#2f4a3f]">
            Settle in Friday, spend Saturday in conversation and reflection, and close the weekend together on Sunday.
          </p>

          <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {event.days.map((d, i) => (
              <li key={d.day} className="relative flex flex-col border-b border-[#10261f]/15">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0b1f1a]">
                  <Image src={(dayPhotos[i] ?? propertyPhotos[0]).src} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col py-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#1f6b4f]"><span aria-hidden="true">{String(i + 1).padStart(2, "0")} · </span>{d.day}</p>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1f6b4f]">{d.kicker}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold leading-snug">{d.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-[#2f4a3f]">{d.body}</p>
                  <p className="mt-4 border-t border-[#10261f]/10 pt-3 text-sm leading-relaxed text-[#2f4a3f]">{d.marks.join("  ·  ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── ROOMS ───────────── */}
      <section aria-labelledby="rooms-heading" className="bg-[#10302a] px-5 py-16 text-[#fbf3e4] sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f2a65a]">Room choices</p>
          <h2 id="rooms-heading" className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Where you’ll sleep
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#fbf3e4]/90">
            The programming is the same in every room. What changes is how much space you want around you.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {event.rooms.map((r) => (
              <article key={r.id} className="flex flex-col border-t border-[#fbf3e4]/30 py-5 md:pr-6">
                <h3 className="font-serif text-2xl font-medium">{r.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-[#fbf3e4]/90">{r.summary}</p>
                <p className="mt-3 text-sm text-[#fbf3e4]/80">{r.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── INCLUDED ───────────── */}
      <section aria-labelledby="included-heading" className="px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b4f]">What’s included</p>
            <h2 id="included-heading" className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Everything but the drive home
            </h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {event.included.map((x) => (
                <li key={x} className="flex gap-3 border-b border-[#10261f]/15 py-3">
                  <span aria-hidden="true" className="font-bold text-[#1f6b4f]">✓</span>
                  <span className="leading-snug">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="booking-heading" className="self-start border-t border-[#1f6b4f]/40 pt-5 md:mt-8">
            <h3 id="booking-heading" className="font-serif text-2xl font-semibold">Before you request a place</h3>
            <p className="mt-2 text-[#2f4a3f]">The hosts review requests on Luma. Check the current price, availability and payment terms there before submitting.</p>
          </aside>
        </div>
      </section>

      {/* ───────────── TRAVEL ───────────── */}
      <section aria-labelledby="travel-heading" className="border-y border-[#10261f]/15 bg-[#e4ddcb] px-5 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b4f]">Travel questions</p>
          <h2 id="travel-heading" className="mt-3 font-serif text-3xl font-semibold md:text-4xl">Getting there</h2>
          <div className="mt-6 divide-y divide-[#10261f]/15 border-y border-[#10261f]/15">
            {[
              ["Where is it?", `In the ${event.region}. We keep the exact address private. Confirmed guests receive it, with arrival instructions, directly from the hosts.`],
              ["Is transportation provided?", "Every ticket includes round-trip transportation from Atlanta. Brotherhood and Executive use group transportation; Ultimate VIP uses a private executive SUV. The hosts share pickup details with confirmed guests."],
              ["When do I arrive and leave?", "Arrive from 4:00 p.m. on the Friday. The retreat closes at 10:30 a.m. on the Sunday. The tentative dates are May 28–30, 2027, and we’ll confirm them soon."],
              ["Who is hosting?", "Living Water Network and Malchut Impact Collective, as equal co-hosts."],
              ["Who do I ask?", `Write to ${EVENTS_CONTACT_EMAIL} and the Living Water Network team will reply.`],
            ].map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
                  {q}
                  <span aria-hidden="true" className="text-[#1f6b4f] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 leading-relaxed text-[#2f4a3f]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── REGISTRATION STATUS ───────────── */}
      <section id="registration" aria-labelledby="registration-heading" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b4f]">Retreat packages</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="registration-heading" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Request your place
            </h2>
            <p className="max-w-sm text-[#2f4a3f]">
              Round-trip transportation is included with every package. Start your request here; the hosts must approve it before Luma captures payment.
            </p>
          </div>
          <EventTicketGrid tickets={event.tickets} render={(ticket, featured, tone) => (
            <EventTicketCard
              key={ticket.name} featured={featured} tone={tone}
              label={ticket.room === "shared" ? "Shared room" : ticket.room === "vip" ? "Private SUV · VIP" : "Private room"}
              name={ticket.name} price={formatUSD(ticket.price)}
              priceNote={`Full price · ${usd.format(retreatPaymentOptions(ticket.price).paidInFull)} if paid in full`}
              includes={ticket.features}
              action={
                <div className="mt-auto pt-5">
                  <EventTicketCheckout name={ticket.name} eventId={event.lumaEventId} ticketId={ticket.lumaTicketId}
                    lumaUrl={event.lumaUrl} actionClassName={ticketActionClasses(tone)} hintClassName={ticketHintClasses(tone)}
                    ariaLabel={`Request ${ticket.name}`}>
                    Request this package <span aria-hidden="true">→</span>
                  </EventTicketCheckout>
                </div>
              }
            />
          )} />
          <div id="payment-options" className="mt-10 max-w-4xl" aria-labelledby="payment-options-heading">
            <h3 id="payment-options-heading" className="font-serif text-2xl font-semibold md:text-3xl">Three ways to pay</h3>
            <p className="mt-2 text-[#2f4a3f]">
              Same retreat, same programming. Choose how you pay when you register on Luma.
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="sr-only">Retreat payment options by room</caption>
                <thead>
                  <tr className="border-b-2 border-[#10261f]">
                    <th scope="col" className="py-2 pr-4 font-bold">Option</th>
                    {event.tickets.map((t) => (
                      <th key={t.name} scope="col" className="py-2 pr-4 text-right font-bold">{t.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#d8cfbe] align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold">Paid in full<br /><span className="font-normal text-[#2f4a3f]">Save 15%</span></th>
                    {event.tickets.map((t) => (
                      <td key={t.name} className="py-3 pr-4 text-right tabular-nums">{usd.format(retreatPaymentOptions(t.price).paidInFull)}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#d8cfbe] align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold">Two payments<br /><span className="font-normal text-[#2f4a3f]">Save 10% · half now, half 30 days later</span></th>
                    {event.tickets.map((t) => {
                      const o = retreatPaymentOptions(t.price);
                      return <td key={t.name} className="py-3 pr-4 text-right tabular-nums">{usd.format(o.twoPaymentTotal)}<br /><span className="text-[#2f4a3f]">2 × {usd.format(o.twoPaymentEach)}</span></td>;
                    })}
                  </tr>
                  <tr className="border-b border-[#d8cfbe] align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold">Three payments<br /><span className="font-normal text-[#2f4a3f]">25% now, 25% 30 days later, 50% by {RETREAT_FINAL_DUE_LABEL}</span></th>
                    {event.tickets.map((t) => {
                      const o = retreatPaymentOptions(t.price);
                      return <td key={t.name} className="py-3 pr-4 text-right tabular-nums">{usd.format(t.price)}<br /><span className="text-[#2f4a3f]">{usd.format(o.threePaymentFirst)} · {usd.format(o.threePaymentSecond)} · {usd.format(o.threePaymentFinal)}</span></td>;
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#2f4a3f]">
              A payment that falls 30 days after your first is due by {RETREAT_FINAL_DUE_LABEL} if that comes sooner. The hosts send a secure link for any later payments. Refund terms are listed on Luma.
            </p>
          </div>
          <p className="mt-6">
            Questions in the meantime?{" "}
            <a className="font-semibold text-[#1f6b4f] underline underline-offset-2" href={`mailto:${EVENTS_CONTACT_EMAIL}?subject=Men%E2%80%99s%20Cabin%20Retreat`}>
              {EVENTS_CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-4 text-sm text-[#2f4a3f]">
            Having trouble with the embedded checkout? <a href={event.lumaUrl} className="font-semibold underline underline-offset-2">Open directly on Luma</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
