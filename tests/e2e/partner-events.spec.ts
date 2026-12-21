import { expect, test, type Page } from "@playwright/test";

const BRUNCH = "/events/the-masculine-journey-mens-brunch";
const RETREAT = "/events/the-masculine-journey-cabin-retreat";
// Released unless explicitly disabled.
const RETREAT_ON = process.env.PARTNER_RETREAT_PUBLIC !== "0";

async function noHorizontalOverflow(page: Page) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  expect(sw).toBeLessThanOrEqual(iw);
}

async function noMalchutLinks(page: Page) {
  await expect(page.locator('a[href*="malchut"]')).toHaveCount(0);
  await expect(page.getByText(/organizer packages|see their full menu|hosted by malchut/i)).toHaveCount(0);
}

test("events hub welcomes visitors and links to the event pages", async ({ page }) => {
  await page.goto("/events");
  await expect(page.getByRole("heading", { name: /There[’']s a place for you here/, level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore upcoming events" })).toHaveAttribute("href", "#upcoming-events");
  await expect(page.getByText(/Co-hosted by Living Water Network and Malchut Impact Collective/).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Men’s Brunch at Fogo de Chão Buckhead/ })).toHaveAttribute("href", BRUNCH);
  await expect(page.getByRole("link", { name: /Men’s Cabin Retreat/ })).toHaveCount(RETREAT_ON ? 1 : 0);
  await expect(page.locator(`a[href="${RETREAT}"]`)).toHaveCount(RETREAT_ON ? 1 : 0);
  await expect(page.getByRole("heading", { name: "Headwaters", level: 2 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Headwaters" })).toHaveAttribute("href", "/events/headwaters");
  await expect(page.locator("#notify")).toHaveAttribute("href", "/events/headwaters#notify");
  await noHorizontalOverflow(page);
  await noMalchutLinks(page);
});

test.describe("Men’s Brunch", () => {
  test("identifies the event, both hosts, what’s included and the one ticket path", async ({ page }) => {
    await page.goto(BRUNCH);
    await expect(page.getByRole("heading", { name: /Men’s Brunch/, level: 1 })).toBeVisible();
    const hero = page.locator("#brunch-hero");
    await expect(hero.getByText("Co-hosted by")).toBeVisible();
    await expect(hero.getByText("Living Water Network", { exact: true })).toBeVisible();
    await expect(hero.getByText("Malchut Impact Collective", { exact: true })).toBeVisible();
    await expect(hero.getByText(/Brazilian churrasco included with every ticket/)).toBeVisible();
    await expect(hero.getByText(/Jan 16, 2027/).locator("visible=true").first()).toBeVisible();
    await expect(hero.getByText(/Buckhead/).locator("visible=true").first()).toBeVisible();
    await expect(hero.getByText(/11:30 a\.m\./).locator("visible=true").first()).toBeVisible();
    // The ticket action is in view without scrolling.
    const cta = hero.getByRole("button", { name: /Reserve your seat · \$85/ });
    await expect(cta).toBeInViewport();
    // Only the direct fallback is a Luma link; primary ticket actions are buttons.
    const hrefs = await page.locator('a[href*="luma.com"]:visible').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    expect(hrefs).toHaveLength(1);
    expect(new Set(hrefs)).toEqual(new Set(["https://luma.com/ba95rg79"]));
    await expect(page.locator("[data-event-page] iframe")).toHaveCount(0);
    for (const price of ["$85", "$149", "$249"]) await expect(page.locator("#tickets").getByText(price, { exact: true })).toBeVisible();
    await expect(page.getByText(/approval/i)).toHaveCount(0);
    await expect(hero.getByText(/Checkout opens here/)).toBeVisible();
    await expect(page.getByText(/Fogo de Chão Buckhead/).first()).toBeVisible();
    await noMalchutLinks(page);
    await noHorizontalOverflow(page);
  });

  test("ticket cards are honest, and the page bridges to LWN's own pathway", async ({ page }) => {
    await page.goto(BRUNCH);
    await expect(page.getByText(/most popular/i)).toHaveCount(0);
    await expect(page.locator("#tickets").getByText("+$64 over The Table")).toBeVisible();
    await expect(page.locator("#tickets").getByRole("button", { name: "Choose The Sharpening Experience, $149" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Iron Sharpening Iron: mentorship/ })).toHaveAttribute("href", "/programs/mentorship");
    await expect(page.getByRole("link", { name: /Groundwork cohort/ })).toHaveAttribute("href", "/cohort");
  });

  test("orders Brunch tiers by price with distinct colors", async ({ page }) => {
    await page.goto(BRUNCH);
    await checkTierLayout(page, "#tickets", ["Inner Council VIP", "The Sharpening Experience", "The Table"]);
  });

  test("opens the exact Brunch ticket in-page from hero, cards and mobile bar", async ({ page }) => {
    await page.route("https://luma.com/embed/event/**", route =>
      route.fulfill({ contentType: "text/html", body: "<h1>Checkout frame</h1>" }),
    );
    await page.goto(BRUNCH);
    const table = "ttype-DMtT7lHongwnjOT";
    const cases = [
      { opener: page.locator("#brunch-hero").getByRole("button", { name: "Reserve your seat · $85" }), id: table },
      { opener: page.locator("#tickets").getByRole("button", { name: "Reserve your seat, The Table, $85" }), id: table },
      { opener: page.locator("#tickets").getByRole("button", { name: "Choose The Sharpening Experience, $149" }), id: "ttype-6e5J8IOnV8Mf93G" },
      { opener: page.locator("#tickets").getByRole("button", { name: "Choose Inner Council VIP, $249" }), id: "ttype-2w9AQ6svvBvd3rP" },
    ];
    if ((page.viewportSize()?.width ?? 0) < 768) {
      await page.locator("#fogo").scrollIntoViewIfNeeded();
      cases.unshift({
        opener: page.locator(".fixed").getByRole("button", { name: "Reserve your seat · $85" }),
        id: table,
      });
    }
    for (const { opener, id } of cases) {
      await opener.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      const frame = dialog.locator("iframe");
      await expect(frame).toHaveAttribute("src", "https://luma.com/embed/event/evt-dtXTywOgIyP1d0U/simple?tt=" + id);
      await expect(frame.contentFrame().getByRole("heading", { name: "Checkout frame" })).toBeVisible();
      await expect(dialog.getByRole("link", { name: "Open directly on Luma" })).toHaveAttribute("href", "https://luma.com/ba95rg79");
      expect(new URL(page.url()).pathname).toBe(BRUNCH);
      await dialog.getByRole("button", { name: "Close" }).click();
      await expect(dialog).toHaveCount(0);
      await expect(opener).toBeFocused();
    }
  });

  test("guests can open menu details and find the meal request cutoff", async ({ page }) => {
    await page.goto(BRUNCH);
    const menu = page.locator("#fogo");
    await menu.locator("summary").filter({ hasText: "Alternative entrées" }).click();
    await expect(menu.getByText(/Branzino, salmon and cauliflower steak/)).toBeVisible();
    await expect(menu.getByText(/January 14 at 11:30 a\.m\. ET/)).toBeVisible();
    await expect(page.getByRole("link", { name: /Explore the Men’s Cabin Retreat/ })).toHaveCount(RETREAT_ON ? 1 : 0);
  });

  test("serves a share card image", async ({ request }) => {
    const res = await request.get(BRUNCH + "/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  test("gallery works by button, dots and keyboard", async ({ page }) => {
    await page.goto(BRUNCH);
    const g = page.getByRole("region", { name: "Reference photos of Fogo de Chão" });
    await g.scrollIntoViewIfNeeded();
    await expect(g.getByText("1 / 6")).toBeVisible();
    await g.getByRole("button", { name: "Next photo" }).click();
    await expect(g.getByText("2 / 6")).toBeVisible();
    await g.getByRole("list").focus();
    await page.keyboard.press("End");
    await expect(g.getByText("6 / 6")).toBeVisible();
    await page.keyboard.press("Home");
    await expect(g.getByText("1 / 6")).toBeVisible();
  });

  test("all images load", async ({ page }) => {
    await page.goto(BRUNCH);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    });
    await page.waitForLoadState("networkidle");
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    expect(broken).toEqual([]);
  });

  test("with reduced motion the content is fully visible and not animated in", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(BRUNCH);
    const anim = await page.locator("h1").evaluate((el) => getComputedStyle(el).animationName);
    expect(anim).toBe("none");
    await expect(page.getByRole("heading", { name: /Men’s Brunch/, level: 1 })).toBeVisible();
    await ctx.close();
  });

  test("meta names both hosts and carries Event structured data", async ({ page }) => {
    await page.goto(BRUNCH);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Co-hosted by Living Water Network and Malchut Impact Collective/);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    const event = ld.map((t) => JSON.parse(t)).find((j) => j["@type"] === "Event");
    expect(event.organizer.map((o: { name: string }) => o.name)).toEqual(["Living Water Network", "Malchut Impact Collective"]);
    expect(event.offers.map((o: { price: number }) => o.price)).toEqual([85, 149, 249]);
  });
});

test("retreat is absent with the release flag off: route, index and sitemap", async ({ page, request }) => {
  test.skip(RETREAT_ON, "flag-on run");
  expect((await page.goto(RETREAT))?.status()).toBe(404);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(BRUNCH);
  expect(sitemap).not.toContain("cabin-retreat");
});

async function checkTierLayout(page: Page, section: string, headings: string[]) {
  const cards = page.locator(`${section} article`);
  await expect(cards.getByRole("heading")).toHaveText(headings);
  const styles = await cards.evaluateAll(elements => elements.map(el => {
    const { x, y } = el.getBoundingClientRect();
    const styles = getComputedStyle(el);
    return { x, y, surface: styles.backgroundColor, edge: styles.borderTopColor, tone: el.getAttribute("data-ticket-tone") };
  }));
  expect(styles.map(s => s.tone)).toEqual(["diamond", "sapphire", "gold"]);
  expect(styles.map(s => s.edge)).toEqual(["rgb(119, 133, 146)", "rgb(82, 119, 162)", "rgb(156, 118, 57)"]);
  expect(styles.map(s => s.surface)).toEqual(["rgb(230, 235, 239)", "rgb(23, 56, 97)", "rgb(219, 193, 138)"]);
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    expect(styles[0].x).toBeLessThan(styles[1].x);
    expect(styles[1].x).toBeLessThan(styles[2].x);
    expect(styles[0].y).toBe(styles[2].y);
  } else {
    expect(styles[0].y).toBeLessThan(styles[1].y);
    expect(styles[1].y).toBeLessThan(styles[2].y);
  }
}

test.describe("Men’s Cabin Retreat", () => {
  test.skip(!RETREAT_ON, "retreat release flag is off");
  test("shows the weekend, rooms, inclusions, travel and registration status", async ({ page }) => {
    await page.goto(RETREAT);
    await expect(page.getByRole("heading", { name: "Men’s Cabin Retreat", level: 1 })).toBeVisible();
    await expect(page.locator("#retreat-hero").getByText("Malchut Impact Collective", { exact: true })).toBeVisible();
    await expect(page.locator("#retreat-hero").getByText("Living Water Network", { exact: true })).toBeVisible();
    for (const d of ["Friday", "Saturday", "Sunday"]) await expect(page.locator("#weekend").getByText(new RegExp(`\\b${d}\\b`)).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Where you’ll sleep" })).toBeVisible();
    await expect(page.getByText(/Includes private round-trip executive SUV/)).toBeVisible();
    await expect(page.getByRole("heading", { name: "Everything but the drive home" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Getting there" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Request your place" })).toBeVisible();
    await expect(page.getByText(/exact location shared privately/)).toBeVisible();
    await noMalchutLinks(page);
    await noHorizontalOverflow(page);
  });

  test("shows public Luma prices, approval terms and one booking destination", async ({ page, request }) => {
    await page.goto(RETREAT);
    const registration = page.locator("#registration");
    await checkTierLayout(page, "#registration", ["Ultimate VIP Experience", "Executive · Private room", "Brotherhood · Shared room"]);
    const packages = registration.getByRole("article");
    await expect(packages).toHaveCount(3);
    const pricesAndDeposits = [["$3,997", "$3,397.45"], ["$1,997", "$1,697.45"], ["$1,547", "$1,314.95"]];
    for (let index = 0; index < pricesAndDeposits.length; index++) {
      const [price, deposit] = pricesAndDeposits[index];
      const card = packages.nth(index);
      await expect(card.getByText(price, { exact: true })).toBeVisible();
      await expect(card.getByText(`Full price · ${deposit} if paid in full`, { exact: true })).toBeVisible();
      const details = card.locator("details");
      expect(await details.evaluate((element: HTMLDetailsElement) => element.open)).toBe(index === 0);
      if (index > 0) await details.locator("summary").click();
      await expect(card.getByRole("list")).toBeVisible();
    }
    await expect(registration.getByText(/the hosts must approve it before Luma captures payment/)).toBeVisible();
    await expect(registration.getByRole("link", { name: "Open directly on Luma" })).toHaveAttribute("href", "https://luma.com/4yww86pq");
    await expect(registration.getByText("In-room snacks and refreshments")).toBeVisible();
    await expect(registration.getByText("Additional guest-speaker access and exclusive Inner Council conversations")).toBeVisible();
    await expect(page.locator("[data-private-review]")).toHaveCount(0);
    expect(await (await request.get("/sitemap.xml")).text()).toContain(RETREAT);
  });

  test("opens the correct Luma embed in place and restores focus for all three packages", async ({ page }) => {
    await page.route("https://luma.com/embed/event/**", route =>
      route.fulfill({ contentType: "text/html", body: "<h1>Checkout frame</h1>" }),
    );
    await page.goto(RETREAT);
    const registration = page.locator("#registration");
    const packages = [
      ["Brotherhood · Shared room", "ttype-0Z1sUKWruXWVb5L"],
      ["Executive · Private room", "ttype-XKsWA8sAXhB0kd2"],
      ["Ultimate VIP Experience", "ttype-YmrXLVM7p0JqJbY"],
    ];
    for (const [name, id] of packages) {
      const opener = registration.getByRole("button", { name: "Request " + name, exact: true });
      await opener.click();
      const dialog = page.getByRole("dialog", { name });
      await expect(dialog).toBeVisible();
      const frame = dialog.locator("iframe");
      await expect(frame).toHaveAttribute("src", "https://luma.com/embed/event/evt-wJIxUlHiqLsu4GF/simple?tt=" + id);
      await expect(frame.contentFrame().getByRole("heading", { name: "Checkout frame" })).toBeVisible();
      expect(new URL(page.url()).pathname).toBe(RETREAT);
      await dialog.getByRole("button", { name: "Close" }).click();
      await expect(dialog).toHaveCount(0);
      await expect(opener).toBeFocused();
    }
  });
});

test("an unrelated events slug returns not found", async ({ page }) => {
  const response = await page.goto("/events/no-such-partner-event");
  expect(response?.status()).toBe(404);
});

test("Headwaters stands on its own and the interest form keeps its existing delivery path", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload.email).toBe("gala-test@example.com");
    expect(payload.subject).toBe("Headwaters Gala Interest");
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/events");
  await page.getByRole("link", { name: "Explore Headwaters" }).click();
  await expect(page).toHaveURL(/\/events\/headwaters$/);
  await expect(page.getByRole("heading", { name: /Headwaters.*Living Water Network Gala/, level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: /All events/ })).toHaveAttribute("href", "/events");
  await expect(page.getByText("This is not a ticket, invitation, or reservation.", { exact: false })).toBeVisible();
  // Let React hydrate before typing, otherwise controlled inputs reset.
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Full Name").fill("Gala Test");
  await page.getByLabel("Email Address").fill("gala-test@example.com");
  await expect(page.getByLabel("Email Address")).toHaveValue("gala-test@example.com");
  await page.getByRole("button", { name: "Get Gala Updates" }).click();
  await expect(page.getByRole("heading", { name: "We received your request." })).toBeVisible();
  await noHorizontalOverflow(page);
});
