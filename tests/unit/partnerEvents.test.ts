import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COHOST_LINE,
  brunchEvent,
  getPartnerEvent,
  isRetreatPublic,
  partnerEventPath,
  partnerEvents,
  retreatEvent,
  retreatPaymentOptions,
  visiblePartnerEvents,
} from "@/lib/partner-events";

afterEach(() => vi.unstubAllEnvs());

describe("co-host framing", () => {
  it("names both hosts with equal weight", () => {
    expect(COHOST_LINE).toBe("Co-hosted by Living Water Network and Malchut Impact Collective");
  });
  it("sends no guest back to the co-host's site, and never says 'hosted by Malchut'", () => {
    const dirs = ["src/lib/partner-events.ts", "src/components/events", "src/components/sections/PartnerEvents.tsx", "src/app/events/[slug]/page.tsx"];
    const files = dirs.flatMap((d) => {
      const abs = join(process.cwd(), d);
      return d.endsWith(".ts") || d.endsWith(".tsx") ? [abs] : readdirSync(abs).map((f) => join(abs, f));
    });
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      expect(src, f).not.toMatch(/malchutcollective\.org/i);
      expect(src, f).not.toMatch(/organizerUrl/);
      expect(src, f).not.toMatch(/(?<!co-)hosted by Malchut/i);
      expect(src, f).not.toMatch(/organizer packages|see their full menu/i);
    }
  });
});

describe("brunch (verified against Luma on 2026-12-07)", () => {
  it("uses the public Luma listing and verified prices", () => {
    expect(brunchEvent.lumaUrl).toBe("https://luma.com/ba95rg79");
    expect(brunchEvent.dateTime).toBe("2027-01-16");
    expect(brunchEvent.tickets.map((t) => [t.name, t.price])).toEqual([
      ["The Table", 85],
      ["The Sharpening Experience", 149],
      ["Inner Council VIP", 249],
    ]);
    expect(brunchEvent.priceFrom).toBe(85);
  });
  it("does not claim approval is required (Luma lists none of the tickets as approval-only)", () => {
    expect(brunchEvent.tickets.every((t) => t.requiresApproval === false)).toBe(true);
  });
  it("makes no unverifiable popularity or scarcity claims", () => {
    const src = readFileSync(join(process.cwd(), "src/components/events/BrunchPage.tsx"), "utf8") + JSON.stringify(brunchEvent);
    expect(src).not.toMatch(/most popular|best seller|selling fast|almost sold|limited spots|sold out/i);
  });
  it("frames each ticket with an audience line and honest price steps", () => {
    expect(brunchEvent.tickets.every((t) => t.audience.length > 20)).toBe(true);
    expect(brunchEvent.tickets[1].upgradeNote).toBe("+$" + (149 - 85) + " over The Table");
    expect(brunchEvent.tickets[2].upgradeNote).toBe("+$" + (249 - 149) + " over The Sharpening Experience");
  });
  it("publishes the Brunch menu, advance request timing and a conditional retreat handoff without decorative emoji", () => {
    const source = readFileSync(join(process.cwd(), "src/components/events/BrunchPage.tsx"), "utf8");
    expect(source).toMatch(/Market Table and Brazilian sides/);
    expect(source).toMatch(/Branzino, salmon and cauliflower steak/);
    expect(source).toMatch(/January 14 at 11:30 a\.m\. ET/);
    expect(source).toMatch(/isRetreatPublic\(\) &&/);
    expect(source).not.toMatch(new RegExp("\\p{Extended_Pictographic}", "u"));
  });
  it("does not promise a retreat credit", () => {
    expect(JSON.stringify(brunchEvent)).not.toMatch(/credit/i);
  });
  it("leads with the Fogo sign and keeps the dining room and food below", () => {
    expect(brunchEvent.hero.src).toMatch(/fogo-arrival\.webp$/);
    expect(brunchEvent.gallery.some((photo) => photo.src.endsWith("/fogo-churrasco.webp"))).toBe(true);
    expect(brunchEvent.arrival.src).toMatch(/fogo-dining\.webp$/);
  });
  it("uses seven distinct photos that exist on disk, hero not repeated in the gallery", () => {
    const srcs = new Set([
      brunchEvent.hero, brunchEvent.arrival, brunchEvent.dining.large, brunchEvent.dining.detail,
      brunchEvent.dining.plate, brunchEvent.room, ...brunchEvent.gallery,
    ].map((i) => i.src));
    expect(srcs.size).toBe(7);
    for (const src of Array.from(srcs)) expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
    expect(brunchEvent.gallery.map((i) => i.src)).not.toContain(brunchEvent.hero.src);
  });
});

