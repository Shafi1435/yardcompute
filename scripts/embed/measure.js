// Measures each embed page after Calculate at phone and desktop widths and writes the
// iframe height into scripts/embed/embeds.json. Needs Playwright and a static server:
//   (cd public && python3 -m http.server 8765) &  node scripts/embed/measure.js
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const file = path.join(__dirname, "embeds.json");
const embeds = JSON.parse(fs.readFileSync(file, "utf8"));
const base = process.env.EMBED_BASE || "http://localhost:8765";

(async () => {
  const browser = await chromium.launch();
  for (const key of Object.keys(embeds)) {
    let tallest = 0;
    for (const width of [340, 640]) {
      const page = await browser.newPage({ viewport: { width, height: 400 } });
      await page.goto(`${base}/embed/${key}/`);
      await page.click('button[type="submit"]');
      tallest = Math.max(tallest, await page.evaluate(() => document.documentElement.scrollHeight));
      await page.close();
    }
    embeds[key].height = Math.ceil((tallest + 20) / 10) * 10;
    console.log(key, embeds[key].height);
  }
  await browser.close();
  fs.writeFileSync(file, JSON.stringify(embeds, null, 2) + "\n");
})();
