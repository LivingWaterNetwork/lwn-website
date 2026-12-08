import Image from "next/image";
import Link from "next/link";
import { CoHostLockup } from "@/components/events/CoHostLockup";
import { EventGallery } from "@/components/events/EventGallery";
import { StickyTicketBar } from "@/components/events/StickyTicketBar";
import {
  type BrunchEvent,
  EVENTS_CONTACT_EMAIL,
  formatUSD,
  isRetreatPublic,
  partnerEventPath,
  retreatEvent,
} from "@/lib/partner-events";

const menuDetails = [
  ["Tableside churrasco", "Gauchos carve fire-roasted cuts at the table. The published menu lists picanha, filet mignon, ribeye, lamb chops and roasted chicken, among other selections."],
  ["Market Table and Brazilian sides", "Browse seasonal salads, fruit and charcuterie, plus the feijoada bar. Warm Brazilian cheese bread and traditional sides accompany the meal."],
  ["Dessert and included drinks", "The published selection includes cheesecake or chocolate brigadeiro, plus fountain soda, coffee and tea."],
  ["Alternative entrées", "Branzino, salmon and cauliflower steak are listed as no-extra-cost alternatives by advance request. Email the hosts at least 48 hours before brunch."],
] as const;

const CTA =
  "inline-flex min-h-12 items-center justify-center rounded-md bg-[#e8a33d] px-6 py-3 text-base font-bold text-[#2a1608] shadow-lg shadow-black/30 transition hover:bg-[#f2b455] focus-visible:ring-[#e8a33d] focus-visible:ring-offset-[#1a100b]";

function StepLabel({ n, children }: { n: string; children: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em]">
      <span aria-hidden="true" className="font-serif text-2xl font-semibold tracking-normal">
        {n}
      </span>
      <span>{children}</span>
    </p>
  );
}

