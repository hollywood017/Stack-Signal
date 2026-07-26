import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.goto("https://amsbizlaw.vercel.app", { waitUntil: "networkidle", timeout: 45000 });
await p.waitForTimeout(2500);
await p.screenshot({ path: "public/work/ams-law.png" });
console.log("ok ams-law");
await b.close();
