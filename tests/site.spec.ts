import { test, expect } from "@playwright/test";

// ── Page rendering ──────────────────────────────────────────────

test.describe("All pages render", () => {
  const pages = [
    { path: "/", title: "Schabana Carolina Nawabi" },
    { path: "/about", heading: "About Me" },
    { path: "/science", heading: "Work & Science" },
    { path: "/sports", heading: "Sports & Active Life" },
    { path: "/gallery", heading: "Gallery" },
    { path: "/contact", heading: "Get in Touch" },
  ];

  for (const p of pages) {
    test(`${p.path} loads successfully`, async ({ page }) => {
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);

      if (p.title) {
        await expect(page).toHaveTitle(p.title);
      }
      if (p.heading) {
        await expect(page.locator("h2").first()).toContainText(p.heading);
      }
    });
  }
});

// ── Navigation ──────────────────────────────────────────────────

test.describe("Navigation", () => {
  test("navbar has all links", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("nav");
    for (const label of ["Home", "About", "Science", "Sports", "Gallery", "Contact"]) {
      await expect(nav.getByRole("link", { name: label })).toBeVisible();
    }
  });

  test("clicking About link navigates to /about", async ({ page }) => {
    await page.goto("/");
    await page.locator("nav").getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about/);
    await expect(page.locator("h2").first()).toContainText("About Me");
  });

  test("clicking Science link navigates to /science", async ({ page }) => {
    await page.goto("/");
    await page.locator("nav").getByRole("link", { name: "Science" }).click();
    await expect(page).toHaveURL(/\/science/);
  });
});

// ── Home page content ───────────────────────────────────────────

test.describe("Home page", () => {
  test("hero section visible with name and tagline", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Schabana Carolina Nawabi");
    await expect(page.getByText("Pharmacist | Food Science | Culture & Health")).toBeVisible();
  });

  test("has section preview cards", async ({ page }) => {
    await page.goto("/");
    for (const text of ["About Me", "Work & Science", "Sports", "Gallery"]) {
      await expect(page.getByText(text).first()).toBeVisible();
    }
  });

  test("CTA button links to about", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: "Learn More About Me" });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/about");
  });
});

// ── About page ──────────────────────────────────────────────────

test.describe("About page", () => {
  test("shows personal story content", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText("pharmacist").first()).toBeVisible();
    await expect(page.getByText("Indian-Afghan").first()).toBeVisible();
  });

  test("shows milestone cards", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText("Milestones")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
    await expect(page.getByText("Pharmacy Career")).toBeVisible();
  });

  test("shows quote section", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("blockquote")).toBeVisible();
  });
});

// ── Science page ────────────────────────────────────────────────

test.describe("Science page", () => {
  test("shows all expertise areas", async ({ page }) => {
    await page.goto("/science");
    for (const area of [
      "Pharmacy & Pharmaceutical Knowledge",
      "Food Science & Nutrition",
      "Supplements & Health",
      "Cultural Food Science",
    ]) {
      await expect(page.getByText(area)).toBeVisible();
    }
  });

  test("shows coming soon section", async ({ page }) => {
    await page.goto("/science");
    await expect(page.getByText("Coming Soon")).toBeVisible();
  });
});

// ── Sports page ─────────────────────────────────────────────────

test.describe("Sports page", () => {
  test("shows all sports", async ({ page }) => {
    await page.goto("/sports");
    for (const sport of ["Running", "Cycling", "Gym & Fitness", "Horse Riding"]) {
      await expect(page.getByRole("heading", { name: sport })).toBeVisible();
    }
  });

  test("shows achievements placeholder", async ({ page }) => {
    await page.goto("/sports");
    await expect(page.getByText("Achievements")).toBeVisible();
  });
});

// ── Gallery page ────────────────────────────────────────────────

test.describe("Gallery page", () => {
  test("shows Instagram link", async ({ page }) => {
    await page.goto("/gallery");
    const igLink = page.getByRole("link", { name: "@Schabana_Carolina" });
    await expect(igLink).toBeVisible();
    await expect(igLink).toHaveAttribute("href", /instagram/);
  });

  test("shows placeholder grid", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.getByText("Photo 1")).toBeVisible();
    await expect(page.getByText("Photo 6")).toBeVisible();
  });
});

// ── Contact page ────────────────────────────────────────────────

test.describe("Contact page", () => {
  test("has form fields", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Message")).toBeVisible();
  });

  test("has submit button", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("button", { name: "Send Message" })).toBeVisible();
  });

  test("has social links section", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByText("Connect With Me")).toBeVisible();
  });
});

// ── Footer ──────────────────────────────────────────────────────

test("footer shows copyright", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer")).toContainText("2026 Schabana Carolina Nawabi");
});

// ── Fonts ───────────────────────────────────────────────────────

test("custom fonts are loaded", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const className = await html.getAttribute("class");
  expect(className).toContain("__variable");
});

// ── Responsive: mobile menu ─────────────────────────────────────

test("mobile hamburger menu works", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  // Desktop links should be hidden
  const desktopNav = page.locator("nav ul.hidden");
  await expect(desktopNav).toBeHidden();

  // Hamburger button should be visible
  const hamburger = page.getByLabel("Toggle menu");
  await expect(hamburger).toBeVisible();

  // Click hamburger to open mobile menu
  await hamburger.click();

  // Mobile menu links should now be visible
  const mobileAbout = page.locator("nav ul.flex >> text=About");
  await expect(mobileAbout).toBeVisible();
});
