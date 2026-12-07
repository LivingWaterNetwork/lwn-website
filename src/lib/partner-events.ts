/**
 * The Masculine Journey — co-hosted by Living Water Network and Malchut
 * Impact Collective. Two events, two personalities, one source of truth.
 *
 * Facts below were checked against the public Luma listings on 2026-12-07.
 * Anything still unresolved is flagged in `reviewNotes` and is shown only in
 * the retreat page's private-review panel.
 */

export const COHOST_LINE =
  "Co-hosted by Living Water Network and Malchut Impact Collective";

export const COHOSTS = [
  { name: "Living Water Network", abbr: "LWN" },
  { name: "Malchut Impact Collective", abbr: "Malchut" },
] as const;

export const EVENTS_CONTACT_EMAIL = "info@lwnetwork.org";

export interface PartnerEventImage {
  src: `/images/${string}`;
  alt: string;
  caption: string;
  /** CSS object-position for art direction. */
  position?: string;
}

export interface BrunchTicket {
  name: string;
  /** Short label for buttons. */
  short: string;
  price: number;
  tagline: string;
  /** Who this ticket is for, in one line. */
  audience: string;
  /** Price step over the previous ticket, shown as value framing. */
  upgradeNote?: string;
  /** Verified on Luma: whether the host must approve before purchase. */
  requiresApproval: boolean;
  includes: readonly string[];
  inheritsFrom?: string;
}

export interface RetreatRoom {
  id: "shared" | "private" | "vip";
  name: string;
  summary: string;
  detail: string;
  inquiryOnly?: boolean;
}

interface EventBase {
  slug: string;
  name: string;
  /** Plain-language one-liner used in cards, metadata and social previews. */
  tagline: string;
  dateLabel: string;
  /** ISO date (kept for <time> and sitemap). */
  dateTime: string;
  startISO: string;
  endISO: string;
  timeLabel: string;
  lumaUrl: `https://luma.com/${string}`;
}

export interface BrunchEvent extends EventBase {
  kind: "brunch";
  venue: string;
  neighborhood: string;
  address: string;
  priceFrom: number;
  tickets: readonly BrunchTicket[];
  topics: ReadonlyArray<{ title: string; body: string }>;
  hero: PartnerEventImage;
  arrival: PartnerEventImage;
  dining: {
    large: PartnerEventImage;
    detail: PartnerEventImage;
    plate: PartnerEventImage;
  };
  room: PartnerEventImage;
  gallery: readonly PartnerEventImage[];
}

export interface RetreatEvent extends EventBase {
  kind: "retreat";
  region: string;
  /** "blocked" = not cleared for public launch; see reviewNotes. */
  launchStatus: "blocked" | "open";
  days: ReadonlyArray<{
    day: "Friday" | "Saturday" | "Sunday";
    scene: "dusk" | "morning" | "sunrise";
    kicker: string;
    title: string;
    body: string;
    marks: readonly string[];
  }>;
  rooms: readonly RetreatRoom[];
  included: readonly string[];
  stillConfirming: readonly string[];
  reviewNotes: ReadonlyArray<{
    item: string;
    luma: string;
    cohost: string;
    status: "conflict" | "unverified" | "ok";
  }>;
}

export type PartnerEvent = BrunchEvent | RetreatEvent;

// ---------------------------------------------------------------------------
// Brunch
// ---------------------------------------------------------------------------

const img = (
  file: string,
  alt: string,
  caption: string,
  position?: string,
): PartnerEventImage => ({
  src: `/images/events/masculine-journey/${file}.webp`,
  alt,
  caption,
  position,
});

const fogo = {
  churrasco: img(
    "fogo-churrasco",
    "Lamb chops roasting over glowing coals",
    "Churrasco over the coals",
    "50% 55%",
  ),
  arrival: img(
    "fogo-arrival",
    "A restaurant tower sign glowing against the evening sky",
    "The Fogo de Chão sign",
    "50% 40%",
  ),
  tableside: img(
    "fogo-tableside",
    "A server carving meat from a skewer at a white-clothed table",
    "Carved at the table",
    "48% 50%",
  ),
  carving: img(
    "fogo-carving",
    "A hand seasoning sliced roast on a wooden board",
    "Sliced, seasoned, served",
    "50% 55%",
  ),
  brunch: img(
    "fogo-brunch",
    "A brunch plate with waffles, fruit and sliced meat",
    "Brunch plate",
    "50% 55%",
  ),
  dining: img(
    "fogo-dining",
    "Long white-clothed tables running the length of a warm dining room",
    "A long table for the morning",
    "50% 60%",
  ),
  setting: img(
    "fogo-table-setting",
    "Folded napkins and place settings along a U-shaped table",
    "Place settings",
    "50% 56%",
  ),
};

