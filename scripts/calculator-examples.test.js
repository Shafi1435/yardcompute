// Checks that the worked examples written on calculator pages match what the calculator actually returns.
// When a page example is rewritten, add or update its case here.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const appPath = path.join(__dirname, "..", "public", "assets", "app.js");
const source = fs.readFileSync(appPath, "utf8");
const start = source.indexOf("const configs={");
const end = source.indexOf("\n};\n\nfunction convertToBase", start);
const configSource = source.slice(start, end + 3).replace("const configs=", "module.exports=");
const context = { module: { exports: {} } };
vm.runInNewContext(configSource, context);
const configs = context.module.exports;

function run(key, overrides = {}) {
  const values = {};
  for (const [id, , , defaultValue] of configs[key].fields) values[id] = defaultValue;
  Object.assign(values, overrides);
  return Object.fromEntries(configs[key].calc(values));
}

function pageText(key) {
  const dir = fs.readdirSync(path.join(__dirname, "..", "public")).find((d) => d !== "embed" &&
    fs.existsSync(path.join(__dirname, "..", "public", d, key, "index.html")));
  return fs.readFileSync(path.join(__dirname, "..", "public", dir, key, "index.html"), "utf8");
}

const cases = [
  ["fence-rail-calculator", {}, { "Fence sections": "13 sections", "Rails without waste": "39 rails", "Rails to order": "43 rails" }, ["13 sections", "43 rails"]],
  ["fence-rail-calculator", { length: 150, rails: 2 }, { "Fence sections": "19 sections", "Rails without waste": "38 rails", "Rails to order": "42 rails" }, ["19 sections and 38 rails"]],
  ["fence-picket-calculator", {}, { "Pickets without waste": "214 pickets", "Pickets to order": "236 pickets" }, ["214 pickets", "236 pickets"]],
  ["fence-picket-calculator", { gap: 0 }, { "Pickets without waste": "219 pickets" }, ["219 pickets"]],
  ["deck-joist-calculator", {}, { "Deck area": "192.00 sq ft", "Joists": "10 joists", "Base linear feet": "160.0 ft", "Linear feet with waste": "176.0 ft" }, ["10 joists", "160 linear feet", "176 linear feet", "192 sq ft"]],
  ["deck-joist-spacing-calculator", {}, { "Joists": "10 joists", "Joist bays": "9 bays", "Adjusted spacing": "16.00 in" }, ["10 joists at exactly 16.00 in"]],
  ["deck-joist-spacing-calculator", { width: 13 }, { "Joists": "11 joists", "Joist bays": "10 bays", "Adjusted spacing": "15.60 in" }, ["11 joists", "15.60 in"]],
  ["deck-screw-calculator", {}, { "Deck boards": "26 boards", "Joist crossings": "13 per board", "Screws to order": "744 screws" }, ["26 boards", "13 joists", "676 screws", "744 screws"]],
  ["concrete-bag-calculator", {}, { "Base volume": "33.33 cu ft", "Order volume": "36.67 cu ft", "Cubic yards": "1.36 yd³", "Bags to order": "62 bags" }, ["33.33 cu ft", "1.36 cubic yards", "62 bags"]],
  ["concrete-bag-calculator", { bagYield: 0.45 }, { "Bags to order": "82 bags" }, ["82 bags"]],
  ["concrete-column-calculator", {}, { "Base concrete": "25.13 cu ft", "Order volume": "27.65 cu ft", "Cubic yards": "1.02 yd³" }, ["25.13 cu ft", "27.65 cu ft", "1.02 cubic yards"]],
  ["concrete-footing-calculator", {}, { "Base concrete": "14.14 cu ft", "Order volume": "15.55 cu ft", "Cubic yards": "0.58 yd³", "Approx. 80-lb bags": "26 bags" }, ["14.14 cu ft", "15.55 cu ft", "26 bags"]],
  ["concrete-patio-calculator", {}, { "Patio area": "240.00 sq ft", "Base concrete": "80.00 cu ft", "Order volume": "88.00 cu ft", "Cubic yards": "3.26 yd³" }, ["240 sq ft", "88 cu ft", "3.26 cubic yards"]],
  ["concrete-patio-calculator", { depth: 5 }, { "Base concrete": "100.00 cu ft", "Cubic yards": "4.07 yd³" }, ["100 cu ft", "4.07 cubic yards"]],
  ["deck-footing-calculator", {}, { "Base concrete": "14.14 cu ft", "Order volume": "15.55 cu ft", "Cubic yards": "0.58 yd³", "Approx. 80-lb bags": "26 bags" }, ["14.14 cu ft", "15.55 cu ft", "26 bags"]],
  ["deck-footing-calculator", { footings: 8 }, { "Base concrete": "18.85 cu ft", "Approx. 80-lb bags": "35 bags" }, ["18.85 cu ft", "35 bags"]],
  ["deck-materials-calculator", {}, { "Deck area": "192.00 sq ft", "Deck boards": "29 boards", "Deck board linear feet": "457.6 ft", "Joists": "13 joists", "Joist linear feet": "171.6 ft" }, ["29 boards", "457.6 linear feet", "13 joists", "171.6 linear feet"]],
  ["privacy-fence-materials-calculator", {}, { "Sections": "13 sections", "Posts": "14 posts", "Rails to order": "43 rails", "Pickets to order": "235 pickets" }, ["13 sections and 14 posts", "43 rails and 235 pickets"]],
  ["gravel-bag-calculator", {}, { "Project area": "200.00 sq ft", "Volume with waste": "55.00 cu ft", "Cubic yards": "2.04 yd³", "Bags to order": "110 bags" }, ["55 cu ft", "2.04 cubic yards", "110 bags"]],
  ["gravel-bag-calculator", { depth: 2 }, { "Volume with waste": "36.67 cu ft", "Bags to order": "74 bags" }, ["36.67 cu ft", "74 bags"]],
  ["gravel-tonnage-calculator", {}, { "Volume": "50.00 cu ft", "Cubic yards": "1.85 yd³", "Estimated weight": "2.63 tons" }, ["50 cu ft", "1.85 cubic yards", "2.63 tons"]],
  ["gravel-tonnage-calculator", { depth: 4 }, { "Volume": "66.67 cu ft", "Cubic yards": "2.47 yd³", "Estimated weight": "3.50 tons" }, ["66.67 cu ft", "2.47 cubic yards", "3.50 tons"]],
  ["river-rock-calculator", {}, { "Project area": "200.00 sq ft", "Volume with waste": "36.67 cu ft", "Cubic yards": "1.36 yd³", "Estimated weight": "1.83 tons" }, ["36.67 cu ft", "1.36 cubic yards", "1.83 tons"]],
  ["river-rock-calculator", { depth: 3 }, { "Volume with waste": "55.00 cu ft", "Cubic yards": "2.04 yd³", "Estimated weight": "2.75 tons" }, ["55 cu ft", "2.04 cubic yards", "2.75 tons"]],
  ["paver-sand-calculator", {}, { "Project area": "240.00 sq ft", "Sand with waste": "22.00 cu ft", "Cubic yards": "0.81 yd³" }, ["240 sq ft", "22 cu ft", "0.81 cubic yards"]],
  ["drywall-calculator", {}, { "Net wall area": "408.00 sq ft", "Area with waste": "448.80 sq ft", "Sheets to order": "15 sheets" }, ["408 sq ft", "448.8 sq ft", "15 sheets"]],
  ["drywall-calculator", { sheetArea: 48 }, { "Sheets to order": "10 sheets" }, ["10 sheets"]],
  ["flooring-calculator", {}, { "Floor area": "192.00 sq ft", "Area to order": "211.20 sq ft", "Boxes to order": "11 boxes" }, ["192 sq ft", "211.2 sq ft", "11 boxes"]],
  ["paint-calculator", {}, { "Gross wall area": "352.00 sq ft", "Net paint area": "312.00 sq ft", "Paint to order": "2 gallons" }, ["352 sq ft", "312 sq ft", "2 gallons"]],
  ["paint-calculator", { length: 16, width: 14 }, { "Net paint area": "440.00 sq ft", "Paint to order": "3 gallons" }, ["440 sq ft", "3 gallons"]],
  ["stair-stringer-calculator", {}, { "Risers": "13 risers", "Actual riser height": "7.38 in", "Total run": "120.00 in", "Approx. stringer length": "12.81 ft" }, ["13 risers", "7.38 in", "120 in", "12.81 ft"]],
  ["tile-calculator", {}, { "Project area": "120.00 sq ft", "Tiles to order": "132 tiles" }, ["120 sq ft", "132 tiles"]],
  ["tile-calculator", { tileWidth: 24 }, { "Tiles to order": "66 tiles" }, ["66 tiles"]],
  ["raised-bed-soil-calculator", {}, { "Total bed area": "32.00 sq ft", "Soil volume": "35.20 cu ft", "Cubic yards": "1.30 yd³" }, ["35.2 cu ft", "1.30 cubic yards"]],
  ["raised-bed-soil-calculator", { beds: 3 }, { "Soil volume": "105.60 cu ft", "Cubic yards": "3.91 yd³" }, ["105.6 cu ft", "3.91 cubic yards"]],
  ["retaining-wall-calculator", {}, { "Courses": "6 courses", "Blocks to order": "119 blocks", "Caps to order": "20 caps", "Base aggregate volume": "26.40 cu ft", "Base aggregate": "0.98 yd³" }, ["18 blocks", "6 courses", "119 with 10% extra", "20 caps", "26.4 cu ft", "0.98 cubic yards"]],
  ["sod-calculator", {}, { "Lawn area": "800.00 sq ft", "Sod area to order": "880 sq ft" }, ["800 sq ft", "880 sq ft"]],
  ["topsoil-calculator", {}, { "Topsoil with waste": "73.33 cu ft", "Cubic yards": "2.72 yd³" }, ["73.33 cu ft", "2.72 cubic yards"]],
  ["topsoil-calculator", { depth: 6 }, { "Topsoil with waste": "110.00 cu ft", "Cubic yards": "4.07 yd³" }, ["110 cu ft", "4.07 cubic yards"]],
  ["paver-edge-restraint-calculator", {}, { "Project perimeter": "64.00 ft", "Edge restraint with waste": "70.40 linear ft", "Suggested order quantity": "71 linear ft" }, ["64 ft", "70.4 ft", "71 linear feet"]],
  ["paver-edge-restraint-calculator", { length: 10, width: 12 }, { "Project perimeter": "44.00 ft", "Edge restraint with waste": "48.40 linear ft" }, ["44 ft", "48.4 ft"]],
  ["permeable-paver-calculator", {}, { "Project area": "240.00 sq ft", "Pavers to order": "1056 pavers", "Base aggregate volume": "176.00 cu ft", "Base aggregate": "6.52 yd³" }, ["960 pavers", "1,056", "176 cu ft", "6.52 cubic yards"]],
  ["concrete-driveway-calculator", {}, { "Driveway area": "480.00 sq ft", "Base concrete": "200.00 cu ft", "Order volume": "220.00 cu ft", "Cubic yards": "8.15 yd³" }, ["480 sq ft", "220 cu ft", "8.15 cubic yards"]],
  ["concrete-driveway-calculator", { width: 20 }, { "Cubic yards": "13.58 yd³" }, ["13.58 cubic yards"]],
  ["concrete-driveway-calculator", { depth: 6 }, { "Base concrete": "240.00 cu ft", "Cubic yards": "9.78 yd³" }, ["240 cu ft", "9.78 cubic yards"]],
  ["concrete-calculator", { length: 12, width: 12 }, { "Concrete": "48.00 cu ft", "Approx. cubic yards": "1.96 yd³" }, ["48 cu ft", "1.96 cubic yards"]],
  ["concrete-calculator", { length: 3, width: 30 }, { "Concrete": "30.00 cu ft", "Approx. cubic yards": "1.22 yd³" }, ["30 cu ft", "1.22 cubic yards"]],
  ["gravel-calculator", {}, { "Gravel volume": "50.00 cu ft", "With 10% waste": "55.00 cu ft", "Estimated weight": "2.89 tons" }, ["55 cu ft", "2.04 cubic yards", "2.89 tons"]],
  ["gravel-calculator", { length: 4, width: 40 }, { "Gravel volume": "40.00 cu ft", "With 10% waste": "44.00 cu ft", "Estimated weight": "2.31 tons" }, ["44 cu ft", "2.31 tons"]],
  ["fence-calculator", {}, { "Fence sections": "13 sections", "Posts": "14 posts" }, ["13 sections and 14 posts"]],
  ["fence-calculator", { length: 150 }, { "Fence sections": "19 sections", "Posts": "20 posts" }, ["19 sections and 20 posts"]],
  ["fence-calculator", { length: 150, spacing: 6 }, { "Fence sections": "25 sections", "Posts": "26 posts" }, ["25 sections and 26 posts"]],
  ["paver-base-sand-calculator", {}, { "Base volume with waste": "132.00 cu ft", "Bedding sand with waste": "22.00 cu ft" }, ["132.00 cubic feet", "22.00 cubic feet"]],
  ["paver-base-sand-calculator", { length: 10, width: 14, baseDepth: 4 }, { "Base volume with waste": "51.33 cu ft", "Base volume": "1.90 yd³", "Bedding sand with waste": "12.83 cu ft", "Bedding sand volume": "0.48 yd³" }, ["51.33 cu ft", "1.90 cubic yards", "12.83 cu ft", "0.48 cubic yards"]],
  ["mulch-calculator", {}, { "Mulch": "40.00 cu ft", "With 10% waste": "44.00 cu ft", "Cubic yards": "1.63 yd³" }, ["44 cu ft", "1.63 cubic yards"]],
  ["mulch-calculator", { depth: 2 }, { "With 10% waste": "29.33 cu ft", "Cubic yards": "1.09 yd³" }, ["29.33 cu ft", "1.09 cubic yards"]],
  ["mulch-calculator", { length: 4, width: 50 }, { "With 10% waste": "55.00 cu ft", "Cubic yards": "2.04 yd³" }, ["55 cu ft", "2.04 cubic yards"]],
  ["grass-seed-calculator", {}, { "Lawn area": "800.00 sq ft", "Base seed": "4.00 lb", "Seed to order": "4.40 lb" }, ["4.4 lb", "218 lb per acre", "174.2 lb"]],
  ["fence-panel-calculator", {}, { "Fence panels": "13 panels", "Panels to order": "15 panels", "Posts": "14 posts" }, ["13 panels, 14 posts", "17 panels, 18 posts"]],
  ["fence-panel-calculator", { length: 50, panel: 6 }, { "Fence panels": "9 panels", "Posts": "10 posts" }, ["9 panels, 10 posts"]],
  ["fence-gate-calculator", {}, { "Gate area": "24.00 sq ft", "Pickets without waste": "9 pickets", "Pickets to order": "10 pickets" }, ["24 square feet", "10 pickets"]],
  ["deck-size-calculator", {}, { "Deck area": "192.00 sq ft", "Perimeter": "56.0 ft", "Open sides (attached deck)": "40.0 ft", "Guardrail": "Required (over 30 in high)", "Stair risers": "5 risers at 7.20 in", "Stair treads": "4 treads" }, ["192.00 sq ft", "56.0 ft", "40.0 ft", "5 risers at 7.20 in", "4 treads"]],
  ["deck-size-calculator", { length: 10, depth: 10 }, { "Deck area": "100.00 sq ft", "Perimeter": "40.0 ft", "Open sides (attached deck)": "30.0 ft" }, ["<td>10 × 10 ft</td><td>100.00 sq ft</td><td>40.0 ft</td><td>30.0 ft</td>"]],
  ["deck-size-calculator", { length: 20, depth: 16 }, { "Deck area": "320.00 sq ft", "Perimeter": "72.0 ft", "Open sides (attached deck)": "52.0 ft" }, ["<td>20 × 16 ft</td><td>320.00 sq ft</td><td>72.0 ft</td><td>52.0 ft</td>"]],
  ["deck-size-calculator", { length: 12, depth: 10 }, { "Deck area": "120.00 sq ft" }, ["120.00 sq ft + 48.00 sq ft = 168.00 sq ft"]],
  ["deck-size-calculator", { height: 18 }, { "Guardrail": "Not required by height (30 in or less)", "Stair risers": "3 risers at 6.00 in", "Stair treads": "2 treads" }, ["<td>18 in</td><td>3 risers at 6.00 in</td><td>2 treads</td><td>No (by height)</td>"]],
  ["deck-size-calculator", { height: 30 }, { "Guardrail": "Not required by height (30 in or less)", "Stair risers": "4 risers at 7.50 in" }, ["<td>30 in</td><td>4 risers at 7.50 in</td><td>3 treads</td><td>No (by height)</td>"]],
  ["deck-size-calculator", { height: 48 }, { "Guardrail": "Required (over 30 in high)", "Stair risers": "7 risers at 6.86 in", "Stair treads": "6 treads" }, ["<td>48 in</td><td>7 risers at 6.86 in</td><td>6 treads</td><td>Yes</td>"]],
  ["deck-size-calculator", { height: 12 }, { "Stair risers": "2 risers at 6.00 in", "Stair treads": "1 tread" }, []],
  ["deck-size-calculator", { height: 6 }, { "Stair risers": "1 riser at 6.00 in", "Stair treads": "0 treads" }, []],
  ["driveway-area-calculator", {}, { "Main driveway": "600.00 sq ft", "Apron flare": "18.00 sq ft", "Total area": "618.00 sq ft", "Square yards": "68.67 sq yd", "Edge length (both sides)": "101.4 ft" }, ["<strong>600.00 sq ft</strong>", "<strong>18.00 sq ft</strong>", "<strong>618.00 sq ft</strong>", "<strong>68.67 sq yd</strong>", "<strong>101.4 ft</strong>", "6.71 ft"]],
  ["driveway-area-calculator", { streetWidth: 12 }, { "Apron flare": "0.00 sq ft", "Total area": "600.00 sq ft", "Square yards": "66.67 sq yd", "Edge length (both sides)": "100.0 ft" }, ["600.00 sq ft, 66.67 sq yd and 100.0 ft of edge"]],
  ["driveway-area-calculator", { length: 40, width: 20, streetWidth: 26 }, { "Apron flare": "18.00 sq ft" }, ["20 ft driveway that widens to 26 ft over the same 6 ft also adds 18.00 sq ft"]],
  ["driveway-area-calculator", { length: 12, width: 10, streetWidth: 10 }, { "Total area": "120.00 sq ft" }, ["adds 120.00 sq ft, for 618.00 + 120.00 = 738.00 sq ft"]],
  ["driveway-area-calculator", { flareLength: 80 }, { "Apron flare": "150.00 sq ft", "Edge length (both sides)": "100.2 ft" }, []],
  ["driveway-area-calculator", { length: 20, width: 10, streetWidth: 10 }, { "Total area": "200.00 sq ft", "Square yards": "22.22 sq yd" }, ["<td>20 × 10 ft</td><td>200.00 sq ft</td><td>22.22 sq yd</td>"]],
  ["driveway-area-calculator", { length: 20, width: 12, streetWidth: 12 }, { "Total area": "240.00 sq ft", "Square yards": "26.67 sq yd" }, ["<td>20 × 12 ft</td><td>240.00 sq ft</td><td>26.67 sq yd</td>"]],
  ["driveway-area-calculator", { length: 40, width: 12, streetWidth: 12 }, { "Total area": "480.00 sq ft", "Square yards": "53.33 sq yd" }, ["<td>40 × 12 ft</td><td>480.00 sq ft</td><td>53.33 sq yd</td>"]],
  ["driveway-area-calculator", { length: 50, width: 12, streetWidth: 12 }, { "Total area": "600.00 sq ft", "Square yards": "66.67 sq yd" }, ["<td>50 × 12 ft</td><td>600.00 sq ft</td><td>66.67 sq yd</td>"]],
  ["driveway-area-calculator", { length: 40, width: 16, streetWidth: 16 }, { "Total area": "640.00 sq ft", "Square yards": "71.11 sq yd" }, ["<td>40 × 16 ft</td><td>640.00 sq ft</td><td>71.11 sq yd</td>"]],
  ["driveway-area-calculator", { length: 20, width: 20, streetWidth: 20 }, { "Total area": "400.00 sq ft", "Square yards": "44.44 sq yd" }, ["<td>20 × 20 ft</td><td>400.00 sq ft</td><td>44.44 sq yd</td>"]],
  ["driveway-area-calculator", { length: 40, width: 20, streetWidth: 20 }, { "Total area": "800.00 sq ft", "Square yards": "88.89 sq yd" }, ["<td>40 × 20 ft</td><td>800.00 sq ft</td><td>88.89 sq yd</td>"]],
  ["driveway-area-calculator", { length: 24, width: 24, streetWidth: 24 }, { "Total area": "576.00 sq ft", "Square yards": "64.00 sq yd" }, ["<td>24 × 24 ft</td><td>576.00 sq ft</td><td>64.00 sq yd</td>"]],
  ["driveway-area-calculator", { length: 60, width: 24, streetWidth: 24 }, { "Total area": "1440.00 sq ft", "Square yards": "160.00 sq yd" }, ["<td>60 × 24 ft</td><td>1440.00 sq ft</td><td>160.00 sq yd</td>"]],
];

