import { test as base, expect } from "@playwright/test";

const test = base.extend<{ networkGuard: void }>({
  networkGuard: [async ({ page, baseURL }, use) => {
    const unexpectedRequests: string[] = [];
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin === baseURL || ["data:", "blob:"].includes(url.protocol)) return route.continue();
      unexpectedRequests.push(url.toString());
      return route.abort();
    });
    await use();
    expect(errors, "browser runtime errors").toEqual([]);
    expect(unexpectedRequests, "the landing needs no API or third-party requests").toEqual([]);
  }, { auto: true }]
});

test("landing renders its hero and sections without the API", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Shorten it\.\s*Share it\.\s*See every click\./);
  await expect(page.getByRole("img", { name: "Sample Shortner workspace" })).toBeVisible();
  for (const name of ["Short links that report back.", "Print-ready QR codes, made on your device.", "Guardrails on every redirect."]) {
    await expect(page.getByRole("heading", { level: 3, name })).toBeVisible();
  }
  await expect(page.getByRole("contentinfo")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);
});

test("hero actions open the links dashboard and the QR builder", async ({ page }) => {
  // The links workspace checks API health; the landing itself makes no such request.
  await page.route("http://127.0.0.1:59999/**", (route) => route.fulfill({
    status: 503, contentType: "application/json", body: JSON.stringify({ message: "Backend unavailable" })
  }));
  await page.goto("/");
  const hero = page.getByRole("region", { name: /Shorten it/ });
  await hero.getByRole("link", { name: "Shorten a link" }).click();
  await expect(page).toHaveURL(/\/links$/);
  await expect(page.getByRole("button", { name: "Create short link" })).toBeVisible();
  await page.goto("/");
  await hero.getByRole("link", { name: "Make a QR code" }).click();
  await expect(page).toHaveURL(/\/qr$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("QR codes");
});

test("keyboard users can skip to content and reach the hero action", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard focus order is checked on desktop");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  const focusedOutline = async () => page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  await page.getByRole("region", { name: /Shorten it/ }).getByRole("link", { name: "Shorten a link" }).focus();
  expect(await focusedOutline()).not.toBe("none");
});
