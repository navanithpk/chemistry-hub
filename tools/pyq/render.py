"""Render every paper page straightened, plus its ink mask. Runs inside the work folder."""
from pathlib import Path

import cv2
import pypdfium2 as pdfium

from seg import PAPERS, SOURCE, load

for name in PAPERS:
    out = Path("ocr") / name
    out.mkdir(parents=True, exist_ok=True)
    doc = pdfium.PdfDocument(SOURCE / f"{name}-paper.pdf")
    for i in range(len(doc)):
        if (out / f"{i:02d}.png").exists():
            continue
        g, ink = load(doc, i)
        cv2.imwrite(str(out / f"{i:02d}.png"), g)
        cv2.imwrite(str(out / f"{i:02d}.ink.png"), ink)
    print(name, len(doc), "pages", flush=True)