for (const [key, overrides, expected, phrases] of cases) {
  test(`${key} ${JSON.stringify(overrides)} matches its page example`, () => {
    const results = run(key, overrides);
    for (const [label, value] of Object.entries(expected)) assert.equal(results[label], value, `${key}: ${label}`);
    const html = pageText(key);
    for (const phrase of phrases) assert.ok(html.includes(phrase), `${key} page should mention "${phrase}"`);
  });
}

// Guide pages that quote calculator results.
const guideCases = [
  ["measure-concrete-thickness", "concrete-bag-calculator", { depth: 3.5 }, ["32.08 cu ft", "1.19 yd³", "54 bags"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { depth: 4 }, ["36.67 cu ft", "1.36 yd³", "62 bags"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { depth: 5 }, ["45.83 cu ft", "1.70 yd³", "77 bags"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { depth: 5.5 }, ["50.42 cu ft", "1.87 yd³", "85 bags"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { depth: 6 }, ["55.00 cu ft", "2.04 yd³", "92 bags"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { length: 12, width: 20, depth: 3.5 }, ["2.85 yd³"]],
  ["measure-concrete-thickness", "concrete-bag-calculator", { length: 12, width: 20, depth: 4 }, ["3.26 yd³"]],
];

for (const [guide, key, overrides, expected] of guideCases) {
  test(`guide ${guide} quotes ${key} ${JSON.stringify(overrides)} correctly`, () => {
    const results = Object.values(run(key, overrides));
    const html = fs.readFileSync(path.join(__dirname, "..", "public", "guides", guide, "index.html"), "utf8");
    for (const value of expected) {
      assert.ok(results.includes(value) || results.some((r) => r.startsWith(value)), `${key}: calculator does not return "${value}"`);
      assert.ok(html.includes(value), `${guide} should mention "${value}"`);
    }
  });
}

// Calculator pages that quote another calculator's results (e.g. the driveway area page's materials table).
const crossCases = [
  ["driveway-area-calculator", "concrete-driveway-calculator", { length: 618, width: 1, depth: 4 }, ["<td>Concrete, 4 in</td><td>226.60 cu ft</td><td>8.39 yd³</td>"], { "Order volume": "226.60 cu ft", "Cubic yards": "8.39 yd³" }],
  ["driveway-area-calculator", "concrete-driveway-calculator", { length: 618, width: 1, depth: 5 }, ["<td>Concrete, 5 in</td><td>283.25 cu ft</td><td>10.49 yd³</td>"], { "Order volume": "283.25 cu ft", "Cubic yards": "10.49 yd³" }],
  ["driveway-area-calculator", "concrete-driveway-calculator", { length: 618, width: 1, depth: 6 }, ["<td>Concrete, 6 in</td><td>339.90 cu ft</td><td>12.59 yd³</td>"], { "Order volume": "339.90 cu ft", "Cubic yards": "12.59 yd³" }],
  ["driveway-area-calculator", "driveway-gravel-calculator", { length: 618, width: 1, depth: 4 }, ["about 11.90 tons", "<td>226.60 cu ft</td><td>8.39 yd³</td>"], { "Order volume with 10% waste": "226.60 cu ft", "Cubic yards": "8.39 yd³", "Estimated weight": "11.90 tons" }],
  ["driveway-area-calculator", "driveway-gravel-calculator", { length: 618, width: 1, depth: 6 }, ["about 17.84 tons", "<td>339.90 cu ft</td><td>12.59 yd³</td>"], { "Order volume with 10% waste": "339.90 cu ft", "Cubic yards": "12.59 yd³", "Estimated weight": "17.84 tons" }],
];

for (const [page, key, overrides, phrases, expected] of crossCases) {
  test(`${page} quotes ${key} ${JSON.stringify(overrides)} correctly`, () => {
    const results = run(key, overrides);
    for (const [label, value] of Object.entries(expected)) assert.equal(results[label], value, `${key}: ${label}`);
    const html = pageText(page);
    for (const phrase of phrases) assert.ok(html.includes(phrase), `${page} should mention "${phrase}"`);
  });
}

// Quick-answer boxes (2026-11-29): every figure in a box must match the calculator.
const quickAnswerCases = [
  ["guides/paver-calculation", "paver-calculator", { length: 10, width: 10 }, { "Pavers without waste": "400 pavers", "Pavers to order": "440 pavers" }, ["<strong>400 pavers</strong> of 6 × 6 in (<strong>440</strong>"]],
  ["guides/paver-calculation", "paver-calculator", { length: 10, width: 10, paverLength: 16, paverWidth: 16 }, { "Pavers without waste": "57 pavers", "Pavers to order": "62 pavers" }, ["<strong>57 pavers</strong> of 16 × 16 in (<strong>62</strong>"]],
  ["guides/paver-calculation", "paver-calculator", { length: 3, width: 25, paverLength: 4, paverWidth: 8 }, { "Pavers without waste": "338 pavers", "Pavers to order": "372 pavers" }, ["<strong>338 pavers</strong>, or <strong>372</strong>"]],
  ["fence-calculators/fence-gate-calculator", "fence-gate-calculator", {}, { "Gate area": "24.00 sq ft", "Pickets without waste": "9 pickets", "Pickets to order": "10 pickets" }, ["<strong>24 sq ft</strong>", "<strong>9 pickets</strong> across, or <strong>10 pickets</strong>"]],
  ["fence-calculators/fence-gate-calculator", "fence-gate-calculator", { width: 3 }, { "Pickets without waste": "7 pickets", "Pickets to order": "8 pickets" }, ["3 ft gate needs 7 pickets (8 with extra)"]],
  ["fence-calculators/fence-gate-calculator", "fence-gate-calculator", { width: 5 }, { "Pickets without waste": "11 pickets", "Pickets to order": "13 pickets" }, ["5 ft gate needs 11 (13 with extra)"]],
  ["landscaping-calculators/grass-seed-calculator", "grass-seed-calculator", {}, { "Base seed": "4.00 lb", "Seed to order": "4.40 lb", "Approx. bags to order": "1 bag" }, ["800 sq ft lawn needs <strong>4.00 lb</strong> (<strong>4.40 lb</strong>"]],
  ["landscaping-calculators/grass-seed-calculator", "grass-seed-calculator", { length: 100, width: 50 }, { "Base seed": "25.00 lb", "Seed to order": "27.50 lb", "Approx. bags to order": "2 bags" }, ["5,000 sq ft lawn needs <strong>25.00 lb</strong> (<strong>27.50 lb</strong>"]],
  ["guides/fence-post-spacing", "fence-post-spacing-calculator", {}, { "Posts": "14 posts", "Fence bays": "13 bays", "Adjusted spacing": "7.69 ft" }, ["<strong>13 sections and 14 posts</strong>", "<strong>7.69 ft</strong>"]],
  ["fence-calculators/fence-panel-calculator", "fence-panel-calculator", {}, { "Fence panels": "13 panels", "Panels to order": "15 panels", "Posts": "14 posts" }, ["<strong>13 panels and 14 posts</strong> (15 panels"]],
  ["fence-calculators/fence-panel-calculator", "fence-panel-calculator", { panel: 6 }, { "Fence panels": "17 panels", "Panels to order": "19 panels", "Posts": "18 posts" }, ["<strong>17 panels and 18 posts</strong> (19 panels"]],
  // 2026-12-06 ranking run
  ["fence-calculators/fence-rail-calculator", "fence-rail-calculator", {}, { "Fence sections": "13 sections", "Rails without waste": "39 rails", "Rails to order": "43 rails" }, ["<strong>13 sections</strong>", "<strong>39 rails</strong> (<strong>43</strong>"]],
  ["fence-calculators/fence-rail-calculator", "fence-rail-calculator", { rails: 2 }, { "Rails without waste": "26 rails", "Rails to order": "29 rails" }, ["<strong>26 rails</strong> (<strong>29</strong>"]],
  ["guides/post-hole-concrete-calculation", "post-hole-concrete-calculator", { posts: 1 }, { "Concrete": "1.57 cu ft", "With 10% waste": "1.73 cu ft", "Approx. 80-lb bags (0.60 cu ft yield)": "3 bags" }, ["<strong>1.57 cu ft</strong>", "<strong>1.73 cu ft</strong>", "<strong>3 bags</strong>"]],
  ["guides/post-hole-concrete-calculation", "post-hole-concrete-calculator", { posts: 1, diameter: 10 }, { "Approx. 80-lb bags (0.60 cu ft yield)": "2 bags" }, ["10 × 24 in hole needs about <strong>2 bags</strong>"]],
  ["guides/post-hole-concrete-calculation", "post-hole-concrete-calculator", {}, { "With 10% waste": "6.91 cu ft", "Approx. 80-lb bags (0.60 cu ft yield)": "12 bags" }, ["<strong>6.91 cu ft</strong> with extra, about <strong>12 bags</strong>"]],
  // 2026-12-13 ranking run
  ["gravel-calculators/gravel-bag-calculator", "gravel-bag-calculator", { length: 10, width: 10 }, { "Volume with waste": "27.50 cu ft", "Bags to order": "55 bags" }, ["<strong>27.50 cu ft</strong>", "<strong>55 bags</strong> of 0.5 cu ft"]],
  ["gravel-calculators/gravel-bag-calculator", "gravel-bag-calculator", { length: 10, width: 10, bagYield: 1 }, { "Bags to order": "28 bags" }, ["<strong>28 bags</strong> of 1 cu ft"]],
  ["gravel-calculators/gravel-bag-calculator", "gravel-bag-calculator", { length: 10, width: 10, depth: 2 }, { "Bags to order": "37 bags" }, ["<strong>37 bags</strong> of 0.5 cu ft"]],
  ["gravel-calculators/gravel-bag-calculator", "gravel-bag-calculator", { length: 27, width: 1, depth: 12, waste: 0 }, { "Cubic yards": "1.00 yd³", "Bags to order": "54 bags" }, ["<strong>54</strong> half-cubic-foot bags"]],
  ["paver-calculators/permeable-paver-calculator", "permeable-paver-calculator", {}, { "Project area": "240.00 sq ft", "Pavers to order": "1056 pavers", "Base aggregate volume": "176.00 cu ft", "Base aggregate": "6.52 yd³" }, ["<strong>1,056 pavers</strong>", "<strong>176 cu ft</strong> (<strong>6.52 cubic yards</strong>)"]],
  ["paver-calculators/permeable-paver-calculator", "permeable-paver-calculator", { paverLength: 8, paverWidth: 4 }, { "Pavers to order": "1188 pavers" }, ["<strong>1,188 pavers</strong>"]],
  // 2027-01-03 ranking work (done early on 2026-12-27 at the owner's request)
  ["home-calculators/tile-calculator", "tile-calculator", {}, { "Project area": "120.00 sq ft", "Tiles to order": "132 tiles" }, ["<strong>120 sq ft</strong>", "<strong>132 tiles</strong> of 12 × 12 in"]],
  ["home-calculators/tile-calculator", "tile-calculator", { tileWidth: 24 }, { "Tiles to order": "66 tiles" }, ["<strong>66 tiles</strong> of 12 × 24 in"]],
  ["home-calculators/tile-calculator", "tile-calculator", { length: 5, width: 8 }, { "Project area": "40.00 sq ft", "Tiles to order": "44 tiles" }, ["<strong>44 tiles</strong> of 12 × 12 in"]],
  ["home-calculators/tile-calculator", "tile-calculator", { length: 10, width: 10 }, { "Tiles to order": "110 tiles" }, ["<strong>110</strong> 12 × 12 tiles"]],
  ["home-calculators/tile-calculator", "tile-calculator", { length: 10, width: 10, tileWidth: 24 }, { "Tiles to order": "55 tiles" }, ["<strong>55</strong> 12 × 24 tiles"]],
  ["concrete-calculators/driveway-area-calculator", "driveway-area-calculator", { streetWidth: 12 }, { "Total area": "600.00 sq ft", "Square yards": "66.67 sq yd" }, ["<strong>600 sq ft</strong> (<strong>66.67 sq yd</strong>)"]],
  ["concrete-calculators/driveway-area-calculator", "driveway-area-calculator", {}, { "Apron flare": "18.00 sq ft", "Total area": "618.00 sq ft", "Square yards": "68.67 sq yd" }, ["<strong>618 sq ft</strong> (<strong>68.67 sq yd</strong>)"]],
  ["concrete-calculators/driveway-area-calculator", "driveway-area-calculator", { length: 20, width: 20, streetWidth: 20, flareLength: 0 }, { "Total area": "400.00 sq ft", "Square yards": "44.44 sq yd" }, ["<strong>400 sq ft</strong> (<strong>44.44 sq yd</strong>)"]],
];

for (const [page, key, overrides, expected, phrases] of quickAnswerCases) {
  test(`quick answer on ${page} matches ${key} ${JSON.stringify(overrides)}`, () => {
    const results = run(key, overrides);
    for (const [label, value] of Object.entries(expected)) assert.equal(results[label], value, `${key}: ${label}`);
    const html = fs.readFileSync(path.join(__dirname, "..", "public", page, "index.html"), "utf8");
    const box = html.slice(html.indexOf('class="quick-answer"'), html.indexOf("</section>", html.indexOf('class="quick-answer"')));
    assert.ok(box.length > 0, `${page} should have a quick-answer box`);
    for (const phrase of phrases) assert.ok(box.includes(phrase), `${page} quick answer should mention "${phrase}"`);
  });
}

test("fence post spacing calculator default matches its 100 ft page example", () => {
  const results = run("fence-post-spacing-calculator");
  assert.equal(results["Posts"], "14 posts");
  assert.ok(pageText("fence-post-spacing-calculator").includes("14 posts and the adjusted spacing is about 7.69 ft"));
});

test("singular units read correctly", () => {
  assert.equal(run("fence-post-spacing-calculator", { length: 8 })["Fence bays"], "1 bay");
  assert.equal(run("driveway-gravel-calculator")["Approx. truckloads"], "1 load");
  assert.equal(run("driveway-gravel-calculator", { length: 100 })["Approx. truckloads"], "3 loads");
});

// 2026-12-06: tables and FAQ figures on the fence rail calculator and post hole concrete guide.
test("fence rail calculator table matches the calculator", () => {
  const html = pageText("fence-rail-calculator");
  for (const length of [50, 100, 150, 200, 300]) {
    const two = run("fence-rail-calculator", { length, rails: 2 });
    const three = run("fence-rail-calculator", { length, rails: 3 });
    const n = (s) => s.split(" ")[0];
    const row = `<tr><td>${length} ft</td><td>${n(two["Fence sections"])}</td><td>${n(two["Rails without waste"])} rails (${n(two["Rails to order"])})</td><td>${n(three["Rails without waste"])} rails (${n(three["Rails to order"])})</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  const six = run("fence-rail-calculator", { spacing: 6 });
  assert.equal(six["Fence sections"], "17 sections");
  assert.equal(six["Rails without waste"], "51 rails");
  assert.equal(six["Rails to order"], "57 rails");
  assert.ok(html.includes("17 sections and needs 51 rails with 3 per section (57 with 10% extra)"));
});

test("post hole concrete guide chart and FAQs match the calculator", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "guides", "post-hole-concrete-calculation", "index.html"), "utf8");
  for (const [diameter, depth] of [[8, 24], [10, 24], [10, 30], [12, 24], [12, 36], [12, 48]]) {
    const r = run("post-hole-concrete-calculator", { posts: 1, diameter, depth });
    const row = `<tr><td>${diameter} × ${depth} in</td><td>${r["Concrete"]}</td><td>${r["With 10% waste"]}</td><td>${r["Approx. 80-lb bags (0.60 cu ft yield)"]}</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  const ten = run("post-hole-concrete-calculator", { posts: 10 });
  assert.equal(ten["Concrete"], "15.71 cu ft");
  assert.equal(ten["With 10% waste"], "17.28 cu ft");
  assert.equal(ten["Approx. 80-lb bags (0.60 cu ft yield)"], "29 bags");
  assert.ok(html.includes("about 15.71 cu ft, or 17.28 cu ft with 10% extra. At 0.60 cu ft per 80-lb bag that is about 29 bags"));
  // A 4x4 post (3.5 x 3.5 in) 24 in deep displaces about 0.17 cu ft of a 12 x 24 in hole.
  const post = (3.5 * 3.5 * 24) / 1728;
  const hole = Number(run("post-hole-concrete-calculator", { posts: 1 })["Concrete"].split(" ")[0]);
  assert.equal(post.toFixed(2), "0.17");
  assert.equal((Math.PI * 0.25 * 2 - post).toFixed(2), "1.40");
  assert.equal(hole, 1.57);
  assert.ok(html.includes("takes up about 0.17 cu ft, so a 12 × 24 in hole needs about 1.40 cu ft around the post instead of 1.57 cu ft"));
});

// 2026-12-13: tables, coverage and FAQ figures on the gravel bag and permeable paver calculators.
test("gravel bag calculator table, coverage and FAQs match the calculator", () => {
  const html = pageText("gravel-bag-calculator");
  const n = (r) => r["Bags to order"].split(" ")[0];
  for (const [label, length, width] of [["5 × 5 ft", 5, 5], ["10 × 5 ft", 10, 5], ["3 × 25 ft path", 3, 25], ["10 × 10 ft", 10, 10], ["4 × 30 ft path", 4, 30], ["20 × 10 ft", 20, 10]]) {
    const cells = [2, 3, 4].map((depth) => n(run("gravel-bag-calculator", { length, width, depth })));
    const row = `<tr><td>${label} (${length * width} sq ft)</td><td>${cells[0]}</td><td>${cells[1]}</td><td>${cells[2]}</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
    // "halve and round up" for 1 cu ft bags must agree with the calculator.
    for (const depth of [2, 3, 4]) {
      const half = Number(n(run("gravel-bag-calculator", { length, width, depth })));
      assert.equal(Number(n(run("gravel-bag-calculator", { length, width, depth, bagYield: 1 }))), Math.ceil(half / 2));
    }
  }
  // Coverage of one bag (no waste).
  assert.equal(run("gravel-bag-calculator", { length: 3, width: 1, depth: 2, waste: 0 })["Volume with waste"], "0.50 cu ft");
  assert.equal(run("gravel-bag-calculator", { length: 2, width: 1, depth: 3, waste: 0 })["Volume with waste"], "0.50 cu ft");
  assert.equal(run("gravel-bag-calculator", { length: 6, width: 1, depth: 2, waste: 0, bagYield: 1 })["Bags to order"], "1 bag");
  assert.equal(run("gravel-bag-calculator", { length: 4, width: 1, depth: 3, waste: 0, bagYield: 1 })["Bags to order"], "1 bag");
  assert.ok(html.includes("<strong>3 sq ft at 2 in deep</strong> or <strong>2 sq ft at 3 in deep</strong>"));
  assert.ok(html.includes("about 6 sq ft at 2 in or 4 sq ft at 3 in"));
  // FAQs
  assert.equal(run("gravel-bag-calculator", { length: 27, width: 1, depth: 12, waste: 0, bagYield: 1 })["Bags to order"], "27 bags");
  assert.ok(html.includes("54 bags of 0.5 cu ft or 27 bags of 1 cu ft"));
  const faq = [2, 3, 4].map((depth) => n(run("gravel-bag-calculator", { length: 10, width: 10, depth })));
  assert.ok(html.includes(`${faq[0]} bags at 2 in deep, ${faq[1]} bags at 3 in, and ${faq[2]} bags at 4 in`));
});

test("gravel and concrete bag calculators use singular 'bag'", () => {
  assert.equal(run("gravel-bag-calculator", { length: 3, width: 1, depth: 2, waste: 0 })["Bags to order"], "1 bag");
  assert.equal(run("concrete-bag-calculator", { length: 1, width: 1, depth: 1 })["Bags to order"], "1 bag");
  assert.equal(run("concrete-bag-calculator")["Bags to order"], "62 bags");
});

test("permeable paver table, layer example and FAQs match the calculator", () => {
  const html = pageText("permeable-paver-calculator");
  const y = (r) => r["Base aggregate"];
  for (const [label, length, width] of [["10 × 10 ft", 10, 10], ["20 × 10 ft", 20, 10], ["20 × 12 ft", 20, 12], ["20 × 15 ft", 20, 15]]) {
    const cells = [6, 8, 12].map((baseDepth) => y(run("permeable-paver-calculator", { length, width, baseDepth })));
    const row = `<tr><td>${label} (${length * width} sq ft)</td><td>${cells[0]}</td><td>${cells[1]}</td><td>${cells[2]}</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  const bed = run("permeable-paver-calculator", { baseDepth: 2 });
  const base = run("permeable-paver-calculator", { baseDepth: 4 });
  assert.equal(bed["Base aggregate volume"], "44.00 cu ft");
  assert.equal(bed["Base aggregate"], "1.63 yd³");
  assert.equal(base["Base aggregate volume"], "88.00 cu ft");
  assert.equal(base["Base aggregate"], "3.26 yd³");
  assert.ok(html.includes("<strong>44 cu ft (1.63 cubic yards)</strong>"));
  assert.ok(html.includes("<strong>88 cu ft (3.26 cubic yards)</strong>"));
  assert.equal(run("permeable-paver-calculator", { length: 10, width: 10, waste: 0 })["Pavers to order"], "400 pavers");
  assert.equal(run("permeable-paver-calculator", { length: 10, width: 10, waste: 0, paverLength: 8, paverWidth: 4 })["Pavers to order"], "450 pavers");
  assert.ok(html.includes("4 per sq ft (400 per 100 sq ft)") && html.includes("4.5 per sq ft (450 per 100 sq ft)"));
  assert.equal(y(run("permeable-paver-calculator", { length: 10, width: 10, baseDepth: 8 })), "2.72 yd³");
  assert.equal(y(run("permeable-paver-calculator", { length: 10, width: 10, baseDepth: 12 })), "4.07 yd³");
  assert.ok(html.includes("100 sq ft needs 2.72 cubic yards of stone with 10% extra; on a 12 in base it needs 4.07 cubic yards"));
});

test("paver base guide links to the paver base and sand calculator", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "guides", "paver-base-sand-calculation", "index.html"), "utf8");
  assert.ok(html.includes('<a href="/paver-calculators/paver-base-sand-calculator/">Paver Base and Bedding Sand Calculator</a>'));
});

// 2026-12-20: quick answers, tables, examples and FAQs on the fence calculator and concrete order quantity guide.
test("fence calculator quick answer, tables, corner example and FAQs match the calculators", () => {
  const html = pageText("fence-calculator");
  const fence = (length, spacing = 8) => run("fence-calculator", { length, spacing });
  const n = (s) => s.split(" ")[0];
  const cell = (r) => `${r["Fence sections"]}, ${r["Posts"]}`;
  const box = html.slice(html.indexOf('class="quick-answer"'), html.indexOf('<div class="calc-layout">'));
  assert.ok(box.includes(`<strong>${fence(100)["Fence sections"]}</strong> and <strong>${fence(100)["Posts"]}</strong>. At 6 ft spacing the same fence needs <strong>${fence(100, 6)["Posts"]}</strong>. A 200 ft fence at 8 ft spacing needs <strong>${fence(200)["Posts"]}</strong>`));
  assert.ok(html.includes(`name="description" content="Free fence calculator: enter fence length and post spacing. A 100 ft fence at 8 ft spacing needs ${fence(100)["Fence sections"]} and ${fence(100)["Posts"]}.`));
  for (const length of [50, 75, 100, 150, 200, 300]) {
    const row = `<tr><td>${length} ft</td><td>${cell(fence(length, 6))}</td><td>${cell(fence(length, 8))}</td><td>${cell(fence(length, 10))}</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
    const m = run("privacy-fence-materials-calculator", { length });
    const bags = run("fence-post-concrete-calculator", { posts: Number(n(m["Posts"])), diameter: 12, depth: 24 });
    const row2 = `<tr><td>${length} ft</td><td>${n(m["Posts"])}</td><td>${n(m["Rails to order"])}</td><td>${n(m["Pickets to order"])}</td><td>${n(bags["Approx. 80-lb bags"])}</td></tr>`;
    assert.ok(html.includes(row2), `missing row ${row2}`);
  }
  const sides = [50, 80, 50].map((length) => fence(length));
  const posts = sides.reduce((t, r) => t + Number(n(r["Posts"])), 0);
  const sections = sides.reduce((t, r) => t + Number(n(r["Fence sections"])), 0);
  assert.ok(html.includes(`need ${sides.map((r) => n(r["Posts"])).join(", ").replace(/, (\d+)$/, ", and $1")} posts, or ${posts} in total`));
  assert.ok(html.includes(`<strong>${posts - 2} posts</strong> and <strong>${sections} sections</strong>`));
  assert.ok(html.includes(`${fence(100)["Posts"]} at 8 ft spacing, ${fence(100, 6)["Posts"]} at 6 ft spacing, or ${fence(100, 10)["Posts"]} at 10 ft spacing`));
  assert.ok(html.includes(`${fence(200)["Fence sections"]} and ${fence(200)["Posts"]} at 8 ft spacing, or ${fence(200, 6)["Fence sections"]} and ${fence(200, 6)["Posts"]} at 6 ft spacing`));
});

test("concrete order quantity guide figures match the calculators", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "guides", "concrete-order-quantity", "index.html"), "utf8");
  const slab = (length, width, depth) => run("concrete-calculator", { length, width, depth });
  const yd = (r) => r["Approx. cubic yards"];
  const n = (s) => s.split(" ")[0];
  const ten = slab(10, 10, 4), twenty = slab(20, 20, 4);
  const bags = run("concrete-bag-calculator")["Bags to order"];
  const box = html.slice(html.indexOf('class="quick-answer"'), html.indexOf("</section>"));
  for (const phrase of [ten["Concrete"], ten["Concrete with 10% waste"], `${n(yd(ten))} cubic yards`, `${n(yd(twenty))} cubic yards`]) assert.ok(box.includes(`<strong>${phrase}</strong>`), `quick answer should mention ${phrase}`);
  assert.ok(html.includes(`4 in thick is ${ten["Concrete"]}, or ${n(yd(ten))} cubic yards with 10% extra. See the chart`));
  for (const [l, w] of [[8, 10], [10, 10], [12, 12], [10, 20], [20, 20], [24, 24]]) {
    const row = `<tr><td>${l} × ${w} ft (${l * w} sq ft)</td>${[4, 5, 6].map((d) => `<td>${yd(slab(l, w, d))}</td>`).join("")}</tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  for (const [area, depth] of [[81, 4], [64.8, 5], [54, 6]]) {
    assert.equal(slab(area, 1, depth)["Concrete"], "27.00 cu ft");
    assert.ok(html.includes(`${area} sq ft at ${depth} in`));
  }
  // 20 x 20 ft slab with a 12 in wide edge thickened by 8 in: centerline length 4 x (20 - 1) = 76 ft.
  const edge = slab(4 * (20 - 1), 1, 8);
  const total = Number(n(twenty["Concrete"])) + Number(n(edge["Concrete"]));
  assert.ok(html.includes(`adds ${edge["Concrete"]}. The total is ${total.toFixed(2)} cu ft, or <strong>${((total * 1.1) / 27).toFixed(2)} cubic yards</strong>`));
  assert.equal(run("concrete-bag-calculator", { length: 27, width: 1, depth: 12, waste: 0 })["Bags to order"], "45 bags");
  assert.ok(html.includes("about 45 bags of 80-lb mix at 0.60 cu ft per bag"));
  assert.ok(html.includes(`takes ${bags} with 10% extra`) && html.includes(`or ${bags} of 80-lb mix`));
  assert.ok(html.includes(`needs ${n(yd(twenty))} cubic yards with 10% extra. At 5 in it needs ${n(yd(slab(20, 20, 5)))}, and at 6 in it needs ${n(yd(slab(20, 20, 6)))}.`));
});

test("related pages link to the fence calculator and concrete order quantity guide", () => {
  for (const key of ["fence-rail-calculator", "fence-picket-calculator", "fence-gate-calculator", "privacy-fence-materials-calculator"])
    assert.ok(pageText(key).includes('href="/fence-calculators/fence-calculator/"'), key);
  for (const key of ["concrete-patio-calculator", "concrete-driveway-calculator", "concrete-footing-calculator"])
    assert.ok(pageText(key).includes('href="/guides/concrete-order-quantity/"'), key);
});

test("fence gate calculator width table, double gate example and FAQs match the calculator", () => {
  const html = pageText("fence-gate-calculator");
  const g = (o) => run("fence-gate-calculator", o);
  const n = (s) => s.split(" ")[0];
  const cell = (r) => `${n(r["Pickets without waste"])} (${n(r["Pickets to order"])} with extra)`;
  for (const w of [3, 3.5, 4, 4.5, 5, 6, 8]) {
    const row = `<tr><td>${w} ft</td><td>${cell(g({ width: w }))}</td><td>${cell(g({ width: w, picket: 3.5 }))}</td></tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  const l5 = g({ width: 5 }), l6 = g({ width: 6 });
  const two = (r, k) => 2 * Number(n(r[k]));
  assert.ok(html.includes(`<strong>${two(l5, "Pickets without waste")} pickets</strong> in total, or <strong>${two(l5, "Pickets to order")}</strong> to order`));
  assert.ok(html.includes(`: ${two(l6, "Pickets without waste")} in total, ${two(l6, "Pickets to order")} to order`));
  assert.ok(html.includes(`a 3 ft wide gate needs ${g({ width: 3 })["Pickets without waste"]}, or ${g({ width: 3 })["Pickets to order"]} with 10% extra. With 3.5 in pickets it needs ${g({ width: 3, picket: 3.5 })["Pickets without waste"]}.`));
  assert.ok(html.includes(`a 4 ft gate needs ${g({ picket: 3.5 })["Pickets without waste"]}, or ${g({ picket: 3.5 })["Pickets to order"]} with 10% extra`));
  assert.ok(html.includes(`<title>Fence Gate Calculator: How Many Pickets Does a Gate Need?</title>`));
  assert.ok(html.includes(`A 4 x 6 ft wood gate needs ${g({})["Pickets without waste"]} (${n(g({})["Pickets to order"])} with extra)`));
});

test("paver calculation guide patio, walkway and FAQ figures match the paver calculator", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "guides", "paver-calculation", "index.html"), "utf8");
  const p = (l, w, a, b) => run("paver-calculator", { length: l, width: w, paverLength: a, paverWidth: b });
  const n = (s) => s.split(" ")[0];
  for (const [l, w] of [[10, 10], [10, 12], [12, 12], [12, 16], [16, 16], [20, 20]]) {
    const row = `<tr><td>${l} × ${w} ft (${l * w} sq ft)</td>${[[4, 8], [6, 6], [12, 12], [16, 16], [12, 24]].map(([a, b]) => `<td>${n(p(l, w, a, b)["Pavers to order"])}</td>`).join("")}</tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  for (const [l, w] of [[3, 10], [3, 25], [4, 20], [4, 30], [4, 50]]) {
    const row = `<tr><td>${l} × ${w} ft</td>${[[4, 8], [6, 9], [16, 16]].map(([a, b]) => `<td>${n(p(l, w, a, b)["Pavers to order"])}</td>`).join("")}</tr>`;
    assert.ok(html.includes(row), `missing row ${row}`);
  }
  const f1 = p(10, 10, 16, 16), f2 = p(12, 12, 12, 12), f3 = p(3, 25, 4, 8), f4 = p(3, 25, 16, 16), f5 = p(10, 10, 12, 12);
  assert.ok(html.includes(`you need ${f1["Pavers without waste"]}, or ${f1["Pavers to order"]} with 10% extra. With 12 × 12 in pavers the same patio takes ${f5["Pavers without waste"]} (${n(f5["Pavers to order"])} with extra)`));
  assert.ok(html.includes(`<p>${f2["Pavers without waste"]} before waste, or ${f2["Pavers to order"]} with 10% extra`));
  assert.ok(html.includes(`With 4 × 8 in pavers you need ${f3["Pavers without waste"]} (${n(f3["Pavers to order"])} with extra); with 16 × 16 in pavers you need ${f4["Pavers without waste"]} (${n(f4["Pavers to order"])} with extra)`));
  assert.ok(html.includes(`A 10x10 patio needs ${p(10, 10, 6, 6)["Pavers without waste"]} of 6x6 in or ${f1["Pavers without waste"]} of 16x16 in before extra.`));
});

test("related pages link to the fence gate calculator and paver calculation guide", () => {
  for (const key of ["fence-post-spacing-calculator", "fence-material-calculator"])
    assert.ok(pageText(key).includes('href="/fence-calculators/fence-gate-calculator/"'), key);
  const guide = fs.readFileSync(path.join(__dirname, "..", "public", "guides", "fence-post-spacing", "index.html"), "utf8");
  assert.ok(guide.includes('href="/fence-calculators/fence-gate-calculator/"'));
  for (const key of ["paver-base-sand-calculator", "concrete-patio-calculator"])
    assert.ok(pageText(key).includes('href="/guides/paver-calculation/"'), key);
});

test("french drain gravel page weight matches the calculator", () => {
  const r = run("french-drain-gravel-calculator");
  assert.equal(r["Gravel with waste"], "66.00 cu ft");
  assert.ok(pageText("french-drain-gravel-calculator").includes(`calculator shows as ${r["Estimated weight"].replace("tons", "US tons")}`));
});

test("tile page charts match the tile calculator", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "home-calculators", "tile-calculator", "index.html"), "utf8");
  const per100 = [[4, 4, 900, 990], [3, 6, 800, 880], [6, 6, 400, 440], [12, 12, 100, 110], [6, 24, 100, 110], [18, 18, 45, 49], [12, 24, 50, 55], [24, 24, 25, 28]];
  for (const [a, b, base, withWaste] of per100) {
    assert.equal(run("tile-calculator", { length: 10, width: 10, tileLength: a, tileWidth: b, waste: 0 })["Tiles to order"], `${base} tiles`);
    assert.equal(run("tile-calculator", { length: 10, width: 10, tileLength: a, tileWidth: b })["Tiles to order"], `${withWaste} tiles`);
    assert.ok(html.includes(`<td>${base}</td><td>${withWaste}</td>`), `per-100 row ${a}x${b}`);
  }
  const rooms = [[5, 8, [44, 22, 11]], [10, 10, [110, 55, 28]], [12, 10, [132, 66, 33]], [12, 12, [159, 80, 40]], [15, 20, [330, 165, 83]]];
  for (const [L, W, counts] of rooms) {
    const got = [[12, 12], [12, 24], [24, 24]].map(([a, b]) => parseInt(run("tile-calculator", { length: L, width: W, tileLength: a, tileWidth: b })["Tiles to order"]));
    assert.deepEqual(got, counts);
    assert.ok(html.includes(`<td>${counts[0]}</td><td>${counts[1]}</td><td>${counts[2]}</td>`), `room row ${L}x${W}`);
  }
  assert.equal(run("tile-calculator", { tileLength: 24, tileWidth: 24, waste: 15 })["Tiles to order"], "35 tiles");
  assert.ok(html.includes("<strong>35 tiles</strong>"));
});
