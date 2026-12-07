import { ImageResponse } from "next/og";
import { COHOST_LINE, formatUSD, getPartnerEvent, visiblePartnerEvents } from "@/lib/partner-events";

export const alt = "The Masculine Journey, co-hosted by Living Water Network and Malchut Impact Collective";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return visiblePartnerEvents().map(({ slug }) => ({ slug }));
}

/** Typographic share card: original artwork, no photography, no location detail beyond the public venue. */
export default function Image({ params }: { params: { slug: string } }) {
  const event = getPartnerEvent(params.slug);
  const brunch = event?.kind === "brunch";
  const bg = brunch ? "linear-gradient(135deg,#1a100b 0%,#3a210f 60%,#8a4b12 130%)" : "linear-gradient(160deg,#0b1f1a 0%,#10302a 65%,#a8573a 150%)";
  const accent = brunch ? "#e8a33d" : "#f2a65a";
  const line = event ? (brunch ? `Fogo de Chão Buckhead · From ${formatUSD(event.priceFrom)}` : "North Georgia mountains") : "";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: bg, color: "#fbf3e4" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: accent, fontWeight: 700 }}>The Masculine Journey</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 700, lineHeight: 1.02 }}>{event?.name ?? "Events"}</div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 20, color: "#f3d9a6" }}>{event ? `${event.dateLabel} · ${line}` : ""}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#fbf3e4", borderTop: `2px solid ${accent}`, paddingTop: 24 }}>{COHOST_LINE}</div>
      </div>
    ),
    size,
  );
}