export const brunchEvent: BrunchEvent = {
  slug: "the-masculine-journey-mens-brunch",
  kind: "brunch",
  name: "Men’s Brunch",
  tagline:
    "A Brazilian churrasco brunch at Fogo de Chão Buckhead and an honest conversation about faith, family and leadership.",
  dateLabel: "Saturday, January 16, 2027",
  dateTime: "2027-01-16",
  startISO: "2027-01-16T11:30:00-05:00",
  endISO: "2027-01-16T14:00:00-05:00",
  timeLabel: "11:30 a.m.–2:00 p.m. ET",
  venue: "Fogo de Chão",
  neighborhood: "Buckhead, Atlanta",
  address: "3101 Piedmont Rd NE, Atlanta, GA 30305",
  lumaUrl: "https://luma.com/ba95rg79",
  priceFrom: 85,
  tickets: [
    {
      name: "The Table",
      short: "The Table",
      price: 85,
      tagline: "Your seat at the table.",
      audience: "Come hungry and ready to talk. This is the full brunch.",
      requiresApproval: false,
      includes: [
        "Brazilian churrasco brunch at Fogo de Chão Buckhead",
        "Guided table conversation",
        "Digital reflection guide",
        "Community access",
      ],
    },
    {
      name: "The Sharpening Experience",
      short: "Sharpening",
      price: 149,
      tagline: "Take the conversation past Saturday.",
      audience: "For the man who wants a plan and a follow-up, not just a good morning.",
      upgradeNote: "+$64 over The Table",
      requiresApproval: false,
      inheritsFrom: "The Table",
      includes: [
        "Premium journal and executive pen",
        "90-Day Growth Plan",
        "Priority seating",
        "30-minute post-brunch Sharpening Session",
        "Next virtual Inner Council invitation",
        "Early cabin retreat access",
      ],
    },
    {
      name: "Inner Council VIP",
      short: "Inner Council VIP",
      price: 249,
      tagline: "The closest seat, and a private conversation.",
      audience: "For the man who wants a one-on-one conversation and the closest seat.",
      upgradeNote: "+$100 over The Sharpening Experience",
      requiresApproval: false,
      inheritsFrom: "The Sharpening Experience",
      includes: [
        "VIP welcome gift",
        "Reserved VIP seating",
        "Private 45–60 minute Inner Council",
        "Additional virtual Inner Council",
        "Priority access to future events",
      ],
    },
  ],
  topics: [
    {
      title: "What you carry",
      body: "The weight of work, family and the people who count on you, said out loud among men who carry the same.",
    },
    {
      title: "Where faith meets the week",
      body: "How what you believe shows up on a Tuesday: in your decisions, your temper, your calendar.",
    },
    {
      title: "How you lead",
      body: "At home, at work and in your friendships. What to keep, what to change, and who can help you do it.",
    },
  ],
  hero: fogo.churrasco,
  arrival: fogo.arrival,
  dining: { large: fogo.tableside, detail: fogo.carving, plate: fogo.brunch },
  room: fogo.dining,
  gallery: [fogo.dining, fogo.setting, fogo.brunch, fogo.carving, fogo.tableside, fogo.arrival],
};

// ---------------------------------------------------------------------------
// Retreat (blocked from public launch)
// ---------------------------------------------------------------------------

