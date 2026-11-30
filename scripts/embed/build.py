"""Build embeddable calculator pages and the "Embed this calculator" box.

Usage (from the repo root):  python3 scripts/embed/build.py
- Reads scripts/embed/embeds.json: {calculator key: {"path": full calculator page path, "height": iframe px}}.
- Writes public/embed/<key>/index.html: a bare calculator (no site header/footer), noindex,
  no analytics, with a visible "Free calculator by YardCompute" link back to the full page.
- Inserts or refreshes the embed box on the full calculator page, between
  <!--embed-box--> and <!--/embed-box--> markers, just before the disclaimer.
- The worker (src/worker.js) allows framing only for /embed/ paths.
To add a calculator: add it to embeds.json, run this script, measure the height
(scripts/embed/measure.js), run it again, then run the tests.
"""
import html, json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = "https://yardcompute.com"


def config_title(key):
    src = (ROOT / "public/assets/app.js").read_text(encoding="utf-8")
    m = re.search(r'"%s":\{title:"([^"]+)"' % re.escape(key), src)
    if not m:
        raise SystemExit(f"No config for {key} in app.js")
    return m.group(1)


def snippet(key, title, path, height):
    return (
        f'<iframe src="{SITE}/embed/{key}/" title="{title}" width="100%" height="{height}" '
        f'style="border:1px solid #dbe4e0;border-radius:12px;max-width:640px" loading="lazy"></iframe>\n'
        f'<p style="font-size:14px">{title} by <a href="{SITE}{path}">YardCompute</a></p>'
    )


def embed_page(key, title, path):
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>{title} (embed) | YardCompute</title><link rel="stylesheet" href="/assets/styles.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta property="og:image" content="{SITE}/assets/social-share-1200x630.png"></head><body class="embed-page" data-calc="{key}" data-embed="true"><main class="embed"><h1 id="calc-title">{title}</h1><p id="calc-desc" class="muted"></p><form id="calc-form"><div id="fields"></div><div class="actions"><button class="btn" type="submit">Calculate</button><button class="btn secondary" id="reset" type="button">Reset</button></div><p id="error" class="error" role="alert"></p></form><div id="results" aria-live="polite"><p class="muted">Enter your project measurements and select Calculate.</p></div><button class="btn secondary" id="copy" type="button">Copy Results</button><p class="embed-credit">Free calculator by <a href="{SITE}{path}" target="_blank" rel="noopener">YardCompute</a>. See the formula, examples and assumptions on the <a href="{SITE}{path}" target="_blank" rel="noopener">full {title}</a>.</p></main><script src="/assets/app.js"></script></body></html>
"""


def embed_box(key, title, path, height):
    code = html.escape(snippet(key, title, path, height))
    return (
        '<!--embed-box--><div class="embed-box" id="embed"><h2>Embed this calculator on your site</h2>'
        '<p>You are welcome to add this calculator to your website or blog for free. Copy the code below and paste it into an HTML or custom-code block. '
        'Please keep the credit line under the calculator so readers can find the full formula and examples.</p>'
        f'<textarea id="embed-code" readonly rows="5" aria-label="Embed code for the {title}">{code}</textarea>'
        '<button class="btn secondary" type="button" data-copy="embed-code">Copy embed code</button>'
        '<p class="notice">The embedded version shows only the calculator. It does not load analytics or set cookies.</p></div><!--/embed-box-->'
    )


def main():
    embeds = json.loads((ROOT / "scripts/embed/embeds.json").read_text(encoding="utf-8"))
    for key, info in embeds.items():
        title, path, height = config_title(key), info["path"], info["height"]
        page = ROOT / "public" / path.strip("/") / "index.html"
        if not page.exists():
            raise SystemExit(f"Missing calculator page {page}")
        out = ROOT / "public/embed" / key / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(embed_page(key, title, path), encoding="utf-8")
        s = page.read_text(encoding="utf-8")
        box = embed_box(key, title, path, height)
        if "<!--embed-box-->" in s:
            s = re.sub(r"<!--embed-box-->.*?<!--/embed-box-->", lambda m: box, s, flags=re.S)
        else:
            m = list(re.finditer(r'<p class="disclaimer"', s))
            if len(m) != 1:
                raise SystemExit(f"Expected one disclaimer in {page}")
            s = s[: m[0].start()] + box + s[m[0].start():]
        page.write_text(s, encoding="utf-8")
        print(f"embed {key} -> /embed/{key}/ (height {height})")


if __name__ == "__main__":
    main()
