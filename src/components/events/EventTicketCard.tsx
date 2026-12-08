import type { ReactNode } from "react";

type Tone = "amber" | "forest";

const colors = {
  amber: {
    base: "border-[#2b1a10]/20 bg-[#fffaf0] text-[#2b1a10]",
    featured: "bg-[#1f130c] text-[#fbf3e4] ring-2 ring-[#e8a33d]",
    accent: "text-[#8a4b12]",
    featuredAccent: "text-[#f3c06a]",
    body: "text-[#4a3321]",
    featuredBody: "text-[#fbf3e4]/90",
    border: "border-[#2b1a10]/15",
    featuredBorder: "border-[#fbf3e4]/20",
  },
  forest: {
    base: "border-[#10261f]/20 bg-[#fbf7ee] text-[#10261f]",
    featured: "bg-[#10261f] text-[#fbf7ee] ring-2 ring-[#f2a65a]",
    accent: "text-[#1f6b4f]",
    featuredAccent: "text-[#f8bb7d]",
    body: "text-[#2f4a3f]",
    featuredBody: "text-[#fbf7ee]/90",
    border: "border-[#10261f]/15",
    featuredBorder: "border-[#fbf7ee]/20",
  },
} satisfies Record<Tone, Record<string, string>>;

export function EventTicketCard({
  tone, featured, label, name, tagline, price, priceNote, audience, inheritsFrom, includes, action,
}: {
  tone: Tone;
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
  const color = colors[tone];
  const accent = featured ? color.featuredAccent : color.accent;
  const body = featured ? color.featuredBody : color.body;
  return (
    <article className={`flex flex-col rounded-2xl p-6 sm:p-7 ${featured ? color.featured : `border ${color.base}`}`}>
      <p className={`text-xs font-extrabold uppercase tracking-[0.18em] ${accent}`}>{label}</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight">{name}</h3>
      {tagline && <p className={`mt-1 ${body}`}>{tagline}</p>}
      <p className="mt-5 font-serif text-5xl font-semibold leading-none tabular-nums min-[360px]:text-6xl">{price}</p>
      {priceNote && <p className={`mt-2 text-sm font-bold ${accent}`}>{priceNote}</p>}
      {audience && <p className={`mt-3 text-[15px] leading-snug ${body}`}>{audience}</p>}
      <details className="group mt-5" open={featured}>
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-bold ${featured ? color.featuredBorder : color.border}`}>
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