export const retreatEvent: RetreatEvent = {
  slug: "the-masculine-journey-cabin-retreat",
  kind: "retreat",
  name: "Men’s Cabin Retreat",
  tagline:
    "A weekend away in the North Georgia mountains: fire, meals, quiet and honest conversation with other men.",
  dateLabel: "February 5–7, 2027",
  dateTime: "2027-02-05",
  startISO: "2027-02-05T16:00:00-05:00",
  endISO: "2027-02-07T10:30:00-05:00",
  timeLabel: "Friday 4:00 p.m. to Sunday 10:30 a.m. ET",
  lumaUrl: "https://luma.com/4yww86pq",
  region: "North Georgia mountains",
  launchStatus: "blocked",
  days: [
    {
      day: "Friday",
      scene: "dusk",
      kicker: "Arrive and settle",
      title: "Leave the pace behind",
      body: "Check in from 4:00 p.m., drop your bag, and share dinner with the men you’ll spend the weekend with. The night opens with a guided conversation by the fire.",
      marks: ["4:00 p.m. arrival", "Dinner together", "Fireside opening"],
    },
    {
      day: "Saturday",
      scene: "morning",
      kicker: "Go deeper",
      title: "Make room to be honest",
      body: "A full day for the harder questions: guided conversations on faith and responsibility, time outdoors, space for quiet, and an evening conversation to close the day.",
      marks: ["Guided conversations", "Outdoor time", "Quiet space", "Evening conversation"],
    },
    {
      day: "Sunday",
      scene: "sunrise",
      kicker: "Choose a next step",
      title: "Take one thing home",
      body: "Close with reflection and a practical commitment for the next 90 days, then head home by 10:30 a.m.",
      marks: ["Closing reflection", "90-day commitment", "10:30 a.m. close"],
    },
  ],
  rooms: [
    {
      id: "shared",
      name: "Shared room",
      summary: "Your own designated bed in shared accommodation for two nights.",
      detail: "The full retreat, with the company of the room.",
    },
    {
      id: "private",
      name: "Private bedroom",
      summary: "A private bedroom for two nights, with in-room hospitality.",
      detail: "The same programming, with more space to unwind.",
    },
    {
      id: "vip",
      name: "Ultimate VIP",
      summary: "Premium private accommodation with concierge-level support.",
      detail: "Inquiry only. Not bookable through Luma.",
      inquiryOnly: true,
    },
  ],
  included: [
    "Two nights, February 5–7",
    "Scheduled meals and hospitality",
    "Welcome gifts",
    "Bible and leadership journal",
    "Full retreat programming, including The Sharpening Table and Inner Council",
    "Outdoor activities",
    "A 90-Day Personal Growth Plan",
  ],
  stillConfirming: [
    "Group transportation from Atlanta",
    "Final room options and prices",
    "Deposit and payment schedule",
  ],
  reviewNotes: [
    {
      item: "Tiers and full prices",
      luma: "Founding Brotherhood $1,447 (2 spots) · Founding Executive $1,997 (2) · Standard Brotherhood $1,797 (3) · Standard Executive $2,297 (3)",
      cohost: "Brotherhood $1,547 · Executive $1,997 · Ultimate VIP $3,997",
      status: "conflict",
    },
    {
      item: "Deposit",
      luma: "Flexible: at least 50% ($723.50 / $998.50 / $898.50 / $1,148.50); balance due Jan 22, 2027; Luma sales close Jan 23",
      cohost: "$773.50 / $998.50 / $1,998.50",
      status: "conflict",
    },
    {
      item: "Transportation",
      luma: "“Executive group transportation from Atlanta” listed on every tier",
      cohost: "Private round-trip SUV listed for VIP only",
      status: "conflict",
    },
    {
      item: "Ultimate VIP",
      luma: "Inquiry-only; not a Luma ticket",
      cohost: "Listed as a $3,997 package",
      status: "conflict",
    },
    {
      item: "Approval and payment capture",
      luma: "All tiers require host approval; payment is captured only after approval",
      cohost: "Not stated",
      status: "ok",
    },
    {
      item: "Signed-out registration",
      luma: "Listing page loads signed out (HTTP 200). The register-and-pay flow was not exercised: no orders were placed.",
      cohost: "—",
      status: "unverified",
    },
    {
      item: "Location privacy",
      luma: "Address hidden, guests only. This page names only “North Georgia mountains”.",
      cohost: "—",
      status: "ok",
    },
  ],
};

export const partnerEvents: readonly PartnerEvent[] = [brunchEvent, retreatEvent];

/**
 * The retreat is blocked from public launch until the Luma/co-host conflict
 * and signed-out registration are resolved. Production hides it entirely
 * (route 404s, no index card, no sitemap entry); previews and local dev show
 * it. Flip with PARTNER_RETREAT_PUBLIC=1 once the host sign-off is in.
 */
export function isRetreatPublic(): boolean {
  if (process.env.PARTNER_RETREAT_PUBLIC === "1") return true;
  return process.env.VERCEL_ENV !== "production";
}

export function visiblePartnerEvents(): readonly PartnerEvent[] {
  return partnerEvents.filter((e) => e.kind !== "retreat" || isRetreatPublic());
}

export function partnerEventPath(event: Pick<PartnerEvent, "slug">) {
  return `/events/${event.slug}` as const;
}

export function getPartnerEvent(slug: string): PartnerEvent | undefined {
  return visiblePartnerEvents().find((event) => event.slug === slug);
}

export function formatUSD(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}
