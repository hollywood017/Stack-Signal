// Live form test against the production deploy — fills the brief form,
// submits, and reports the status message. Expects a Discord notification
// to land via the project's DISCORD_WEBHOOK_URL.
import { chromium } from "playwright";

const URL = process.argv[2] ?? "https://stackandsignal.agency";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

try {
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
  await page.fill("#name", "Stack & Signal Deploy Test");
  await page.fill("#email", "nick@stackandsignal.agency");
  await page.selectOption("#service", "redesign");
  await page.fill(
    "#brief",
    "Test brief from the v2 launch — confirming the contact form posts to Discord in production. If you can read this in Discord, the wiring works. Safe to ignore."
  );
  await page.click('#contact form button[type="submit"]');
  await page.waitForFunction(
    () => document.querySelector('#contact [role="status"]')?.textContent?.trim().length > 0,
    { timeout: 20000 }
  );
  const status = await page.textContent('#contact [role="status"]');
  console.log("STATUS:", status?.trim());
} catch (e) {
  console.error("FAIL:", e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
