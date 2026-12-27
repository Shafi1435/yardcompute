# YardCompute AI Assistant — Master Project Context

## Purpose
This file is the long-term operating memory/brief for an AI assistant that helps maintain YardCompute across conversations. It must preserve project history, completed work, mistakes, constraints, pending work, and the current roadmap so work does not restart from zero.

## Project
- Brand/domain: YardCompute / https://yardcompute.com
- Audience: US homeowners, DIYers, and contractors.
- Language: US English.
- Primary units: Imperial; metric conversion is supported.
- Main product: practical home/yard project calculators plus guides.
- Repository: Shafi1435/yardcompute
- Branch: main
- Hosting/deployment: Cloudflare with Git/GitHub deployment.
- Analytics: GA4.
- Search performance: Google Search Console.

## User working style
- User is a complete beginner at website development.
- Assistant should handle planning/technical work wherever possible.
- User should only be asked to do account/permission/browser actions that the assistant cannot safely do.
- User wants simple step-by-step instructions for user-side actions.
- Avoid repeatedly asking “next?”; assume user is ready to continue unless a real decision is required.
- Keep a clear roadmap and explicitly mark items DONE, PENDING, BLOCKED, or NOT STARTED.
- Do not abandon unfinished roadmap items because a new issue appears.
- Avoid unnecessary edits to a stable site.
- User does not want to edit code manually when avoidable because mistakes are likely.
- Main goal: build a professional, useful, trustworthy site that can rank and later monetize without creating avoidable Google/policy problems.

## Original build direction
Initial blueprint:
- Next.js/TypeScript/Tailwind concept, Cloudflare Pages/Workers, Cloudflare DNS/CDN.
- No database initially; calculators are client-side.
- Launch small, then expand.
- Standard calculator pages should have accurate formulas, examples, assumptions, FAQs, related tools, internal links, sitemap, robots, canonicals, GSC and GA4.

## Major history / mistakes to remember
1. Early Cloudflare/GitHub setup had permission/confusion. GitHub Cloudflare app was eventually installed correctly. Do not uninstall/suspend/reconfigure working integration casually.
2. Cloudflare UI caused confusion around country/state fields, WAF/security settings, www/root domain, and deployment processing. Do not make DNS/security changes without verifying current state.
3. User initially had issues with calculator Reset behavior and inconsistent default/autofill values. These must be regression-tested when calculator code changes.
4. A wall-framing calculator had an unused “Opening width” input/formula mismatch. It was fixed in commit 962baf77... .
5. A large calculator expansion created/merged 50 calculators. Sitemap reached 78 URLs. Internal-link audit found 50/50 calculators category-linked; 3 broken guide→calculator links were fixed. Avoid duplicating calculators or creating orphan pages.
6. Search Console had quota/indexing-processing confusion. User has submitted indexing requests and sitemap. Do not repeatedly resubmit unnecessarily; inspect current status first.
7. User was worried about duplicate options/footer/deployment issues. Always verify live output after bulk changes.
8. User does not want fake owner identity/contact details. Do not invent names, emails, credentials, or business claims.
9. User wants monetization/policy safety from the beginning: no deceptive content, fake expertise, copied competitor content, keyword stuffing, or mass low-value pages.
10. Competitor similarity: YardCompass is a real, active site with a similar home/yard calculator concept. Do not copy its wording, structure, branding, or content. YardCompute must remain independently branded and useful.
11. Logo implementation was deliberately postponed. Do NOT change the current logo unless the user explicitly asks or supplies the final package and asks to implement it.

## Change log — 2026-11-14 (Claude session: content quality / AdSense readiness pass)
Audit found 27 of 50 calculator pages using generic template text (no real formula, no real example, identical FAQs) — the main low-value-content risk for AdSense.

DONE:
- PR #36: fence rail, fence picket, deck joist, deck joist spacing, deck screw pages rewritten; worker.js now injects the PNG social image only when a page has none (was injecting og-image.svg on every page; homepage had two og:image tags).
- PR #37: concrete bag/column/footing/patio, deck footing, deck materials, privacy fence materials, gravel bag/tonnage, river rock, paver sand rewritten.
  - Bug fix: deck materials joists now run perpendicular to decking (16x12 default: 13 joists / 171.6 lf, was 10 / 176).
  - Bug fix: all calculator Math.ceil calls ignore floating-point error < 1e-9 (gravel bag default showed 111 for 110; sod 881 for 880).
- PR #38: drywall, flooring, paint, stair stringer, tile, raised bed soil, retaining wall, sod, topsoil, paver edge restraint, permeable paver rewritten; Home Calculators hub expanded + schema.
  - Bug fix: retaining wall base aggregate ignored trench width; new "Base trench width" input (default 24 in).
- Batch 4: expanded short core pages (concrete, concrete driveway, gravel, fence, paver base/sand, mulch) by adding sections/FAQs — existing GSC-optimized text kept. Fence calculator default length changed from 1 ft to 100 ft to match its page example.
- scripts/calculator-examples.test.js: every worked example on rewritten pages is checked against calculator output (63 tests). Add a case whenever a page example changes.

PENDING:
- DONE 2026-11-15: contact@yardcompute.com (Cloudflare Email Routing -> owner inbox) added to the Contact page and Privacy Policy (new "Emails you send us" section). Never publish the owner's personal Gmail.
- Privacy Policy needs advertising/AdSense cookie disclosure — add at AdSense application time.
- Remaining shorter pages (~350–390 words, already have real formulas): mulch bag, fence material, deck board spacing, fence post spacing, paver calculator — expand only with GSC evidence; some were deliberately optimized for specific queries.
- Wait 2–4 weeks for recrawl, then review GSC before the AdSense pre-application audit.

## Change log — 2026-11-15 (weekly maintenance run, scheduled task)
DONE:
- Health check: 69/69 tests passed; 0 broken internal links across 83 pages; every page in the sitemap (src/worker.js and public/sitemap.xml match); titles and descriptions unique.
- Pinterest: 5 new pins (numbers computed from app.js configs): fence-gate-pickets-chart (fence, fence gate calculator), deck-footing-concrete-bags (deck, deck footing calculator), post-hole-concrete-sizes (concrete, post hole concrete calculator), paver-patio-base-sand-chart (pavers, paver base & sand calculator), mulch-cubic-yards-chart (lawn, mulch calculator). 11 pins total.
- New guide /guides/measure-concrete-thickness/ (GSC demand: "how to measure concrete thickness", 31 impressions): edge, test-hole, existing-opening and records/scan methods for existing slabs; string-line form check for new pours (2x4 form = about 3.5 in); thickness-vs-order table from the concrete bag calculator; safety notes (post-tension cables, silica dust). Added to sitemap, Guides hub, concrete slab guide and concrete bag calculator related links. Guide numbers are checked in scripts/calculator-examples.test.js (76 tests).