describe("Luma links", () => {
  it("only the two canonical Luma URLs exist in event sources: no query strings, old or personalized links", () => {
    const files = ["src/lib/partner-events.ts", "src/components/events/BrunchPage.tsx", "src/components/events/RetreatPage.tsx", "src/app/events/[slug]/page.tsx", "src/components/sections/PartnerEvents.tsx"];
    const urls = files.flatMap((f) => readFileSync(join(process.cwd(), f), "utf8").match(/https?:\/\/(?:www\.)?(?:lu\.ma|luma\.com)[^\s"'`)]*/g) ?? []).filter((u) => !u.includes("${"));
    expect(new Set(urls)).toEqual(new Set(["https://luma.com/ba95rg79", "https://luma.com/4yww86pq"]));
  });
});

describe("retreat (public Luma listing)", () => {
  it("keeps the location private and uses no property photos", () => {
    expect(retreatEvent.launchStatus).toBe("open");
    expect(retreatEvent.region).toBe("North Georgia mountains");
    expect(JSON.stringify(retreatEvent)).not.toMatch(/Blue Ridge|\/images\/events\/masculine-journey\/cabin/);
    const dir = join(process.cwd(), "public/images/events/masculine-journey");
    expect(readdirSync(dir).filter((f) => f.startsWith("cabin"))).toEqual([]);
  });
  it("matches the three public Luma tickets, including the bookable VIP option", () => {
    expect(retreatEvent.tickets.map((t) => [t.name, t.price])).toEqual([
      ["Brotherhood · Shared room", 1547],
      ["Executive · Private room", 1997],
      ["Ultimate VIP Experience", 3997],
    ]);
    expect(retreatEvent.tickets.map((t) => retreatPaymentOptions(t.price))).toEqual([
      { paidInFull: 1314.95, twoPaymentTotal: 1392.3, twoPaymentEach: 696.15, threePaymentFirst: 386.75, threePaymentSecond: 386.75, threePaymentFinal: 773.5 },
      { paidInFull: 1697.45, twoPaymentTotal: 1797.3, twoPaymentEach: 898.65, threePaymentFirst: 499.25, threePaymentSecond: 499.25, threePaymentFinal: 998.5 },
      { paidInFull: 3397.45, twoPaymentTotal: 3597.3, twoPaymentEach: 1798.65, threePaymentFirst: 999.25, threePaymentSecond: 999.25, threePaymentFinal: 1998.5 },
    ]);
    expect(retreatEvent.rooms.find((r) => r.id === "vip")?.detail).toMatch(/private round-trip executive SUV/);
    expect(retreatEvent.included).toContain("Round-trip transportation from Atlanta with every ticket");
    expect("reviewNotes" in retreatEvent).toBe(false);
  });
  it("is public unless the flag is explicitly switched off", () => {
    vi.stubEnv("PARTNER_RETREAT_PUBLIC", undefined);
    expect(isRetreatPublic()).toBe(true);
    expect(visiblePartnerEvents()).toHaveLength(2);
    vi.stubEnv("PARTNER_RETREAT_PUBLIC", "0");
    expect(isRetreatPublic()).toBe(false);
    expect(visiblePartnerEvents().map((e) => e.kind)).toEqual(["brunch"]);
    expect(getPartnerEvent(retreatEvent.slug)).toBeUndefined();
  });
  it("uses the intended Luma destination without leaking private notes", () => {
    expect(retreatEvent.lumaUrl).toBe("https://luma.com/4yww86pq");
    const src = readFileSync(join(process.cwd(), "src/components/events/RetreatPage.tsx"), "utf8");
    expect(src).not.toMatch(/private-review|reviewNotes/);
  });
  it("has distinct routes", () => {
    expect(new Set(partnerEvents.map(partnerEventPath)).size).toBe(2);
    expect(retreatEvent.lumaUrl).toBe("https://luma.com/4yww86pq");
  });
});
