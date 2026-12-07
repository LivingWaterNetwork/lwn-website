import Link from "next/link";
import { CoHostLockup } from "@/components/events/CoHostLockup";
import { ForestScene } from "@/components/events/ForestScene";
import { StickyTicketBar } from "@/components/events/StickyTicketBar";
import { type RetreatEvent, EVENTS_CONTACT_EMAIL } from "@/lib/partner-events";

const rise = (ms: number) => ({ "--ev-delay": `${ms}ms` }) as React.CSSProperties;

const STATUS_STYLE = {
  conflict: "border-[#e8794a] bg-[#fff1e8] text-[#7a2d0c]",
  unverified: "border-[#d9b64a] bg-[#fff8e1] text-[#6a5100]",
  ok: "border-[#5aa27f] bg-[#eaf6ef] text-[#1c5236]",
} as const;
const STATUS_LABEL = { conflict: "Conflict", unverified: "Unverified", ok: "Consistent" } as const;

function RoomGlyph({ id }: { id: "shared" | "private" | "vip" }) {
  const bed = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x="0" y="22" width="34" height="12" rx="2" />
      <rect x="0" y="14" width="10" height="10" rx="2" />
      <path d="M0 34v6M34 34v6" />
    </g>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 96 48" className="h-10 w-20 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {id === "shared" && (<>{bed(4)}{bed(54)}</>)}
      {id === "private" && bed(31)}
      {id === "vip" && (<>{bed(31)}<path d="m48 2 3 6 6 1-4.5 4 1 6.5L48 17l-5.5 2.5 1-6.5L39 9l6-1z" /></>)}
    </svg>
  );
}

