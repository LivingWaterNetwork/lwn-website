"use client";

import { useEffect, useState } from "react";
import { EventTicketCheckout } from "./EventTicketCheckout";

/**
 * Mobile-only bottom bar with the one ticket action. Appears once the hero has
 * scrolled away and hides again while the ticket section is on screen, so it
 * never duplicates a CTA the guest is already looking at.
 */
export function StickyTicketBar({
  href,
  checkout,
  label,
  detail,
  heroId,
  endId,
  external = true,
  theme,
}: {
  href: string;
  checkout?: { name: string; ticketId: string; eventId: string; lumaUrl: string };
  label: string;
  detail: string;
  heroId: string;
  endId: string;
  external?: boolean;
  theme: "amber" | "forest";
}) {
  const [heroOut, setHeroOut] = useState(false);
  const [endIn, setEndIn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const end = document.getElementById(endId);
    if (!hero || !end) return;
    const a = new IntersectionObserver(([e]) => setHeroOut(!e.isIntersecting), { threshold: 0.05 });
    const b = new IntersectionObserver(([e]) => setEndIn(e.isIntersecting), { threshold: 0.15 });
    a.observe(hero);
    b.observe(end);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, [heroId, endId]);

  const show = heroOut && !endIn;
  const skin =
    theme === "amber"
      ? "border-[#e8a33d]/30 bg-[#1a100b]/95 text-[#fbf3e4]"
      : "border-[#f2a65a]/30 bg-[#0b1f1a]/95 text-[#fbf3e4]";
  const btn =
    theme === "amber"
      ? "bg-[#e8a33d] text-[#2a1608]"
      : "bg-[#f2a65a] text-[#2a1608]";

  const actionClassName = `inline-flex min-h-11 shrink-0 items-center rounded-sm px-4 text-sm font-semibold ${btn}`;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${skin} ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <p className="text-sm font-semibold leading-tight">{detail}</p>
        {checkout ? (
          <EventTicketCheckout {...checkout} ariaLabel={label} tabIndex={show ? 0 : -1} actionClassName={actionClassName}>{label}</EventTicketCheckout>
        ) : <a
          href={href}
          tabIndex={show ? 0 : -1}
          {...(external ? { rel: "noopener" } : {})}
          className={actionClassName}
        >
          {label}
        </a>}
      </div>
    </div>
  );
}
