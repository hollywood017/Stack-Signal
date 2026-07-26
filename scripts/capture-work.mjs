// Capture hero screenshots of live client builds → public/work/*.png
import { chromium } from "playwright";

const SITES = [
  ["nags-head-shop", "https://nags-head-shop.vercel.app"],
  ["wisecarver-lawnscapes", "https://wisecarver-lawnscapes.vercel.app"],
  ["ritchie-pools-and-spas", "https://ritchie-pools-and-spas.vercel.app"],
  ["summit-lawn-construction", "https://summit-lawn-bedrock.vercel.app"],
  ["black-flag-galley", "https://black-flag-galley.vercel.app"],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 2,
});

for (const [slug, url] of SITES) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2500); // let entrance animations settle
    await page.screenshot({ path: `public/work/${slug}.png` });
    console.log(`ok ${slug}`);
  } catch (e) {
    console.error(`FAIL ${slug}: ${e.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
