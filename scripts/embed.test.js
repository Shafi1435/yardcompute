// Embeddable calculators: every embed page loads its config, is noindex, has no analytics,
// carries a visible attribution link, and only /embed/ paths may be framed.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const root = path.join(__dirname, "..");
const pub = path.join(root, "public");
const embeds = JSON.parse(fs.readFileSync(path.join(__dirname, "embed", "embeds.json"), "utf8"));
const app = fs.readFileSync(path.join(pub, "assets", "app.js"), "utf8");
const worker = fs.readFileSync(path.join(root, "src", "worker.js"), "utf8");
const sitemapXml = fs.readFileSync(path.join(pub, "sitemap.xml"), "utf8");

test("every embed directory is listed in embeds.json", () => {
  for (const dir of fs.readdirSync(path.join(pub, "embed"))) assert.ok(embeds[dir], `public/embed/${dir} is not in embeds.json`);
});

for (const [key, { path: pagePath, height }] of Object.entries(embeds)) {
  test(`embed ${key} is complete and attributed`, () => {
    assert.ok(app.includes(`"${key}":{title:`), `app.js has no config for ${key}`);
    const embed = fs.readFileSync(path.join(pub, "embed", key, "index.html"), "utf8");
    assert.ok(embed.includes(`data-calc="${key}"`));
    assert.ok(embed.includes('data-embed="true"'));
    assert.ok(embed.includes('<meta name="robots" content="noindex, follow">'));
    assert.ok(!embed.includes('rel="canonical"'), "embed pages are noindex and carry no canonical");
    assert.ok(embed.includes(`Free calculator by <a href="https://yardcompute.com${pagePath}"`), "visible attribution link");
    for (const id of ["calc-title", "calc-desc", "calc-form", "fields", "reset", "error", "results", "copy"]) assert.ok(embed.includes(`id="${id}"`), `embed needs #${id}`);

    const full = fs.readFileSync(path.join(pub, pagePath, "index.html"), "utf8");
    assert.ok(full.includes(`data-calc="${key}"`), `${pagePath} is the page for ${key}`);
    assert.equal(full.split("<!--embed-box-->").length, 2, "exactly one embed box");
    const box = full.slice(full.indexOf("<!--embed-box-->"), full.indexOf("<!--/embed-box-->"));
    assert.ok(box.includes(`src=&quot;https://yardcompute.com/embed/${key}/&quot;`));
    assert.ok(box.includes(`height=&quot;${height}&quot;`));
    assert.ok(box.includes(`href=&quot;https://yardcompute.com${pagePath}&quot;&gt;YardCompute&lt;/a&gt;`), "snippet keeps a plain credit link outside the iframe");

    assert.ok(!sitemapXml.includes(`/embed/${key}/`) && !worker.includes(`/embed/${key}/`), "embed pages stay out of the sitemap");
  });
}

test("embedded calculators do not load analytics", () => {
  assert.ok(app.includes("if(!document.body.dataset.embed)initAnalytics();"));
});

test("only /embed/ paths may be framed", async () => {
  const mod = await import(pathToFileURL(path.join(root, "src", "worker.js")).href);
  const env = { ASSETS: { fetch: async () => new Response("<html><head></head><body></body></html>", { headers: { "content-type": "text/html" } }) } };
  const embed = await mod.default.fetch(new Request("https://yardcompute.com/embed/gravel-calculator/"), env);
  assert.equal(embed.headers.get("X-Frame-Options"), null);
  assert.match(embed.headers.get("Content-Security-Policy"), /frame-ancestors \*/);
  assert.equal(embed.headers.get("X-Robots-Tag"), "noindex, follow");
  const normal = await mod.default.fetch(new Request("https://yardcompute.com/gravel-calculators/gravel-calculator/"), env);
  assert.equal(normal.headers.get("X-Frame-Options"), "DENY");
  assert.match(normal.headers.get("Content-Security-Policy"), /frame-ancestors 'none'/);
  assert.equal(normal.headers.get("X-Robots-Tag"), null);
});
