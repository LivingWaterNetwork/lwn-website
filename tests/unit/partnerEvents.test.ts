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
  it("does not promise a retreat credit", () => {
    expect(JSON.stringify(brunchEvent)).not.toMatch(/credit/i);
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

describe("retreat (blocked from public launch)", () => {
  it("is blocked, keeps the location private, and uses no property photos", () => {
    expect(retreatEvent.launchStatus).toBe("blocked");
    expect(retreatEvent.region).toBe("North Georgia mountains");
    expect(JSON.stringify(retreatEvent)).not.toMatch(/Blue Ridge|\/images\/events\/masculine-journey\/cabin/);
    const dir = join(process.cwd(), "public/images/events/masculine-journey");
    expect(readdirSync(dir).filter((f) => f.startsWith("cabin"))).toEqual([]);
  });
  it("shows no price or deposit outside the private-review notes", () => {
    const { reviewNotes, ...rest } = retreatEvent;
    expect(JSON.stringify(rest)).not.toMatch(/\$\d/);
    expect(reviewNotes.some((n) => n.status === "conflict")).toBe(true);
    expect(reviewNotes.find((n) => n.item === "Signed-out registration")?.status).toBe("unverified");
  });
  it("is hidden in production unless explicitly opened, visible in previews", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(isRetreatPublic()).toBe(false);
    expect(visiblePartnerEvents().map((e) => e.kind)).toEqual(["brunch"]);
    expect(getPartnerEvent(retreatEvent.slug)).toBeUndefined();
    vi.stubEnv("PARTNER_RETREAT_PUBLIC", "1");
    expect(isRetreatPublic()).toBe(true);
    vi.unstubAllEnvs();
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(visiblePartnerEvents()).toHaveLength(2);
  });
  it("has distinct routes", () => {
    expect(new Set(partnerEvents.map(partnerEventPath)).size).toBe(2);
    expect(retreatEvent.lumaUrl).toBe("https://luma.com/4yww86pq");
  });
});
