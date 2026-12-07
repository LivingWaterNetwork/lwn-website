"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import type { PartnerEventImage } from "@/lib/partner-events";

type Tone = "amber" | "forest";

const tones: Record<Tone, { btn: string; dotOn: string; dotOff: string; cap: string }> = {
  amber: {
    btn: "border-[#f6ecdc]/40 text-[#f6ecdc] hover:border-[#e8a33d] hover:text-[#e8a33d]",
    dotOn: "bg-[#e8a33d]",
    dotOff: "bg-[#f6ecdc]/35",
    cap: "text-[#f6ecdc]/85",
  },
  forest: {
    btn: "border-[#dfeadf]/40 text-[#dfeadf] hover:border-[#f2a65a] hover:text-[#f2a65a]",
    dotOn: "bg-[#f2a65a]",
    dotOff: "bg-[#dfeadf]/35",
    cap: "text-[#dfeadf]/85",
  },
};

/**
 * Swipeable gallery: native scroll-snap (touch swipe), arrow/Home/End keys on
 * the focused track, Previous/Next buttons and dot buttons. Smooth scrolling
 * is skipped when the visitor prefers reduced motion. Only the first slide
 * loads eagerly.
 */
export function EventGallery({
  images,
  tone = "amber",
  label,
}: {
  images: readonly PartnerEventImage[];
  tone?: Tone;
  label: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const t = tones[tone];

  const goTo = useCallback(
    (next: number) => {
      const el = track.current;
      if (!el || next < 0 || next >= images.length) return;
      const slide = el.children[next] as HTMLElement | undefined;
      if (!slide) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: slide.offsetLeft - el.offsetLeft,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [images.length],
  );

  function onScroll() {
    const el = track.current;
    if (!el) return;
    // The track can't scroll far enough for the last slides to reach the left
    // edge, so treat the scroll ends as first / last explicitly.
    if (el.scrollLeft <= 2) return setIndex(0);
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) return setIndex(images.length - 1);
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs((child as HTMLElement).offsetLeft - el.offsetLeft - el.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setIndex(best);
  }

  function onKeyDown(e: KeyboardEvent<HTMLUListElement>) {
    const map: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: images.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      goTo(map[e.key]);
    }
  }

  const btn = `inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-semibold transition aria-disabled:opacity-40 ${t.btn}`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={onScroll}
        aria-label={`${label}. Swipe, or use the left and right arrow keys.`}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-1 motion-reduce:scroll-auto [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <li
            key={image.src}
            aria-label={`${i + 1} of ${images.length}`}
            className="w-[78%] shrink-0 snap-start sm:w-[400px] lg:w-[420px]"
          >
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/30">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 420px, 78vw"
                  loading="eager"
                  className="ev-grade object-cover"
                  style={{ objectPosition: image.position }}
                />
              </div>
              <figcaption className={`mt-2 text-sm ${t.cap}`}>{image.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p aria-live="polite" className={`text-sm font-semibold tabular-nums ${t.cap}`}>
          {index + 1} / {images.length}
        </p>
        <div className="order-last flex w-full items-center justify-center gap-1 min-[400px]:order-none min-[400px]:w-auto" role="group" aria-label="Choose a photo">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className="group flex h-11 w-6 items-center justify-center"
            >
              <span className={`h-2 w-2 rounded-full transition-transform group-hover:scale-125 ${i === index ? t.dotOn : t.dotOff}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} aria-disabled={index === 0} onClick={() => goTo(index - 1)}>
            <span aria-hidden="true">←</span>
            <span className="sr-only">Previous photo</span>
          </button>
          <button type="button" className={btn} aria-disabled={index === images.length - 1} onClick={() => goTo(index + 1)}>
            <span aria-hidden="true">→</span>
            <span className="sr-only">Next photo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
