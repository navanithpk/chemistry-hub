"""Render the book pages used by lesson readings into images for the in-app reader.

Reads assets/library.js (through node), and for every reading whose book has
have: true and pages: [from, to], renders those printed pages from library/<file>
into library/pages/<book>/<printed page>.webp. Pages that already exist are skipped.

Usage:  python chemistry-hub/tools/render_pages.py
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image, ImageOps

# DjVu books are rendered with DjVuLibre's ddjvu (no conversion to PDF needed).
DDJVU = Path(r"C:/Program Files (x86)/DjVuLibre/ddjvu.exe")
DJVU_WIDTH = 1500  # pixels, about the same as a PDF page rendered at scale 2.2


def open_book(path):
    """Return a function: 0-based page index -> RGB image."""
    if path.suffix.lower() in (".djvu", ".djv"):
        def page(i):
            with tempfile.TemporaryDirectory() as tmp:
                ppm = Path(tmp) / "page.ppm"
                subprocess.run([str(DDJVU), "-format=ppm", f"-page={i + 1}", f"-size={DJVU_WIDTH}x{DJVU_WIDTH * 2}", str(path), str(ppm)], check=True)
                with Image.open(ppm) as im:
                    return im.convert("RGB")
        return page
    pdf = pdfium.PdfDocument(str(path))
    return lambda i: pdf[i].render(scale=2.2).to_pil().convert("RGB")

ROOT = Path(__file__).resolve().parent.parent
LIB_JS = ROOT / "assets" / "library.js"

dump = subprocess.run(
    ["node", "-e", "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.LIBRARY))", str(LIB_JS)],
    capture_output=True, text=True, encoding="utf-8", check=True,
).stdout
lib = json.loads(dump)

wanted = {}  # book -> set of printed pages
for lesson in lib["readings"].values():
    for items in lesson.values():
        for r in items:
            b = lib["books"].get(r.get("book", ""))
            if b and b.get("have") and r.get("pages"):
                a, z = r["pages"]
                wanted.setdefault(r["book"], set()).update(range(a, z + 1))

for key, pages in wanted.items():
    b = lib["books"][key]
    page_image = open_book(ROOT / "library" / b["file"])
    out = ROOT / "library" / "pages" / key
    out.mkdir(parents=True, exist_ok=True)
    made = 0
    for p in sorted(pages):
        dest = out / f"{p}.webp"
        if dest.exists():
            continue
        off = b.get("offset", 0)
        for start, o in b.get("offsets", []):
            if p >= start:
                off = o
        img = page_image(p + off - 1)
        box = ImageOps.invert(img.convert("L")).point(lambda v: 255 if v > 40 else 0).getbbox()
        if box:  # trim the white margins, keep a little padding
            pad = 36
            img = img.crop((max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, img.width), min(box[3] + pad, img.height)))
        img.save(dest, quality=82)
        made += 1
    print(f"{key}: {made} new page(s), {len(pages)} total")
sys.exit(0)
