import type { ReactNode } from "react";

type TicketTone = "diamond" | "sapphire" | "gold" | "amethyst" | "jade";
type TicketSurface = "charcoal" | "wood";
const surfaces: Record<TicketSurface, string> = {
  charcoal: "bg-[#282422]",
  wood: "bg-[#2c251f]",
};
const palettes: Record<TicketTone, { edge: string; accent: string }> = {
  diamond: { edge: "border-t-[#dfe6eb]", accent: "text-[#e7eef2]" },
  sapphire: { edge: "border-t-[#6f98c6]", accent: "text-[#b5d2f1]" },
  gold: { edge: "border-t-[#bd9655]", accent: "text-[#e4c585]" },
  amethyst: { edge: "border-t-[#ae8abb]", accent: "text-[#dfc1ea]" },
  jade: { edge: "border-t-[#79a693]", accent: "text-[#b0dfca]" },
};
const body = "text-[#e5ddd1]";
export function ticketActionClasses() {
  return `inline-flex min-h-12 w-full items-center justify-center gap-1 rounded-md px-5 py-3 text-center text-base font-bold transition bg-[#f5eee2] text-[#282422] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5eee2]`;
}
export function ticketHintClasses() {
  return `mt-2 text-center text-xs ${body}`;
}
export function EventTicketGrid<T extends { price: number }>({ tickets, render }: {
  tickets: readonly T[];
  render: (ticket: T, featured: boolean, tone: TicketTone) => ReactNode;
}) {
  // Sort the full price in the DOM so keyboard and visual order agree.
  const ordered = [...tickets].sort((a, b) => b.price - a.price);
  const columns = ordered.length === 2 ? "md:grid-cols-2" : ordered.length >= 3 ? "lg:grid-cols-3" : "";
  const middle: readonly TicketTone[] = ["sapphire", "amethyst", "jade"];
  return (
    <div className={`mt-8 grid gap-5 ${columns}`}>
      {ordered.map((ticket, i) => render(ticket, i === 0, i === 0 ? "diamond" : i === ordered.length - 1 ? "gold" : middle[(i - 1) % middle.length]))}
    </div>
  );
}

export function EventTicketCard({
  tone, surface, featured, label, name, tagline, price, priceNote, audience, inheritsFrom, includes, action,
}: {
  tone: TicketTone;
  surface: TicketSurface;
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
  const { accent, edge } = color;
  return (
    <article data-ticket-tone={tone} className={`flex flex-col rounded-2xl border border-t-4 border-[#81746a] p-6 text-[#fff8ee] sm:p-7 ${edge} ${surfaces[surface]}`}>
      <p className={`text-xs font-extrabold uppercase tracking-[0.18em] ${accent}`}>{label}</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">{name}</h3>
      {tagline && <p className={`mt-1 ${body}`}>{tagline}</p>}
      <p className="mt-5 font-serif text-5xl font-semibold leading-none tabular-nums min-[360px]:text-6xl">{price}</p>
      {priceNote && <p className={`mt-2 text-sm font-bold ${accent}`}>{priceNote}</p>}
      {audience && <p className={`mt-3 text-[15px] leading-snug ${body}`}>{audience}</p>}
      <details className="group mt-5" open={featured}>
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-bold border-[#81746a]`}>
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
