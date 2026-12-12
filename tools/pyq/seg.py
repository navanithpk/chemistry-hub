"""Find the question starts on a two-column exam page from the pixels alone."""
from pathlib import Path

import cv2
import numpy as np
import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent.parent
SOURCE = ROOT / "library" / "pyq-official"
# booklet -> number of questions (2015-16: 20 + 50 + 75; 2017 on: 20 + 40 + 60)
PAPERS = {"2015-06": 145, "2015-12": 145, "2016-06": 145, "2016-12": 145, "2017-06": 120,
          "2017-12": 120, "2018-06": 120, "2018-12": 120, "2019-06": 120}

def load(doc, i):
    page = doc[i]
    g = np.array(page.render(scale=1600 / page.get_width()).to_pil().convert('L'))
    ink = cv2.adaptiveThreshold(g, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY_INV, 51, 18)
    # straighten: the angle that makes the row profile sharpest
    small = cv2.resize(ink, None, fx=0.4, fy=0.4, interpolation=cv2.INTER_AREA)
    h, w = small.shape

    def sharp(a):
        m = cv2.getRotationMatrix2D((w / 2, h / 2), a, 1)
        return np.var(cv2.warpAffine(small, m, (w, h)).sum(axis=1).astype(float))

    a = max(np.arange(-1.6, 1.61, 0.1), key=sharp)
    H, W = ink.shape
    m = cv2.getRotationMatrix2D((W / 2, H / 2), a, 1)
    ink = cv2.warpAffine(ink, m, (W, H), flags=cv2.INTER_NEAREST)
    g = cv2.warpAffine(g, m, (W, H), borderValue=255)
    ink[g > 190] = 0
    # drop specks
    n, lab, st, _ = cv2.connectedComponentsWithStats(ink, 8)
    keep = st[:, cv2.CC_STAT_AREA] >= 6
    keep[0] = False
    ink = (keep[lab] * 255).astype(np.uint8)
    return g, ink


def columns(ink):
    """The two text columns as (x0, x1, y0, y1)."""
    H, W = ink.shape
    body = ink[int(H * 0.04):int(H * 0.955)]
    # long rules would spoil the gutter search: remove vertical lines
    vlines = cv2.morphologyEx(body, cv2.MORPH_OPEN, np.ones((60, 1), np.uint8))
    prof = ((body > 0) & (vlines == 0)).sum(axis=0).astype(float)
    prof = np.convolve(prof, np.ones(15) / 15, mode='same')
    lo, hi = int(W * 0.38), int(W * 0.60)
    seg = prof[lo:hi]
    low = seg <= seg.min() + 2.5
    runs, start = [], None
    for k, v in enumerate(np.append(low, False)):
        if v and start is None:
            start = k
        elif not v and start is not None:
            runs.append((k - start, start))
            start = None
    # the widest clear strip separates the columns; numbers hanging beside it stay with the right column
    width, start = max(runs, key=lambda r: (r[0], -r[1]))
    gut = lo + start + width // 2
    return [(int(W * 0.035), gut, int(H * 0.04), int(H * 0.955)), (gut, int(W * 0.965), int(H * 0.04), int(H * 0.955))]
