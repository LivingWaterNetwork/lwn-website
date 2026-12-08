import type { ReactNode } from "react";

type TicketTone = "diamond" | "sapphire" | "gold" | "amethyst" | "jade";
const palettes: Record<TicketTone, { shell: string; accent: string; body: string }> = {
  diamond: { shell: "border-[#778592] bg-[#e6ebef] text-[#202b36]", accent: "text-[#3c5062]", body: "text-[#324454]" },
  sapphire: { shell: "border-[#5277a2] bg-[#173861] text-[#f1f7ff]", accent: "text-[#c2daf6]", body: "text-[#dfebfa]" },
  gold: { shell: "border-[#9c7639] bg-[#dbc18a] text-[#352613]", accent: "text-[#523913]", body: "text-[#473214]" },
  amethyst: { shell: "border-[#9476a2] bg-[#493654] text-[#faf1ff]", accent: "text-[#f2d7fb]", body: "text-[#f3e4fa]" },
  jade: { shell: "border-[#629786] bg-[#254d40] text-[#f1fcf6]", accent: "text-[#bfe8d5]", body: "text-[#dbf3e8]" },
};

export function ticketActionClasses(tone: TicketTone) {
  const light = tone === "diamond" || tone === "gold";
  const skin = light
    ? "bg-[#232a34] text-white hover:bg-[#353f4b] focus-visible:outline-[#232a34]"
    : "bg-[#f5eee2] text-[#282422] hover:bg-white focus-visible:outline-[#f5eee2]";
  return `inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-sm px-4 py-2.5 text-left text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${skin}`;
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
  const middle: readonly TicketTone[] = ["sapphire", "amethyst", "jade"];
  return (
    <div className={`mt-8 grid gap-5 ${columns}`}>
      {ordered.map((ticket, i) => render(ticket, i === 0, i === 0 ? "diamond" : i === ordered.length - 1 ? "gold" : middle[(i - 1) % middle.length]))}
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
    <article data-ticket-tone={tone} className={`flex flex-col rounded-sm border px-5 py-6 sm:px-6 ${color.shell}`}>
      <p className={`text-[11px] font-semibold uppercase tracking-[0.15em] ${accent}`}>{label}</p>
      <h3 className="mt-3 font-serif text-[1.85rem] font-medium leading-[1.04] tracking-[-0.015em]">{name}</h3>
      {tagline && <p className={`mt-1 ${body}`}>{tagline}</p>}
      <p className="mt-5 font-serif text-[clamp(2.4rem,4vw,3rem)] font-medium leading-none tracking-[-0.025em] tabular-nums">{price}</p>
      {priceNote && <p className={`mt-2 text-sm font-bold ${accent}`}>{priceNote}</p>}
      {audience && <p className={`mt-3 text-[15px] leading-snug ${body}`}>{audience}</p>}
      <details className="group mt-5" open={featured}>
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-semibold border-current/30`}>
          <span>What’s included</span>
          <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
        </summary>
        <ul className="mt-2 space-y-2 text-sm leading-relaxed">
          {inheritsFrom && <li className="font-semibold">Everything in {inheritsFrom}, plus:</li>}
          {includes.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className={accent}>–</span>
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