export function BrunchPage({ event }: { event: BrunchEvent }) {
  const [table, ...upgrades] = event.tickets;
  const luma = event.lumaUrl;

  return (
    <div data-event-page="brunch" className="bg-[#f6ecdc] pb-20 text-[#2b1a10] md:pb-0">
      <StickyTicketBar
        href={luma}
        label={`Reserve ${table.name} · ${formatUSD(table.price)}`}
        detail={`Opens Luma · select ${table.name} there`}
        heroId="brunch-hero"
        endId="tickets"
        theme="amber"
      />

      {/* ───────────── HERO ───────────── */}
      <section id="brunch-hero" aria-labelledby="brunch-title" className="relative isolate overflow-hidden bg-[#1a100b] text-[#fbf3e4]">
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_10%,rgba(232,163,61,0.35),transparent_60%),radial-gradient(ellipse_at_10%_100%,rgba(140,60,20,0.35),transparent_55%)]" />
        {/* Keep the Fogo tower on the right; the text stays on a dark, predictable surface. */}
        <div
          aria-hidden="true"
          className="ev-grain absolute right-0 top-0 -z-10 h-[68%] w-[84%] [mask-image:linear-gradient(to_bottom,black_48%,transparent_99%)] md:inset-y-0 md:h-full md:w-[55%] md:[mask-image:linear-gradient(to_left,black_58%,transparent)]"
        >
          <Image
            src={event.hero.src}
            alt=""
            fill
            priority
            quality={80}
            sizes="(min-width: 768px) 55vw, 84vw"
            className="ev-grade object-cover"
            style={{ objectPosition: event.hero.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a100b] via-[#1a100b]/65 to-[#1a100b]/15 md:from-[#1a100b]/65 md:via-[#1a100b]/25 md:to-transparent" />
        </div>
        <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-end px-5 pb-10 pt-8 sm:px-6 md:min-h-[640px] md:pb-16">
          <Link href="/events" className="ev-rise inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#f3d9a6] underline-offset-4 hover:underline">
            <span aria-hidden="true" className="mr-2">←</span> All events
          </Link>

          <div className="mt-auto max-w-3xl pt-8 md:pt-16">
            <div className="ev-rise" style={{ "--ev-delay": "60ms" } as React.CSSProperties}>
              <CoHostLockup tone="dark" />
            </div>
            <p className="ev-rise mt-6 text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3c06a]" style={{ "--ev-delay": "120ms" } as React.CSSProperties}>
              The Masculine Journey
            </p>
            <h1 id="brunch-title" className="ev-rise mt-2 text-[2.7rem] font-semibold leading-[1.02] sm:text-6xl md:text-7xl" style={{ "--ev-delay": "180ms" } as React.CSSProperties}>
              Men’s Brunch
              <span className="mt-1 block font-serif text-xl font-normal italic text-[#f3d9a6] sm:mt-2 sm:text-3xl md:text-4xl">
                at {event.venue} {event.neighborhood.split(",")[0]}
              </span>
            </h1>

            <p className="ev-rise mt-5 inline-flex items-center gap-2 rounded-full bg-[#e8a33d] px-4 py-2 text-sm font-extrabold text-[#2a1608]" style={{ "--ev-delay": "260ms" } as React.CSSProperties}>
              Brazilian churrasco included with every ticket
            </p>


            <p className="ev-rise mt-4 text-base font-semibold sm:hidden" style={{ "--ev-delay": "300ms" } as React.CSSProperties}>
              <time dateTime={event.dateTime}>Sat, Jan 16, 2027</time> · 11:30 a.m. · Buckhead
            </p>

            <div className="ev-rise mt-4 sm:mt-7 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--ev-delay": "380ms" } as React.CSSProperties}>
              <a href={luma} rel="noopener" className={CTA}>
                Reserve {table.name} · {formatUSD(table.price)}
              </a>
              <a href="#fogo" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f3d9a6] underline underline-offset-4">
                What’s on the table ↓
              </a>
            </div>
            <p className="ev-rise mt-3 text-sm text-[#fbf3e4]/80" style={{ "--ev-delay": "420ms" } as React.CSSProperties}>
              Opens Luma. Select {table.name} there. Upgrades: {upgrades.map((u) => formatUSD(u.price)).join(" and ")}.
            </p>

            <dl className="ev-rise mt-8 hidden grid-cols-4 gap-x-6 border-t border-[#fbf3e4]/25 pt-5 sm:grid" style={{ "--ev-delay": "320ms" } as React.CSSProperties}>
              {[
                ["Date", <time key="d" dateTime={event.dateTime}>Sat, Jan 16, 2027</time>],
                ["Time", "11:30 a.m.–2:00 p.m."],
                ["Where", event.neighborhood],
                ["Tickets", `From ${formatUSD(event.priceFrom)}`],
              ].map(([k, v]) => (
                <div key={String(k)}>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3d9a6]">{k}</dt>
                  <dd className="mt-1 text-base font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────── 01 ARRIVAL ───────────── */}
      <section aria-labelledby="arrival-heading" className="px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1fr] md:gap-16">
          <figure className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#1a100b]">
              <Image
                src={event.arrival.src}
                alt={event.arrival.alt}
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="ev-grade object-cover"
                style={{ objectPosition: event.arrival.position }}
              />
            </div>
            <figcaption className="mt-2 text-sm text-[#6b4a33]">Illustrative: {event.arrival.caption.toLowerCase()}.</figcaption>
          </figure>
          <div className="text-[#8a4b12]">
            <StepLabel n="01">Arrival</StepLabel>
            <h2 id="arrival-heading" className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#2b1a10] md:text-5xl">
              Come as you are. A seat is waiting.
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-[#4a3321]">
              Park, walk in, and find your place at a long table. Come on your own or bring a friend; either way you’ll sit with men who showed up for the same reason you did.
            </p>
            <dl className="mt-7 grid gap-5 border-t border-[#2b1a10]/15 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#8a4b12]">When</dt>
                <dd className="mt-1 font-semibold text-[#2b1a10]">{event.dateLabel}</dd>
                <dd className="text-[#4a3321]">{event.timeLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#8a4b12]">Where</dt>
                <dd className="mt-1 font-semibold text-[#2b1a10]">{event.venue} {event.neighborhood.split(",")[0]}</dd>
                <dd className="text-[#4a3321]">{event.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ───────────── 02 FOGO DINING ───────────── */}
      <section id="fogo" aria-labelledby="fogo-heading" className="scroll-mt-4 bg-[#1f130c] px-5 py-16 text-[#fbf3e4] sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-[#f3c06a]">
            <StepLabel n="02">Fogo de Chão Buckhead</StepLabel>
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 id="fogo-heading" className="font-serif text-4xl font-semibold leading-[1.05] md:col-span-7 md:text-6xl">
              Brazilian churrasco, <em className="text-[#f3c06a]">carved at the table.</em>
            </h2>
            <p className="self-end text-lg leading-relaxed text-[#fbf3e4]/90 md:col-span-5">
              This isn’t a ticket to a talk with a meal on the side. The churrasco brunch at Fogo de Chão is part of every ticket, and the table is where the conversation happens.
            </p>
          </div>

          {/* Editorial mosaic: one large, two supporting, text woven in. */}
          <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-6">
            <figure className="relative md:col-span-7 md:row-span-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-auto md:h-full md:min-h-[420px]">
                <Image src={event.dining.large.src} alt={event.dining.large.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="ev-grade object-cover" style={{ objectPosition: event.dining.large.position }} />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                <figcaption className="absolute bottom-3 left-4 text-sm font-semibold">{event.dining.large.caption}</figcaption>
              </div>
            </figure>

            <div className="rounded-xl bg-[#2c1b10] p-6 md:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f3c06a]">Included with every ticket</p>
              <ul className="mt-4 space-y-3 text-[17px] leading-snug">
                {[
                  "Brazilian churrasco brunch at Fogo de Chão Buckhead",
                  "A guided conversation at the table",
                  "A digital reflection guide and community access",
                ].map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-[#e8a33d]">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#fbf3e4]/15 pt-4 text-sm leading-relaxed text-[#fbf3e4]/85">
                Allergies, dietary needs, or an alternative entrée? Write to{" "}
                <a className="font-semibold text-[#f3c06a] underline underline-offset-2" href={`mailto:${EVENTS_CONTACT_EMAIL}?subject=Men%E2%80%99s%20Brunch%20dietary%20question`}>
                  {EVENTS_CONTACT_EMAIL}
                </a>
                . For alternative entrées, please reach out by January 14 at 11:30 a.m. ET.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-5 md:gap-6">
              {[event.dining.detail, event.dining.plate].map((im) => (
                <figure key={im.src}>
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image src={im.src} alt={im.alt} fill sizes="(min-width: 768px) 20vw, 45vw" className="ev-grade object-cover" style={{ objectPosition: im.position }} />
                  </div>
                  <figcaption className="mt-2 text-sm text-[#fbf3e4]/85">{im.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-10 max-w-3xl">
            <h3 className="font-serif text-2xl font-semibold">A closer look at brunch</h3>
            <div className="mt-4 divide-y divide-[#fbf3e4]/20 border-y border-[#fbf3e4]/20">
              {menuDetails.map(([title, description]) => (
                <details key={title} className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold">
                    {title}
                    <span aria-hidden="true" className="text-[#f3c06a] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-4 leading-relaxed text-[#fbf3e4]/85">{description}</p>
                </details>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm text-[#fbf3e4]/75">
            Photos are illustrative references of the restaurant and its food. They are not a guarantee of the exact room or menu.
          </p>
        </div>
      </section>

      {/* ───────────── 03 CONVERSATION ───────────── */}
      <section aria-labelledby="talk-heading" className="px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-[#8a4b12]">
            <StepLabel n="03">The conversation</StepLabel>
          </div>
          <div className="mt-4 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
            <div>
              <h2 id="talk-heading" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
                What we’ll talk about
              </h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-[#4a3321]">
                A guided conversation about faith, family and leadership. No performance, no pressure to say more than you’re ready to.
              </p>
              <blockquote className="mt-8 border-l-4 border-[#c8761c] pl-5">
                <p className="font-serif text-2xl italic leading-snug text-[#2b1a10]">“As iron sharpens iron, so one person sharpens another.”</p>
                <footer className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-[#8a4b12]">Proverbs 27:17</footer>
              </blockquote>
              <ol className="mt-8 divide-y divide-[#2b1a10]/15 border-y border-[#2b1a10]/15">
                {event.topics.map((t, i) => (
                  <li key={t.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                    <span aria-hidden="true" className="font-serif text-4xl font-semibold leading-none text-[#c8761c]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold">{t.title}</h3>
                      <p className="mt-1 leading-relaxed text-[#4a3321]">{t.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="mx-auto w-full max-w-lg md:pt-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1a100b]">
                <Image src={event.room.src} alt={event.room.alt} fill loading="eager" sizes="(min-width: 768px) 42vw, 100vw" className="ev-grade object-cover" style={{ objectPosition: event.room.position }} />
              </div>
              <figcaption className="mt-2 text-sm text-[#6b4a33]">Illustrative: {event.room.caption.toLowerCase()}.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Swipeable gallery */}
      <section aria-labelledby="gallery-heading" className="bg-[#1a100b] px-5 py-14 text-[#fbf3e4] sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 id="gallery-heading" className="font-serif text-3xl font-semibold md:text-4xl">Around the table</h2>
          <p className="mt-2 max-w-2xl text-[#fbf3e4]/85">Swipe through reference photos of the restaurant and its food. Illustrative only, not photos from the event.</p>
          <div className="mt-6">
            <EventGallery images={event.gallery} tone="amber" label="Reference photos of Fogo de Chão" />
          </div>
        </div>
      </section>

      {/* ───────────── 04 CHOOSE YOUR SEAT ───────────── */}
      <section id="tickets" aria-labelledby="tickets-heading" className="scroll-mt-4 px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-[#8a4b12]">
            <StepLabel n="04">Choose your seat</StepLabel>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="tickets-heading" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Three ways to take a seat
            </h2>
            <p className="max-w-sm text-[#4a3321]">Every ticket includes the churrasco brunch. Tickets are sold on Luma, where you’ll confirm which one you want.</p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_1fr_1fr]">
            {[table, ...upgrades].map((t, i) => {
              const featured = i === 0;
              return (
                <article
                  key={t.name}
                  className={`flex flex-col rounded-2xl p-6 sm:p-7 ${featured ? "bg-[#1f130c] text-[#fbf3e4] ring-2 ring-[#e8a33d]" : "border border-[#2b1a10]/20 bg-[#fffaf0] text-[#2b1a10]"}`}
                >
                  <p className={`text-xs font-extrabold uppercase tracking-[0.18em] ${featured ? "text-[#f3c06a]" : "text-[#8a4b12]"}`}>
                    {featured ? "Start here · the brunch" : i === 1 ? "Beyond brunch" : "Closest seat"}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">{t.name}</h3>
                  <p className={`mt-1 ${featured ? "text-[#fbf3e4]/85" : "text-[#4a3321]"}`}>{t.tagline}</p>
                  <p className="mt-5 font-serif text-6xl font-semibold leading-none tabular-nums">{formatUSD(t.price)}</p>
                  {t.upgradeNote && <p className={`mt-2 text-sm font-bold ${featured ? "text-[#f3c06a]" : "text-[#8a4b12]"}`}>{t.upgradeNote}</p>}
                  <p className={`mt-3 text-[15px] leading-snug ${featured ? "text-[#fbf3e4]/90" : "text-[#4a3321]"}`}>{t.audience}</p>

                  <details className="group mt-5" open={featured}>
                    <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-bold ${featured ? "border-[#fbf3e4]/20" : "border-[#2b1a10]/15"}`}>
                      <span>What’s included</span>
                      <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <ul className="mt-2 space-y-2 text-[15px] leading-snug">
                      {t.inheritsFrom && (
                        <li className="font-semibold">Everything in {t.inheritsFrom}, plus:</li>
                      )}
                      {t.includes.map((x) => (
                        <li key={x} className="flex gap-2">
                          <span aria-hidden="true" className={featured ? "text-[#e8a33d]" : "text-[#8a4b12]"}>✓</span>
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </details>

                  <div className="flex-1" />
                  <a
                    href={luma}
                    rel="noopener"
                    aria-label={`Choose ${t.name}, ${formatUSD(t.price)}, on Luma`}
                    className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-md px-5 py-3 text-base font-bold transition ${featured ? "bg-[#e8a33d] text-[#2a1608] hover:bg-[#f2b455]" : "bg-[#2b1a10] text-[#fbf3e4] hover:bg-[#42291a]"}`}
                  >
                    {featured ? `Reserve ${t.name}` : `Get ${t.short}`} →
                  </a>
                  <p className={`mt-2 text-center text-xs ${featured ? "text-[#fbf3e4]/75" : "text-[#6b4a33]"}`}>Opens Luma. Select {t.name} there.</p>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-[#6b4a33]">Availability and checkout are handled on Luma, the same place for all three tickets.</p>
        </div>
      </section>

      {/* ───────────── AFTER THE BRUNCH: LWN pathway ───────────── */}
      <section aria-labelledby="next-heading" className="bg-[#1f130c] px-5 py-14 text-[#fbf3e4] sm:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3c06a]">After Saturday</p>
            <h2 id="next-heading" className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-4xl">The table is where it starts.</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-[#fbf3e4]/90">
              Living Water Network exists to form leaders who are rooted in truth and sent to lead. If the brunch stirs something, there are next steps with us, from one-on-one mentorship to our Groundwork cohort.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {isRetreatPublic() && (
              <Link href={partnerEventPath(retreatEvent)} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#fbf3e4]/25 px-5 py-3 font-semibold transition hover:border-[#e8a33d] hover:text-[#f3c06a]">
                <span>Explore the Men’s Cabin Retreat <span className="block text-sm font-normal text-[#fbf3e4]/80">February 5–7, 2027 · Separate registration</span></span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link href="/programs/mentorship" className="flex min-h-14 items-center justify-between rounded-xl border border-[#fbf3e4]/25 px-5 py-3 font-semibold transition hover:border-[#e8a33d] hover:text-[#f3c06a]">
              <span>Iron Sharpening Iron: mentorship <span className="block text-sm font-normal text-[#fbf3e4]/80">Be paired with a man further down the road</span></span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/cohort" className="flex min-h-14 items-center justify-between rounded-xl border border-[#fbf3e4]/25 px-5 py-3 font-semibold transition hover:border-[#e8a33d] hover:text-[#f3c06a]">
              <span>Groundwork cohort <span className="block text-sm font-normal text-[#fbf3e4]/80">A 9-month formation journey</span></span>
              <span aria-hidden="true">→</span>
            </Link>
            <p className="text-sm text-[#fbf3e4]/75">Living Water Network is an Atlanta-based 501(c)(3) nonprofit.</p>
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section aria-labelledby="faq-heading" className="border-t border-[#2b1a10]/15 px-5 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-heading" className="font-serif text-3xl font-semibold md:text-4xl">Good to know</h2>
          <div className="mt-6 divide-y divide-[#2b1a10]/15 border-y border-[#2b1a10]/15">
            {[
              ["Who is hosting?", "Living Water Network and Malchut Impact Collective are co-hosting, as equal partners."],
              ["What’s included in every ticket?", "Brazilian churrasco brunch at Fogo de Chão Buckhead, a guided table conversation, a digital reflection guide and community access."],
              ["When and where?", `${event.dateLabel}, ${event.timeLabel}, at ${event.venue} ${event.neighborhood.split(",")[0]}, ${event.address}.`],
              ["Can I come without a group?", "Yes. Come alone or bring a friend. You’ll be seated with other men either way."],
              ["How do I request an alternative entrée or share an allergy?", `Email ${EVENTS_CONTACT_EMAIL}. Please request alternative entrées by January 14 at 11:30 a.m. ET. If you have an allergy, reach out as early as you can so we can check with the venue.`],
              ["Can I change my plans after registering?", `Check your Luma confirmation for the organizer’s contact information, or email ${EVENTS_CONTACT_EMAIL} before assuming a refund or transfer is available.`],
              ["Something else?", `Write to ${EVENTS_CONTACT_EMAIL} and the Living Water Network team will answer.`],
            ].map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
                  {q}
                  <span aria-hidden="true" className="text-[#8a4b12] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 leading-relaxed text-[#4a3321]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
