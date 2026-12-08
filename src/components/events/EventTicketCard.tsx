import type { ReactNode } from "react";

type TicketTone = "plum" | "pine" | "clay" | "indigo" | "gold";
const palettes: Record<TicketTone, { shell: string; accent: string; body: string; border: string; action: string }> = {
  plum: { shell: "bg-[#302035] text-[#fff4fc] ring-2 ring-[#d09ac4]", accent: "text-[#f0c7e8]", body: "text-[#fff4fc]/90", border: "border-[#fff4fc]/25", action: "bg-[#efc2e5] text-[#302035] hover:bg-[#f8d8f0]" },
  pine: { shell: "border border-[#84a999] bg-[#edf6f1] text-[#153a2f]", accent: "text-[#275345]", body: "text-[#275345]", border: "border-[#275345]/25", action: "bg-[#164d3c] text-white hover:bg-[#0e382b]" },
  clay: { shell: "border border-[#cb9c81] bg-[#fff1e5] text-[#492818]", accent: "text-[#76351f]", body: "text-[#633622]", border: "border-[#76351f]/25", action: "bg-[#8b4126] text-white hover:bg-[#6c311e]" },
  indigo: { shell: "border border-[#a8b2d3] bg-[#eff2fc] text-[#222d51]", accent: "text-[#374770]", body: "text-[#374770]", border: "border-[#374770]/25", action: "bg-[#374770] text-white hover:bg-[#253254]" },
  gold: { shell: "border border-[#bdab69] bg-[#fff8d8] text-[#483914]", accent: "text-[#635020]", body: "text-[#635020]", border: "border-[#635020]/25", action: "bg-[#635020] text-white hover:bg-[#493b17]" },
};
export function ticketActionClasses(tone: TicketTone) {
  return `inline-flex min-h-12 w-full items-center justify-center gap-1 rounded-md px-5 py-3 text-center text-base font-bold transition ${palettes[tone].action}`;
}
export function ticketHintClasses(tone: TicketTone) {
  return `mt-2 text-center text-xs ${palettes[tone].body}`;
}
export function EventTicketGrid<T extends { price: number }>({ tickets, render }: {
  tickets: readonly T[];
  render: (ticket: T, featured: boolean, tone: TicketTone) => ReactNode;
}) {
  // Sort the full price in the DOM so keyboard and visual order agree.
  const ordered = [...tickets].sort((a, b) => b.price - a.price);
  const columns = ordered.length === 2 ? "md:grid-cols-2" : ordered.length >= 3 ? "lg:grid-cols-3" : "";
  const middle: readonly TicketTone[] = ["pine", "indigo", "gold"];
  return (
    <div className={`mt-8 grid gap-5 ${columns}`}>
      {ordered.map((ticket, i) => render(ticket, i === 0, i === 0 ? "plum" : i === ordered.length - 1 ? "clay" : middle[(i - 1) % middle.length]))}
    </div>
  );
}

export function EventTicketCard({
  tone, featured, label, name, tagline, price, priceNote, audience, inheritsFrom, includes, action,
}: {
  tone: TicketTone;
  featured: boolean;
  label: string;
  name: string;
  tagline?: string;
  price: string;
  priceNote?: string;
  audience?: string;
  inheritsFrom?: string;
  includes: readonly string[];
  action: ReactNode;
}) {
  const color = palettes[tone];
  const { accent, body } = color;
  return (
    <article className={`flex flex-col rounded-2xl p-6 sm:p-7 ${color.shell}`}>
      <p className={`text-xs font-extrabold uppercase tracking-[0.18em] ${accent}`}>{label}</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">{name}</h3>
      {tagline && <p className={`mt-1 ${body}`}>{tagline}</p>}
      <p className="mt-5 font-serif text-5xl font-semibold leading-none tabular-nums min-[360px]:text-6xl">{price}</p>
      {priceNote && <p className={`mt-2 text-sm font-bold ${accent}`}>{priceNote}</p>}
      {audience && <p className={`mt-3 text-[15px] leading-snug ${body}`}>{audience}</p>}
      <details className="group mt-5" open={featured}>
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-bold ${color.border}`}>
          <span>What’s included</span>
          <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
        </summary>
        <ul className="mt-2 space-y-2 text-[15px] leading-snug">
          {inheritsFrom && <li className="font-semibold">Everything in {inheritsFrom}, plus:</li>}
          {includes.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className={accent}>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </details>
      <div className="flex-1" />
      {action}
    </article>
  );
}