export function RetreatPage({ event }: { event: RetreatEvent }) {
  const blocked = event.launchStatus === "blocked";

  return (
    <div data-event-page="retreat" className="bg-[#efe8da] pb-20 text-[#10261f] md:pb-0">
      <StickyTicketBar
        href="#registration"
        external={false}
        label="Registration status"
        detail="Retreat · Feb 5–7, 2027"
        heroId="retreat-hero"
        endId="registration"
        theme="forest"
      />

      {/* ───────────── HERO ───────────── */}
      <section id="retreat-hero" aria-labelledby="retreat-title" className="relative isolate overflow-hidden bg-[#0b1f1a] text-[#fbf3e4]">
        <div aria-hidden="true" className="ev-drift absolute inset-0 -z-20">
          <ForestScene variant="dusk" fire stars />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1f1a]/80 via-[#0b1f1a]/20 to-[#0b1f1a]/60" />

        <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col px-5 pb-10 pt-8 sm:px-6 md:min-h-[680px] md:pb-14">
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
            <h1 id="retreat-title" className="ev-rise mt-2 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl md:text-7xl" style={rise(180)}>
              Men’s Cabin Retreat
            </h1>
            <p className="ev-rise mx-auto mt-5 hidden max-w-xl text-xl leading-relaxed text-[#fbf3e4]/95 sm:block" style={rise(240)}>
              A weekend away. Fire, good food, quiet, and honest conversation with other men.
            </p>
          </div>

          <div className="ev-rise mx-auto mt-auto w-full max-w-3xl pt-8 md:pt-14" style={rise(320)}>
            <dl className="grid grid-cols-3 divide-x divide-[#fbf3e4]/25 rounded-xl border border-[#fbf3e4]/25 bg-[#0b1f1a]/70 text-center backdrop-blur">
              {[
                ["Dates", "Feb 5–7, 2027"],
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
              <a href="#registration" className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#f2a65a] px-7 py-3 text-base font-bold text-[#2a1608] transition hover:bg-[#f8bb7d] sm:w-auto focus-visible:ring-[#f2a65a] focus-visible:ring-offset-[#0b1f1a]">
                Check registration status
              </a>
              <a href="#weekend" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#cfe6d6] underline underline-offset-4">
                See the weekend ↓
              </a>
            </div>
            <p className="mt-4 text-center text-xs text-[#fbf3e4]/80">Illustrated artwork. Not a photograph of the property.</p>
          </div>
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
            Two nights away, paced so the first evening is for arriving, the middle day is for going deeper, and the last morning is for deciding what to carry home.
          </p>

          <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {event.days.map((d, i) => (
              <li key={d.day} className="relative flex flex-col overflow-hidden rounded-2xl bg-[#fbf7ee] shadow-sm ring-1 ring-[#10261f]/10">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0b1f1a]">
                  <ForestScene variant={d.scene} fire={d.scene === "dusk"} stars={d.scene === "dusk"} />
                  <p className="absolute left-4 top-3 rounded-full bg-[#0b1f1a]/80 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#fbf3e4]">
                    <span aria-hidden="true">{i + 1} · </span>{d.day}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1f6b4f]">{d.kicker}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold leading-snug">{d.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-[#2f4a3f]">{d.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {d.marks.map((m) => (
                      <li key={m} className="rounded-full border border-[#10261f]/20 px-3 py-1 text-sm font-semibold">{m}</li>
                    ))}
                  </ul>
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
              <article key={r.id} className="flex flex-col rounded-2xl border border-[#fbf3e4]/20 bg-[#0b1f1a] p-6">
                <div className="text-[#f2a65a]"><RoomGlyph id={r.id} /></div>
                <h3 className="mt-4 font-serif text-2xl font-semibold">{r.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-[#fbf3e4]/90">{r.summary}</p>
                <p className="mt-3 text-sm text-[#fbf3e4]/80">{r.detail}</p>
                <p className="mt-5 inline-flex w-fit items-center rounded-full border border-[#f2a65a]/60 px-3 py-1 text-sm font-semibold text-[#f8c48c]">
                  {r.inquiryOnly ? "Inquiry only" : "Price: being confirmed"}
                </p>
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
                <li key={x} className="flex gap-3 rounded-lg bg-[#fbf7ee] p-4 ring-1 ring-[#10261f]/10">
                  <span aria-hidden="true" className="font-bold text-[#1f6b4f]">✓</span>
                  <span className="leading-snug">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="confirming-heading" className="self-start rounded-2xl border-2 border-dashed border-[#c47a22] bg-[#fff6e6] p-6">
            <h3 id="confirming-heading" className="font-serif text-2xl font-semibold">Still being confirmed</h3>
            <p className="mt-2 text-[#5a3a0c]">The hosts are finalizing these. We’ll show them here once they’re settled, not before.</p>
            <ul className="mt-4 space-y-2">
              {event.stillConfirming.map((x) => (
                <li key={x} className="flex gap-3 font-semibold text-[#4a2f08]">
                  <span aria-hidden="true">◌</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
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
              ["Is transportation provided?", "The hosts are confirming whether group transportation from Atlanta is available, and for which rooms. We’ll update this page rather than guess."],
              ["When do I arrive and leave?", "Arrive from 4:00 p.m. on Friday, February 5. The retreat closes at 10:30 a.m. on Sunday, February 7."],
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
      <section id="registration" aria-labelledby="registration-heading" className="scroll-mt-4 px-5 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b4f]">Registration status</p>
          <h2 id="registration-heading" className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
            {blocked ? "Registration isn’t open here yet" : "Request your place"}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#2f4a3f]">
            {blocked
              ? "We’re confirming room options, prices and the deposit with the hosts so that what you read here matches what you’re asked to pay. Nothing on this page takes a payment."
              : "Request a place on Luma. The hosts approve each request before any payment is taken."}
          </p>
          <ul className="mt-8 divide-y divide-[#10261f]/12 rounded-2xl bg-[#fbf7ee] ring-1 ring-[#10261f]/10">
            {[
              ["Dates and times", "Confirmed", "ok"],
              ["Room options and prices", "Being confirmed with the hosts", "wait"],
              ["Deposit and payment schedule", "Being confirmed with the hosts", "wait"],
              ["Transportation from Atlanta", "Being confirmed with the hosts", "wait"],
              ["Request-to-join", blocked ? "Opens when the above are confirmed" : "Open on Luma", blocked ? "wait" : "ok"],
            ].map(([k, v, s]) => (
              <li key={k} className="flex items-start gap-3 p-4 sm:p-5">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold ${s === "ok" ? "bg-[#1f6b4f] text-white" : "border-2 border-dashed border-[#c47a22] text-[#8a5410]"}`}
                >
                  {s === "ok" ? "✓" : ""}
                </span>
                <div className="flex-1">
                  <p className="font-semibold">{k}</p>
                  <p className="text-[#2f4a3f]">{v}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            Questions in the meantime?{" "}
            <a className="font-semibold text-[#1f6b4f] underline underline-offset-2" href={`mailto:${EVENTS_CONTACT_EMAIL}?subject=Men%E2%80%99s%20Cabin%20Retreat`}>
              {EVENTS_CONTACT_EMAIL}
            </a>
          </p>
          {!blocked && (
            <a href={event.lumaUrl} rel="noopener" className="mt-6 inline-flex min-h-12 items-center rounded-md bg-[#1f6b4f] px-7 py-3 text-base font-bold text-white hover:bg-[#25805e]">
              Request to join on Luma
            </a>
          )}
        </div>
      </section>

      {/* ───────────── PRIVATE REVIEW (not for launch) ───────────── */}
      {blocked && (
        <section
          id="review"
          aria-labelledby="review-heading"
          data-private-review
          className="border-t-4 border-dashed border-[#c47a22] bg-[#fff6e6] px-5 py-14 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <p className="inline-flex rounded-full bg-[#7a2d0c] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-white">
              Private review · remove before launch
            </p>
            <h2 id="review-heading" className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
              Why this retreat is blocked from public launch
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-[#4a2f08]">
              Luma and the co-host’s published retreat details disagree, and the signed-out registration flow hasn’t been exercised. Luma figures were read from the live listing on 2026-12-07 with no orders placed. The co-host column is as reported in the v5 build; their site is client-rendered, so it could not be re-checked automatically.
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-[#c47a22]/50 bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <caption className="sr-only">Differences between the Luma listing and the co-host’s published retreat details</caption>
                <thead className="bg-[#f6e5c4] text-[#4a2f08]">
                  <tr>
                    <th scope="col" className="p-3">Item</th>
                    <th scope="col" className="p-3">Luma listing</th>
                    <th scope="col" className="p-3">Co-host’s published</th>
                    <th scope="col" className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#10261f]/10">
                  {event.reviewNotes.map((n) => (
                    <tr key={n.item} className="align-top">
                      <th scope="row" className="p-3 font-semibold">{n.item}</th>
                      <td className="p-3">{n.luma}</td>
                      <td className="p-3">{n.cohost}</td>
                      <td className="p-3">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATUS_STYLE[n.status]}`}>{STATUS_LABEL[n.status]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href={event.lumaUrl} rel="noopener" className="inline-flex min-h-11 items-center rounded-md border-2 border-[#7a2d0c] px-5 py-2 font-bold text-[#7a2d0c] hover:bg-[#7a2d0c] hover:text-white">
                Open the live Luma listing (review only)
              </a>
              <p className="max-w-xl text-sm text-[#4a2f08]">
                Don’t share this link publicly and don’t place a test order. Launch needs a host sign-off on one price/deposit set and a signed-out registration walkthrough.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