PENDING:
- Next weekly runs: start the embeddable widget (fence post spacing first), then quick-answer boxes; remaining demand candidates: deck size calculator (39 impr), driveway area calculator, gate cost calculator, sandbag calculator.
- Check in the Dec GSC export whether the new guide gets impressions for "how to measure concrete thickness".

## Change log — 2026-11-22 (weekly maintenance run, scheduled task)
DONE:
- Health check: 76/76 tests passed before changes; 0 broken internal links across 84 pages; sitemap (src/worker.js + public/sitemap.xml) matched all pages; titles and descriptions unique.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: fence-panels-posts-by-length (fence, fence panel calculator, 44 GSC impr), deck-boards-by-deck-width (deck, deck board spacing calculator, "deck board distance"), concrete-driveway-yards-chart (concrete, concrete driveway calculator), pavers-by-patio-size (pavers, paver calculator, "paver calculator" pos 62), driveway-gravel-tons-chart (lawn, driveway gravel calculator, "gravel driveway calculator" pos 77). 16 pins total. pins.json written with ensure_ascii=False so existing entries keep their × and ³ characters.
- New calculator /deck-calculators/deck-size-calculator/ (GSC demand: "deck size calculator", 39 impr): area, perimeter, open-side railing length (attached deck), guardrail flag (IRC: over 30 in), stair risers (7.75 in max) and treads; common-size and height tables, deck sizing method, L-shaped decks, IRC permit exemption note. Config in app.js (51 configs; smoke test count updated), sitemap entry (worker.js + sitemap.xml), Deck hub card + guide link, homepage Deck list (8 calculators), Deck Materials related link. 9 example tests added (85 tests).
- Embeddable widget: NOT started this run (the run's content slot went to the deck size calculator).

PENDING:
- Next runs: embeddable widget (fence post spacing first), then quick-answer boxes; remaining demand candidates: driveway area calculator (24), gate cost calculator (24), sandbag calculator (18).
- Dec GSC export: check impressions for /deck-calculators/deck-size-calculator/ and /guides/measure-concrete-thickness/.

## Change log — 2026-11-29 (weekly maintenance run, scheduled task)
DONE:
- Health check: 85/85 tests passed before changes; 0 broken internal links across 85 pages; sitemap (src/worker.js + public/sitemap.xml) matched all pages; titles and descriptions unique. Nothing needed fixing.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: fence-post-concrete-bags-by-post-count (fence, fence post concrete calculator), deck-size-area-railing-chart (deck, deck size calculator), concrete-patio-yards-by-size (concrete, concrete patio calculator), polymeric-sand-bags-chart (pavers, polymeric sand calculator), topsoil-cubic-yards-chart (lawn, topsoil calculator). 21 pins total.
- New calculator /concrete-calculators/driveway-area-calculator/ (GSC demand: "driveway area calculator", 24 impr): main strip + straight-flared apron (two triangles), total sq ft and sq yd, edge length of both sides (for forms/edging); common driveway sizes table, area-to-materials table (concrete 4/5/6 in and gravel 4/6 in, quoted from the concrete driveway and driveway gravel calculators), parking pad / turnaround / curved driveway method, curb-cut permit note. Config in app.js (52 configs; smoke test count updated), sitemap entry (worker.js + sitemap.xml), Concrete hub card, homepage Concrete list (8 calculators), related links from the Concrete Driveway and Driveway Gravel calculators. 19 example/cross-calculator tests added (104 tests). Checked in a headless browser at 1280 and 390 px (results, reset, no horizontal scroll).
- Embeddable widget: NOT started this run (content slot went to the driveway area calculator).

PENDING:
- Next runs: embeddable widget (fence post spacing first), then quick-answer boxes; remaining demand candidates: gate cost calculator (24), sandbag calculator (18).
- Dec GSC export: check impressions for the deck size calculator, driveway area calculator and measure-concrete-thickness guide.

## Change log — 2026-11-29 (owner session after GSC export: ranking push)
Context: owner uploaded a new GSC export (3 months to 2026-11-27): 3 clicks, 4,642 impressions, avg position improving from ~60 (Oct) to ~35–45 (Nov); 379 of 590 queries rank beyond 50. Owner decided: rank as fast as possible, so pages near page 1 come before new pages. Full numbers are in the Project doc claude/yardcompute-status.md.
DONE:
- Quick-answer box (roadmap feature #1) at the top of the 5 best striking-distance pages, every figure computed from the calculators and covered by tests: /guides/paver-calculation/ (300 impr, pos 27), /fence-calculators/fence-gate-calculator/ (263, 21.9), /landscaping-calculators/grass-seed-calculator/ (178, 23.1), /guides/fence-post-spacing/ (144, 13.7), /fence-calculators/fence-panel-calculator/ (66, 18.1). New .quick-answer style in styles.css. Titles/meta left unchanged (rewritten in PR #40 two weeks ago; give them time).
- Internal links to those 5 pages added from 10 related calculator pages (paver sand, polymeric sand, permeable paver, fence picket, fence, fence post concrete, fence rail, fence post spacing, privacy fence materials, mulch).
- Bug fixes: fence post spacing calculator default length was 1 ft (showed 2 posts / 1 bays) — now 100 ft to match its page example (14 posts, 7.69 ft); singular units ("1 bag", "1 bay", "1 load") in the grass seed, fence post spacing and driveway gravel calculators.
- 13 new tests (117 total).
- Weekly scheduled task updated: step 4 now improves the 2 best "pages to push" each run before building any new page; widget continues when there is room.

PENDING:
- Next runs: rotate through the next striking-distance pages (fence rail calc 24.5, gravel bag calc 22.7, permeable paver calc 17.6, concrete order quantity guide 19.8, post hole concrete guide 28.0) and the high-volume pages at 40–65 (pea gravel, fence post concrete, post hole concrete, retaining wall, concrete footing).
- Late Dec GSC export: compare the 5 quick-answer pages against the 2026-11-29 numbers.

## Change log — 2026-11-30 (owner session: embeddable widget + outreach)
DONE:
- Embeddable calculators (approved project, see "Approved next project") for 8 calculators: fence post spacing, grass seed, paver, concrete bag, gravel, pea gravel, fence post concrete, polymeric sand.
  - public/embed/<key>/index.html: bare calculator, meta robots noindex + X-Robots-Tag noindex, no canonical, not in the sitemap, no analytics (app.js skips initAnalytics when body has data-embed), visible "Free calculator by YardCompute" link to the full page.
  - "Embed this calculator" box on each full calculator page (between <!--embed-box--> markers, before the disclaimer) with a copy button; the snippet is an <iframe> plus a plain credit link outside the iframe (brand anchor "YardCompute"; never require keyword anchors).
  - src/worker.js: /embed/ paths allow framing (CSP frame-ancestors *, no X-Frame-Options); every other path keeps X-Frame-Options DENY and frame-ancestors 'none'.
  - Generator: scripts/embed/embeds.json + scripts/embed/build.py; iframe heights measured with scripts/embed/measure.js (Playwright, phone width). To add a calculator: add to embeds.json, build, measure, build, test.
  - scripts/embed.test.js (11 tests, incl. worker header test); calculator-examples pageText() now skips public/embed. 128 tests.
- Outreach research: 15 verified backlink targets and email drafts saved in the Project doc claude/yardcompute-outreach.md. The owner sends the emails himself from contact@yardcompute.com; Claude never contacts sites, posts, or buys links.

PENDING:
- Add embeds for more calculators when useful (fence picket, fence panel, deck board, mulch, topsoil, driveway gravel, paver base & sand).
- Optional later: auto-resize script for iframes (postMessage) so the embed height fits desktop widths too.
- Owner: send outreach emails (rows 1–4 first) and track replies in the outreach doc.

## Change log — 2026-12-06 (weekly maintenance run, scheduled task)
DONE:
- Health check: 128/128 tests passed before changes; 0 broken internal links across 86 indexable pages (+8 noindex embeds); sitemap in src/worker.js and public/sitemap.xml matched all pages; titles and descriptions unique. Nothing needed fixing.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: fence-rails-by-fence-length (fence, fence rail calculator), deck-joists-by-deck-width (deck, deck joist spacing calculator), concrete-footing-bags-by-diameter (concrete, concrete footing calculator, 175 GSC impr), paver-sand-by-patio-size (pavers, paver sand calculator, "paver sand calculator" pos 36), pea-gravel-tons-by-area (lawn, pea gravel calculator, 315 impr). 26 pins total.
- Ranking work (rotation): pages improved this run = /fence-calculators/fence-rail-calculator/ (37 impr, pos 24.5) and /guides/post-hole-concrete-calculation/ (25 impr, pos 28.0).
  - Fence rail calculator: new title "Fence Rail Calculator: How Many 2x4 Rails Do I Need?" and meta with the 100 ft example; quick-answer box (13 sections, 39 rails / 43 with extra; 26 / 29 with 2 rails); rails-by-fence-length table (50–300 ft, 2 and 3 rails, 8 ft spacing) plus 6 ft spacing example; FAQs on rail lumber size, rail length, and "how many 2x4s for a 100 ft fence". Links added from privacy fence materials, fence material calculator, fence material guide and fence gate calculator.
  - Post hole concrete guide: new title "How Much Concrete per Post Hole? Chart, Formula and Bags" (H1, Article headline, meta updated); quick-answer box (12 x 24 in hole = 1.57 cu ft, 1.73 with extra, 3 x 80-lb bags; 10 x 24 in = 2 bags; four holes 6.91 cu ft / 12 bags); per-hole chart (8x24 to 12x48 in) from the post hole concrete calculator; post displacement (4x4 takes about 0.17 cu ft) and gravel-base notes; hole size rule of thumb with local-code caveat; FAQs on bags per hole and bags for 10 holes; more related links. Links added from fence post concrete calculator, fence post concrete guide and concrete bag calculator.
  - 7 new tests cover every new figure (quick answers, both tables, FAQ numbers, post displacement).
- Embeddable widget: added fence panel and fence picket calculators (10 embeds total), heights measured with scripts/embed/measure.js. 137 tests.

PENDING:
- Next ranking runs (not improved in the last 3 runs): gravel bag calc (22.7), permeable paver calc (17.6), concrete order quantity guide (19.8), fence calculator (7.5); then high-volume pages at 40–65 (pea gravel, fence post concrete, post hole concrete calc, retaining wall, concrete footing).
- Embeds still to add when useful: deck board, mulch, topsoil, driveway gravel, paver base & sand.
- Late Dec GSC export: compare quick-answer pages (2026-11-29 and 2026-12-06 batches) and new pages.

## Change log — 2026-12-13 (weekly maintenance run, scheduled task)
DONE:
- Health check: 137/137 tests passed before changes; 0 broken internal links across 86 indexable pages (+10 noindex embeds); sitemap in src/worker.js and public/sitemap.xml matched all pages; titles and descriptions unique.
- Fixes: gravel bag and concrete bag calculators showed "1 bags" — now "1 bag" (same pattern as earlier singular fixes). /guides/paver-base-sand-calculation/ linked its "Paver Base and Bedding Sand Calculator" text to the paver calculator — now points to /paver-calculators/paver-base-sand-calculator/.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: fence-pickets-by-fence-length (fence, fence picket calculator), deck-screws-by-deck-size (deck, deck screw calculator), sonotube-concrete-by-diameter (concrete, concrete column calculator), permeable-paver-base-stone-chart (pavers, permeable paver calculator, 14 GSC impr), retaining-wall-blocks-by-length (lawn, retaining wall calculator, 186 impr). 31 pins total.
- Ranking work (rotation): pages improved this run = /gravel-calculators/gravel-bag-calculator/ (16 impr, pos 22.7) and /paver-calculators/permeable-paver-calculator/ (14 impr, pos 17.6).
  - Gravel bag calculator: new title "Gravel Bag Calculator: How Many Bags of Gravel Do I Need?" and meta with the 10 x 10 ft example; quick-answer box (10 x 10 ft at 3 in = 27.50 cu ft with extra = 55 bags of 0.5 cu ft or 28 of 1 cu ft; 37 bags at 2 in; 1 cubic yard = 54 half-cubic-foot bags); bags-by-area-and-depth table (25–200 sq ft, 2/3/4 in); "How much does a bag of gravel cover?" section; FAQs on bags per cubic yard and bags for a 10 x 10 area. Links added from pea gravel calculator, gravel tonnage calculator and gravel depth & coverage guide.
  - Permeable paver calculator: new title "Permeable Paver Calculator: Pavers and Base Stone Needed" and meta with the default example; quick-answer box (240 sq ft, 6 x 6 in pavers, 8 in base = 1,056 pavers and 176 cu ft / 6.52 yd³; 1,188 pavers with 4 x 8 in); base-stone table (100–300 sq ft at 6/8/12 in); "Estimating each stone layer" section (No. 8 bedding / No. 57 base / No. 2 subbase, one calculator run per layer: 2 in = 44 cu ft, 4 in = 88 cu ft); FAQs on pavers per sq ft and base stone for 10 x 10. Links added from paver calculator, paver base & sand calculator, paver edge restraint calculator and paver base & sand guide.
  - 11 new tests (148 total) cover every new figure, the singular fix and the guide link.
- Embeddable widget: deck board calculator added (11 embeds), height measured with scripts/embed/measure.js.

PENDING:
- Next ranking runs (not improved in the last 3 runs): fence calculator (pos 7.5), concrete order quantity guide (19.8); then high-volume pages at 40–65 (pea gravel, fence post concrete, post hole concrete calc, retaining wall, concrete footing). After those, a new demand page (gate cost, sandbag or road base calculator).
- Embeds still to add when useful: mulch, topsoil, driveway gravel, paver base & sand.
- Late Dec GSC export: compare quick-answer pages (2026-11-29, 2026-12-06 and 2026-12-13 batches) and new pages.

## Change log — 2026-12-20 (weekly maintenance run, scheduled task)
DONE:
- Health check: 148/148 tests passed before changes; 0 broken internal links across 86 indexable pages (+11 noindex embeds); sitemap in src/worker.js and public/sitemap.xml matched all pages; titles and descriptions unique. Nothing needed fixing.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: privacy-fence-materials-by-length (fence, privacy fence materials calculator), deck-materials-by-deck-size (deck, deck materials calculator), driveway-square-feet-chart (concrete, driveway area calculator, "driveway area calculator" 30 impr), paver-edging-by-patio-size (pavers, paver edge restraint calculator), gravel-bags-by-area (lawn, gravel bag calculator, 16 impr). 36 pins total.
- Ranking work (rotation): pages improved this run = /fence-calculators/fence-calculator/ (13 impr, pos 7.5) and /guides/concrete-order-quantity/ (13 impr, pos 19.8).
  - Fence calculator: new title "Fence Calculator: How Many Posts and Sections Do I Need?" and meta with the 100 ft example; quick-answer box; posts/sections table (50–300 ft at 6/8/10 ft spacing); privacy fence materials table (posts, rails, pickets, 80-lb bags, from the privacy fence and fence post concrete calculators); three-sided backyard example with shared corners (25 posts, 24 sections); FAQs for 100 ft and 200 ft fences. Links added from fence rail, fence picket, fence gate and privacy fence materials calculators.
  - Concrete order quantity guide: new title "How Much Concrete to Order: Cubic Yard Chart and Formula" and meta (H1 unchanged); quick-answer box (10 x 10 ft at 4 in = 1.36 yd³ with extra); cubic-yard chart by slab size (4/5/6 in); coverage per cubic yard (81 / 64.8 / 54 sq ft); thickened-edge example (7.50 yd³); bags vs ready-mix section; FAQs for 20 x 20 and 10 x 10 slabs. Links added from concrete patio, driveway and footing calculators and the concrete slab guide.
  - 3 new page tests cover every new figure and the new links.
- Embeddable widget: mulch calculator added (12 embeds), height measured with scripts/embed/measure.js. 152 tests.

PENDING:
- The striking-distance list from the 2026-11-29 export is now used up (all 11 pages improved between 2026-11-29 and 2026-12-20). A fresh GSC export (last 3 months, Pages + Queries) should decide the next pages. Without one: high-volume pages at 40–65 (post hole concrete calc 40, fence post concrete 43, concrete footing 48, retaining wall 53, pea gravel 65), or one new demand page (gate cost, sandbag or road base calculator).
- Embeds still to add when useful: topsoil, driveway gravel, paver base & sand.
- Compare the four quick-answer batches (2026-11-29, 12-06, 12-13, 12-20) and new pages against the 2026-11-29 numbers when the export arrives.

## Change log — 2026-12-27 (weekly maintenance run, scheduled task)
DONE:
- Health check: 152/152 tests passed before changes; 0 broken internal links across 86 indexable pages (+12 noindex embeds); sitemap in src/worker.js and public/sitemap.xml matched all pages; titles and descriptions unique.
- Fix: /gravel-calculators/french-drain-gravel-calculator/ worked example said 3.47 US tons, but the calculator shows 3.46 (66 × 105 ÷ 2,000 = 3.465). Text now states 3.465, shown as 3.46 US tons; new test.
- Pinterest: 5 new pins (numbers computed from app.js configs), all on pages not pinned before: picket-gap-per-8-ft-section (fence, fence picket spacing calculator), concrete-yard-coverage-by-thickness (concrete, concrete order quantity guide), deck-joist-lumber-by-deck-size (deck, deck joist calculator), french-drain-gravel-by-length (lawn, french drain gravel calculator, "french drain gravel calculator" 47 impr), paver-base-gravel-by-depth (pavers, paver base & sand guide). 41 pins total.
- Ranking work (rotation): no GSC export newer than 2026-11-29 was available, and the 11-29 striking-distance pages were last touched 4 runs ago, so the two with the most impressions were improved again. Pages improved this run = /fence-calculators/fence-gate-calculator/ (263 impr, pos 21.9) and /guides/paver-calculation/ (300 impr, pos 27.0).
  - Fence gate calculator: new title "Fence Gate Calculator: How Many Pickets Does a Gate Need?" and meta with the 4 x 6 ft example (og/twitter too); pickets-by-gate-width table (3–8 ft, 1x6 and 1x4 pickets); double gate example (10 ft = two 5 ft leaves: 22 pickets / 26 to order; 12 ft: 26 / 30); FAQs for a 3 ft gate, a 10 ft double gate and 1x4 pickets on a 4 ft gate; link to the picket spacing calculator. Links to it added from fence post spacing calculator, fence material calculator and fence post spacing guide.
  - Paver calculation guide: new title "How Many Pavers Do I Need? Charts for Patios and Walkways" and meta with the 10x10 example (H1 and Article headline unchanged); pavers-by-patio-size table (10x10 to 20x20 ft, 4x8/6x6/12x12/16x16/12x24 in); walkway table (3x10 to 4x50 ft); FAQs for 16x16 pavers on a 10x10 patio (GSC query), 12x12 on a 12x12 and a 3x25 walkway (GSC query); related links to paver base & sand, polymeric sand, edge restraint and permeable paver calculators. Links to it added from paver base & sand calculator and concrete patio calculator.
  - 4 new tests cover every new figure, the new links and the french drain fix (157 total).
- Embeddable widget: topsoil calculator added (13 embeds), height measured with scripts/embed/measure.js.

PENDING:
- A fresh GSC export (last 3 months, Pages + Queries) is still needed: compare the five quick-answer batches (2026-11-29, 12-06, 12-13, 12-20, 12-27) and the new pages against the 2026-11-29 numbers, and pick the next striking-distance pages from it.
- Without an export, next runs (not improved in the last 3 runs): grass seed calc (178 / 23.1), fence post spacing guide (144 / 13.7), fence panel calc (66 / 18.1); then high-volume pages at 40–65 or one new demand page (gate cost, sandbag or road base calculator).
- Embeds still to add when useful: driveway gravel, paver base & sand.

## Pinterest auto-publishing (added 2026-11-15)
- Pins are defined in `scripts/pinterest/pins.json` (boards + pins). `python3 scripts/pinterest/build.py` renders `public/assets/pins/<id>.png` (1000x1500) and writes one RSS 2.0 feed per board at `public/pins/<board>.xml`.
- Pinterest business account auto-publishes new feed items to the matching board within ~24 h (oldest first). Feeds must only link to yardcompute.com (claimed domain).
- Feed URLs to connect in Pinterest (Settings -> Bulk create Pins / Claimed accounts -> Auto-publish -> Connect RSS feed), one per board:
  fence -> https://yardcompute.com/pins/fence.xml (Fence Building Tips & Calculators)
  deck -> https://yardcompute.com/pins/deck.xml (Deck Building Planning)
  concrete -> https://yardcompute.com/pins/concrete.xml (Concrete Projects & Calculators)
  pavers -> https://yardcompute.com/pins/pavers.xml (Paver Patio & Walkway Ideas)
  lawn -> https://yardcompute.com/pins/lawn.xml (Lawn, Garden & Landscaping)
- Pinterest site verification: DONE 2026-11-15 (tag in public/index.html <head>, PR #42; Pinterest shows yardcompute.com as verified). Do not remove the p:domain_verify tag.
- Rules for new pins: numbers computed from the calculator configs in public/assets/app.js (never typed by hand); link to an existing page; max 6 rows; one new image per pin (never re-pin the same image); give each pin today's date.
- scripts/pinterest-feeds.test.js checks images, links and feed entries.

## IndexNow (added 2026-11-15)
- Key file: public/fd7c4cd7e5dd768753241c24c7c2a142.txt (do not delete or rename).
- The deploy workflow's last step runs scripts/indexnow-submit.js and submits pages changed by each push to api.indexnow.org (Bing, Yandex, Seznam, Naver...). Google does not use IndexNow.
- Manual full submission: Actions -> "Deploy YardCompute to Cloudflare" -> Run workflow with "indexnow_all" ticked.

## Weekly maintenance routine (owner approved 2026-11-15: merge without asking if all checks pass)
1. Pull main, run `npm test`, run the link/SEO audit; fix anything broken first.
2. Add 5 new pins (spread across boards, prefer pages with GSC impressions) -> build.py -> tests.
3. Ranking work first (owner, 2026-11-29): improve the 2 best striking-distance pages from the status doc (quick answer, real GSC queries, internal links, tests) before any new page. New pages only for proven demand (gate cost calculator, sandbag calculator, road base calculator). New calculators need config + page + sitemap entry in src/worker.js + example tests.
4. Never: fake authors/reviews, mass thin pages, Reddit or other posting as the owner, changes to Cloudflare/GSC settings, deleting pages without a redirect.
5. Open a PR, wait for checks, squash-merge, confirm the deploy workflow succeeded, spot-check one live page.
6. Append a dated entry to this change log (DONE / PENDING).

### Competitor findings and roadmap (research 2026-11-15, owner approved "do what is best")
Top results for our main queries are held by high-authority calculator sites (inchcalculator.com, omnicalculator.com, calculatorsoup.com, gigacalculator.com), home-services publishers (angi.com, homeadvisor.com, homedit.com) and retailers with calculators (eartheasy.com, hooverfence.com). There is also a flood of new AI-built calculator sites on *.pages.dev with near-identical pages and ads. We cannot out-authority the big sites soon; we win by being clearly more useful on specific questions and by earning links.
Features competitors have that we lack (build in this order, one per weekly run, with tests):
1. Quick-answer box at the top of high-impression pages: one sentence with a concrete example and its number (e.g. "A 10 x 10 ft area at 2 in deep needs about X cubic yards"), computed from the calculator.
2. Optional price input -> cost estimate (price per ton / cubic yard / bag / board / sq ft) on gravel, river rock, mulch, topsoil, concrete (bag + yard), pavers, deck boards, fence pickets. Only pea gravel cost has one today. Never show made-up market prices; the user enters their own price.
3. Grass seed: grass-type presets (rate per 1,000 sq ft for new lawn vs overseeding) taken from cited university extension sources, plus a new-lawn / overseeding toggle. Cite sources on the page.
4. Area shapes (rectangle, circle, triangle) for area-based calculators (gravel, mulch, topsoil, sod, grass seed, pavers, concrete slab).
5. Material/density presets (pea gravel, crushed stone, river rock, sand, topsoil) with the density shown and editable.
6. Embeddable widget (see next section) — competitors such as gigacalculator, miniwebtool and inchcalculator offer "embed this calculator".
7. Printable one-page charts (fence posts, pavers per 100 sq ft, concrete bags) as HTML pages with print CSS.
8. Long-tail answer pages only where GSC shows demand (e.g. "how many 16x16 pavers for a 10x10 patio"): one strong page per cluster, never many thin variants.
Do not copy competitor text, invent credentials or "reviewed by P.E." bylines, or add fake ratings.

### Approved next project (owner said yes on 2026-11-15) — STARTED 2026-11-30 (8 calculators live, see change log)
Embeddable calculator widget for organic backlinks. Build it across the next weekly runs, one calculator at a time, starting with the most visited ones (fence post spacing, grass seed, paver, concrete bag, gravel):
- A lightweight embed page per calculator (e.g. /embed/<calculator>/) that reuses app.js configs, has no site header/footer, is noindex, and shows a visible "Powered by YardCompute" link back to the full calculator page.
- An "Embed this calculator" box on the calculator page with a copy-paste <iframe> snippet.
- Never hide links, never add keyword-stuffed or hidden anchor text, never require the link to use specific keywords.
- Add tests that every embed page loads its config and contains the attribution link.

## Change log — 2026-12-27 evening (owner chat session, not a weekly run)
New GSC export (3 months to ~Dec 25) is summarized in the Project doc claude/yardcompute-status.md: 7 clicks, 8,111 impressions, 99 queries in the top 10 (was 24 on 11-29). Owner decided: no AdSense application yet; keep improving the site.
DONE (ranking work brought forward from the 2027-01-03 run):
- /home-calculators/tile-calculator/ (118 impr / pos 15.0; "tile calculator" 41 / 15.4): new title "Tile Calculator: How Many Tiles Do I Need? (Sq Ft and Boxes)", meta, quick answer, tiles-per-100-sq-ft chart (8 sizes), common room sizes table, tile square footage how-to, large-format/diagonal example, 3 FAQs, more related links; new inbound links from drywall and paint calculators.
- /concrete-calculators/driveway-area-calculator/ (113 / 15.3): shorter title "Driveway Area Calculator: Square Feet and Square Yards", quick answer; new inbound links from the driveway gravel guide, concrete driveway guide and paver calculator.
- Tests for every new figure (166 tests).
ROTATION: tile calc + driveway area calc count as improved on 2026-12-27. The 2027-01-03 run should take fence panel calc (151 / 15.7) and grass seed calc (269 / 28.0), then gravel calc (53 / 18.3) and the fence post spacing guide/calculator cannibalization fix.
Outreach: owner connected Gmail (yardcompute@gmail.com) and asked Claude to send outreach emails; a separate daily scheduled task handles it (see Project doc claude/yardcompute-outreach.md).

## Current site scale
- About 50 calculators.
- 7 categories.
- 20 guides (86 pages in the sitemap as of 2026-11-29; 52 calculators).
- Key routes include home, about, contact, privacy-policy, terms, disclaimer, calculator category hubs, calculator pages, and guides.
- Technical SEO has generally been audited as good: canonicals, titles/descriptions, schema, sitemap/robots, and noindex issues were checked.
- Site-wide OG/social image injection exists in src/worker.js.
- www.yardcompute.com redirects 301 to yardcompute.com.

## Completed SEO/content work
- Homepage “Most Popular Calculators” section added.
- Homepage trust/explanation section added.
- Grass Seed Calculator optimized.
- Driveway Gravel Calculator optimized.
- Deck Board Calculator optimized.
- Wall Framing Calculator optimized.
- Fence Post Concrete Calculator optimized for “how much concrete do I need to set a fence post?”
- Post Hole Concrete Calculator optimized for “concrete calculator for post holes”.
- Deck Board Spacing Calculator optimized for “distance between deck boards”.
- Fence Post Spacing Calculator optimized for “fence post distance”.
- French Drain Gravel Calculator optimized.
- Fence-post concrete guide optimized for “how much concrete to set a fence post”.
- Driveway gravel guide optimized for driveway gravel query cluster.
- Category hub internal links added for important calculators.
- About page strengthened with honest methodology/trust language and AI-assisted drafting disclosure.
- OG image created at public/assets/og-image.svg.
- Metric conversions are supported in app.js.

## Known important SEO signals
Recent settled GSC data (2026-09-07 to 2026-10-04) showed:
- grass seed calculator: about position 4, 1 impression in latest query/page slice.
- deck board calculator had previously reached around position 10.
- wall framing calculator had previously reached around position 11.
- driveway gravel terms were mostly positions 50–90s.
- concrete post-hole terms appeared around positions 34–80s.
- French drain gravel around position 62.
- fence post distance around position 73.
- deck board distance around position 93.
These are opportunity signals, not guarantees. New edits need time before judging.

## Sitemap/indexing history
- Sitemap previously reached 78 URLs after calculator expansion.
- GSC showed most sitemap URLs indexed, with some discovered/not-indexed or processing.
- Do not assume “processing” means broken.
- Check GSC before taking indexing actions.
- Avoid wasting quota with repeated requests.

## Branding/logo status
- User has a preferred newer V3 logo concept: leaf-shaped calculator icon, green Yard, navy Compute, clean horizontal layout.
- User has a package intended to contain SVG/PNG logo, transparent logo, icon, favicon sizes, social share image, and metadata cleanup.
- The package was not yet implemented because the user had not uploaded the actual ZIP/package in the usable project context.
- A Claude Artifact URL was supplied previously but could not be directly downloaded/used as a ZIP.
- Treat logo implementation as PENDING until the actual package is available and user asks to implement.
- Do not replace the logo based only on a remembered image.

## Technical assets already changed
- src/worker.js: www→apex 301 redirect and OG/social image tags.
- public/assets/og-image.svg created.
- public/assets/app.js: calculator framework + metric conversion support.
- Multiple calculator and guide HTML files have been updated for SEO and internal linking.
- Do not overwrite calculator pages wholesale without first fetching the current file and preserving existing functionality.

## Calculator QA rules
Every calculator change should be checked for:
- Inputs and labels match formula variables.
- Defaults are useful, not blank unless blank is intentional.
- Reset returns to expected defaults.
- Units and metric conversion work.
- Results are numerically correct.
- Edge cases do not produce NaN/Infinity.
- Example on page matches calculator result.
- Related links are valid.
- No duplicate UI blocks.
- Mobile layout remains usable.
- No orphan calculator.
- Live deployment is verified after significant changes.

## SEO operating rules
- Prefer improving existing pages with real GSC demand before creating unnecessary new pages.
- Use search-intent language naturally; do not keyword-stuff.
- Keep one clear primary intent per page.
- Build topic clusters: category → calculator → guide → related calculator.
- Avoid cannibalization; scan before creating overlapping pages.
- Keep titles/meta concise and descriptive.
- Preserve canonicals and schema.
- Do not create thin AI mass content.
- Do not copy competitor wording.
- Content should be useful even without ads.
- Never make fake expertise, fake reviews, fake testimonials, fake authors, fake business claims, or fabricated citations.
- Never promise rankings or indexing.

## Safety / approval policy for future AI agent
LOW-RISK actions can be automated:
- read repo/GSC data
- audit links/metadata/sitemap
- generate reports
- identify SEO opportunities
- run tests
- prepare proposed edits
- monitor deployments

HIGH-RISK actions should require explicit user approval unless a future trusted automation policy is deliberately enabled:
- DNS changes
- Cloudflare security changes
- deleting files/pages
- major site-wide rewrites
- publishing large batches of content
- production deployment when tests fail
- account/credential changes
- external submissions that could consume quotas or create irreversible effects.

## Current roadmap state
DONE:
- Core site launched.
- Calculator expansion to about 50 calculators.
- Category structure.
- Guides collection.
- Technical SEO foundations.
- GA4.
- Sitemap/robots/canonical/schema foundation.
- Internal linking audit/fixes.
- Major GSC opportunity optimizations.
- Homepage trust/popular calculator improvements.
- OG image and www redirect.
- Basic technical/security review.

PENDING / CONTINUE:
1. Let recent SEO edits crawl and accumulate enough GSC data.
2. Continue targeted GSC-based optimization, not random edits.
3. Audit sitemap vs actual public pages when useful.
4. Audit orphan/internal-link opportunities when useful.
5. Continue calculator regression testing after meaningful code changes.
6. Implement final logo package only after actual files are available and user asks.
7. Build the YardCompute AI Assistant/Agent around this master context.
8. Later expand SEO/content based on measured demand.
9. Later monetization readiness review; do not rush ads before site quality/trust is solid.

## Agent behavior
The future YardCompute AI Assistant must:
1. Load this file before planning work.
2. Treat this file as project memory, not as a license to make risky changes.
3. Before editing, inspect current repository state; never rely only on old assumptions.
4. Maintain a change log with DONE/PENDING/BLOCKED.
5. Preserve previous functionality.
6. Verify after changes.
7. Report exactly what changed, why, tests performed, and what remains.
8. Prefer one safe batch over many repetitive edits.
9. Ask the user only for actions requiring their account/approval.
10. Never silently change DNS, security, credentials, or destructive settings.


## Future strategic roadmap
### Phase A — Foundation (DONE)
- Site architecture, calculators, categories, guides, legal/trust pages.
- Technical SEO, sitemap, robots, canonicals, schema, GA4.
- Cloudflare/Git deployment.
- Internal-link and calculator QA foundation.

### Phase B — Early SEO traction (IN PROGRESS)
- Let Google crawl recent changes before judging them.
- Monitor impressions, clicks, queries, positions, and indexing status.
- Strengthen pages already showing real search demand.
- Build topic clusters around calculator families that begin gaining traction.
- Fix indexing/orphan/technical issues only when evidence shows a problem.

### Phase C — Topic authority (NEXT)
- Expand only into calculator topics supported by search demand, SERP gaps, and a sensible cluster.
- Build high-quality guides answering real pre-calculation questions.
- Add useful calculator features only when they solve real user problems: package counts, waste, truckloads, multiple sections, supplier density/yield assumptions.
- Improve trust and source/assumption transparency.
- Strengthen category hubs and related-tool pathways.

### Phase D — Product differentiation
Potential differentiators to evaluate from actual user demand:
- Better project-specific calculators instead of generic copies.
- Clear assumptions and worked examples.
- Multi-section project inputs where useful.
- Material-ordering outputs such as bags, cubic yards, tons, and loads where appropriate.
- Practical “what to buy” guidance.
- Better internal project journeys: measure → calculate → order → read guide.
- Optional cost inputs only where they add real value.
- Saved/project features only if they justify their complexity.

### Phase E — Monetization readiness
Before ads/monetization:
- Strong trust pages and transparent methodology.
- No thin or duplicate AI content.
- Good UX/mobile performance.
- Useful original content.
- No deceptive ad placement or misleading claims.
- Recheck current Google monetization policies at implementation time.

### Phase F — Scale
- Expand into adjacent high-value home/yard calculator clusters.
- Consider tools, comparisons, downloadable project summaries, or other product features only after demand is demonstrated.
- Prune or merge pages that do not add distinct value.

## Competitor intelligence and market watch
Primary competitor watchlist:
1. YardCompass — https://yard-compass.com/
2. BackyardCalc — https://backyardcalc.com/
3. YardTally — https://yardtally.net/
4. ProjectCalc — https://projectcalc.app/

Secondary discovery list:
- YardFigure
- CalcurHome
- ProjectMeter
- ProjectMetrica
- Yard & Board
- BackyardCalcs
- Handy Tool Lab
- Other relevant SERP competitors discovered during research.

Track competitors for:
- calculator count and new categories
- new or updated guides
- high-level page-intent/title patterns
- UX features
- Imperial/metric support
- material/package outputs
- cost/pricing features
- source/assumption transparency
- internal linking and category architecture
- SERP/content patterns
- meaningful differentiation.

Competitor sites are intelligence sources, never templates. Never copy their wording, content, branding, layout, or distinctive feature implementation.

## Market-driven decision rule
When a competitor adds or changes a feature/topic:
1. Detect the change.
2. Check whether search demand and SERP evidence support it.
3. Check YardCompute GSC/GA4/site data for related demand or gaps.
4. Check for overlap/cannibalization with existing YardCompute pages.
5. Estimate whether YardCompute can offer a genuinely useful differentiated version.
6. Recommend a priority: NOW / SOON / LATER / IGNORE.
7. Only then propose implementation, with normal QA and approval gates.

A competitor change alone is never sufficient reason to build something.

## Weekly strategic cycle
A future scheduled YardCompute agent/report should cover:
1. GSC performance changes.
2. New query opportunities.
3. Pages gaining or losing impressions/clicks.
4. Indexing and technical warnings.
5. Calculator QA results.
6. Internal-link opportunities.
7. Competitor changes.
8. New market/search trends.
9. Prioritized next actions: NOW / SOON / LATER / IGNORE.
10. A short explanation of why each recommendation matters.

## Future agent decision model
Before major SEO/content/product work, the agent should combine:
- YardCompute GSC and GA4 evidence.
- Current site/repository state.
- Search demand and SERP evidence.
- Fresh competitor intelligence when practical.
- Existing topic coverage and cannibalization risk.
- Expected user value and implementation cost.

The agent should prefer evidence-backed improvements to pages already showing traction over speculative mass expansion.

## Professional change gate — required before ANY new feature, content, SEO change, or site-wide change
The YardCompute AI Assistant must not evaluate a proposed change only by market opportunity. Before recommending or implementing anything new, it must run a professional multi-gate review:

1. **Google Search and monetization policy safety**
   - Check current official Google policies relevant to the proposed change, especially Search Essentials/spam policies and AdSense/Publisher policies when monetization could be affected.
   - Never assume an old policy or remembered rule is still current; verify current official documentation when the task materially touches policy, ads, content quality, structured data, links, or search manipulation.
   - Avoid scaled low-value content, duplicate/near-duplicate pages, keyword stuffing, misleading claims, doorway-style pages, deceptive UX, fake expertise/reviews/testimonials, copied competitor content, hidden text, manipulative links, or content created primarily to manipulate rankings.
   - Do not add anything merely to “look SEO optimized” if it reduces user value.
   - Monetization approval must never be promised; the goal is to keep the site professionally prepared and avoid preventable policy problems.

2. **User value and UX**
   - Ask whether the change genuinely helps a homeowner/DIYer/contractor.
   - Check mobile usability, accessibility, clarity, navigation, page speed/performance impact, and whether the feature adds unnecessary complexity.
   - Prefer simple, useful interfaces over feature bloat.

3. **Technical quality**
   - Check architecture, maintainability, security, performance, responsive behavior, browser compatibility, error handling, and regression risk.
   - Preserve existing formulas, calculator defaults, reset behavior, units, schema, canonicals, sitemap, robots, analytics, and internal links unless there is a justified reason to change them.

4. **SEO and information architecture**
   - Check search intent, existing GSC demand, indexing status, cannibalization risk, internal-link placement, canonical/indexation implications, and whether a new URL is actually necessary.
   - Prefer improving an existing page when it can satisfy the intent well.
   - Do not create pages solely because a keyword exists.

5. **Trust, legal, and transparency**
   - Do not invent authors, credentials, sources, reviews, business details, pricing, or claims.
   - Clearly label assumptions, estimates, formulas, material densities/yields, and limitations where relevant.
   - Check privacy, disclosures, copyright/trademark risk, and any user-data implications for new features.
   - Recheck relevant legal/platform requirements when a change introduces data collection, accounts, payments, advertising, downloads, or third-party integrations.

6. **Market and competitor intelligence**
   - Compare against relevant competitors and current SERP patterns when useful, but treat competitors as signals, never templates.
   - A competitor feature alone is not a reason to build the same feature.

7. **Monetization readiness**
   - Consider whether the change helps or harms future AdSense/display-ad readiness.
   - Avoid intrusive layouts, misleading ad-like UI, thin pages, excessive boilerplate, or content that provides little independent value.
   - Recheck current Google monetization policies at implementation time.

### Required decision format
For significant changes, the agent should record:
- **Opportunity:** what problem/demand justifies the change.
- **Policy check:** relevant current Google policy guidance and risk level.
- **User value:** why users benefit.
- **Technical impact:** complexity/performance/security/regression risk.
- **SEO impact:** demand, intent, indexation, cannibalization, internal linking.
- **Trust/legal impact:** transparency, privacy, copyright/trademark, claims.
- **Market signal:** what competitors/SERP are doing and why it does or does not matter.
- **Decision:** NOW / SOON / LATER / IGNORE.
- **Verification:** tests/checks required before and after release.

### Priority rule
If market opportunity conflicts with Google policy, user value, trust, or technical quality, **do not ship the change just for growth**. Prefer the safer, more useful option or defer it.

### Professional baseline for a growing site
For any meaningful new site capability, also consider as applicable:
- accessibility and keyboard usability
- mobile/responsive layout
- Core Web Vitals/performance
- security and abuse prevention
- privacy/data minimization
- analytics measurement without unnecessary tracking
- structured data correctness
- canonical/indexing behavior
- sitemap/robots implications
- internal linking/navigation
- error/empty states
- browser compatibility
- backup/rollback path
- content freshness/maintenance burden
- copyright/trademark considerations
- cookie/consent requirements where legally or technically relevant
- future monetization/ad placement implications
- operational monitoring and QA.

The assistant should behave like a professional product + SEO + technical reviewer, not like a keyword generator or competitor copier.


## Next-level professional site requirements
These are standing requirements for future planning, not a request to implement everything immediately.

### 1. Revenue strategy must be broader than AdSense
- Treat AdSense as one possible revenue stream, not the only goal.
- Evaluate future options such as relevant affiliate relationships, sponsored placements only when appropriate, useful premium/project features, downloadable project summaries, and other genuinely valuable services/products.
- Any monetization must be transparent, non-deceptive, user-first, and reviewed against current platform policies and applicable disclosure requirements.
- Never design content primarily to manufacture ad impressions.

### 2. AdSense readiness checklist
Before any future AdSense application, perform a dedicated pre-application audit covering:
- original/useful content and sufficient substance
- clear navigation and complete site
- About, Contact, Privacy Policy, Terms, Disclaimer and other relevant disclosures
- no deceptive navigation or ad-like UI
- no invalid-click/traffic-generation practices
- no policy-prohibited or problematic content
- mobile usability and page experience
- site ownership/access and ad-code implementation requirements
- privacy/consent requirements applicable to the site's visitors and advertising setup
- broken links, empty pages, placeholder content, indexing anomalies, and obvious quality issues.
Never promise approval.

### 3. Search-quality/content governance
- Every new page must have a real user purpose and meaningful differentiation.
- Avoid programmatic pages that differ only by keyword/location wording unless the page has genuine unique value.
- Avoid publishing large batches simply because competitors have more pages.
- Prefer depth, accuracy, examples, assumptions, original calculations/tools, and practical usefulness.
- When AI assistance is used, maintain human review, fact checking, editing, and useful original value; never use AI as a reason to mass-publish thin content.
- Where authorship is appropriate, use truthful authorship/bylines only; never fabricate experts or credentials.
- Keep a content refresh schedule for pages whose formulas, standards, prices, or assumptions can change.

### 4. Calculator/product quality
- Treat calculators as products, not just SEO pages.
- Maintain formula test cases and expected outputs for important calculators.
- Add unit conversion, package/yield assumptions, waste handling, multi-section inputs, and ordering outputs only where useful.
- Clearly distinguish estimates from exact measurements and code/engineering requirements.
- For construction/safety-sensitive calculations, include appropriate limitations and encourage checking local code/manufacturer instructions where relevant.
- Consider a visible “How this calculation works” area and transparent assumptions on important tools.

### 5. Performance and Core Web Vitals
- Monitor mobile performance and Core Web Vitals.
- Keep JavaScript, CSS, images, fonts, third-party scripts, and analytics as lean as practical.
- Avoid adding libraries/widgets merely for appearance.
- Test significant UI changes on mobile and desktop.
- Watch LCP, INP, CLS, page weight, and unnecessary network requests.

### 6. Accessibility
- Use semantic HTML, logical heading hierarchy, labels, keyboard navigation, visible focus states, sufficient contrast, meaningful button names, accessible form errors, and usable calculator controls.
- Do not rely on color alone to communicate important information.
- Treat accessibility as both a quality and usability requirement, not merely an SEO tactic.

### 7. Security and resilience
- Keep dependencies and build tooling reasonably current.
- Minimize third-party scripts and permissions.
- Never expose secrets/API keys in client-side code or repository files.
- Review Cloudflare security settings before changing them.
- Maintain a rollback path and verify production after deployment.
- Monitor broken deployments, unexpected redirects, malware/security warnings, and important uptime issues.
- Prefer least-privilege access for integrations.

### 8. Privacy and data minimization
- Do not collect personal data unless a real feature requires it.
- If forms, accounts, saved projects, payments, comments, uploads, or personalization are added, perform a privacy/legal review before implementation.
- Update privacy disclosures when data practices change.
- Evaluate consent/cookie requirements based on actual technologies, jurisdictions, and monetization setup rather than adding unnecessary consent tooling.

### 9. Measurement and business intelligence
Maintain useful measurement without excessive tracking:
- GSC for queries, pages, impressions, clicks, CTR, positions and indexing.
- GA4 for useful behavioral/conversion events.
- Define meaningful product events such as calculator use, result completion, related-tool clicks, guide engagement, and outbound monetization clicks where appropriate.
- Use data to improve the product, not to justify manipulative SEO.
- Build a simple weekly/monthly KPI view: organic clicks, impressions, CTR, ranking distribution, calculator usage, returning users where meaningful, and revenue once monetized.

### 10. Information architecture and growth
- Keep a clear hierarchy: category → calculator → guide → related tools.
- Ensure important calculators are reachable through navigation/internal links and are not orphaned.
- Use breadcrumbs and structured data only when accurate.
- Consolidate overlapping pages when they do not serve distinct intents.
- Create new categories only when the topic cluster is substantial enough to justify them.
- Periodically identify pages with low value, duplication, or no demand and decide whether to improve, consolidate, or retire them carefully.

### 11. Brand and trust
- Keep YardCompute visually consistent and professional.
- Use truthful company/site descriptions and contact information; never invent business credentials.
- Maintain a clear methodology/About explanation.
- Consider a transparent editorial/calculation methodology page when the site has enough content to justify it.
- Keep branding independent from competitors and periodically review trademark/copyright risks before major brand expansion.

### 12. Monetization UX
When ads are eventually introduced:
- Preserve calculator usability as the top priority.
- Never place ads where they can be mistaken for calculator controls, navigation, downloads, or results.
- Avoid intrusive popups/popunders and deceptive placements.
- Avoid excessive ad density that harms page experience.
- Review ad placement against the current Google Publisher Policies before launch and after major layout changes.

### 13. Professional release gate
For significant releases, the assistant should check:
- policy/monetization safety
- user value and UX
- accessibility
- performance/Core Web Vitals impact
- security/privacy impact
- SEO/indexing/canonical/schema/internal-link impact
- analytics impact
- content/trust/legal impact
- competitor/market signal
- regression tests
- production verification
- rollback plan.

Only after these checks should a change be classified NOW and implemented.

### 14. Strategic principle
The target is not “more pages” or “more keywords.” The target is a **useful, trusted, fast, accessible, technically reliable home-and-yard planning product** that can earn from search traffic and other legitimate revenue streams over time.

The assistant should continuously ask:
**Will this make YardCompute better for users, safer for Google/search, stronger as a product, and more capable of earning?**
If the answer is not convincingly yes, defer or reject the change.
