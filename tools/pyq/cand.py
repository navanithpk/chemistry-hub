"""Find question-number tokens from the pixels, and put them on sheets for OCR.

Writes ocr/<paper>/cand.json and num/<paper>_<k>.png
"""
import json
from pathlib import Path

import cv2
import numpy as np

from seg import PAPERS, columns



def bands(part):
    rows = (part > 0).sum(axis=1)
    out, start = [], None
    for y, v in enumerate(np.append(rows, 0)):
        if v > 1 and start is None:
            start = y
        elif v <= 1 and start is not None:
            if y - start >= 9:
                out.append((start, y))
            start = None
    return out


def first_token(part, y0, y1):
    """Bounding box (x0, x1, top, bottom) of the leftmost word of a text line."""
    sub = part[y0:min(y1, y0 + 46)]
    n, _, st, _ = cv2.connectedComponentsWithStats(sub, 8)
    comps = sorted([tuple(s) for s in st[1:] if s[4] >= 8 and s[3] >= 3], key=lambda s: s[0])
    big = [s for s in comps if s[4] >= 30 and 12 <= s[3] <= 40]
    if not big:
        return None
    x0 = big[0][0]
    x1, top, bot, gap = x0, 10 ** 6, 0, None
    for s in comps:
        if s[0] < x0 - 2:
            continue
        if s[0] - x1 > 8:
            gap = s[0] - x1
            break
        x1 = max(x1, s[0] + s[2])
        top, bot = min(top, s[1]), max(bot, s[1] + s[3])
    return (x0, x1, top + y0, bot + y0, gap)


def main():
    Path('num').mkdir(exist_ok=True)
    for name in PAPERS:
        root = Path('ocr') / name
        cands, crops, cols = [], [], []
        for f in sorted(root.glob('*.ink.png')):
            pg = int(f.name[:2])
            if pg == 0:
                continue
            ink = cv2.imread(str(f), 0)
            gray = cv2.GaussianBlur(255 - ink, (3, 3), 0)
            for c, (x0, x1, y0, y1) in enumerate(columns(ink)):
                part = ink[y0:y1, x0:x1].copy()
                part[cv2.morphologyEx(part, cv2.MORPH_OPEN, np.ones((45, 1), np.uint8)) > 0] = 0
                part[cv2.morphologyEx(part, cv2.MORPH_OPEN, np.ones((1, 120), np.uint8)) > 0] = 0
                cols.append([pg, c, int(x0), int(x1), int(y0), int(y1)])
                toks = []
                for b0, b1 in bands(part):
                    t = first_token(part, b0, b1)
                    if t:
                        toks.append((b0, t))
                # number-like: short word followed by a clear gap (or standing alone)
                num = [(b0, t) for b0, t in toks if t[1] - t[0] <= 90 and (t[4] is None or t[4] >= 9) and t[0] < (x1 - x0) * 0.25]
                if not num:
                    continue
                xs = sorted(t[0] for _, t in num)
                # the number margin is the leftmost cluster of such words
                margin = next((x for x in xs if sum(abs(x - z) <= 14 for z in xs) >= 2), xs[0])
                for b0, t in num:
                    if abs(t[0] - margin) <= 20:
                        cands.append([pg, c, int(b0 + y0), int(t[0] + x0)])
                        crops.append(gray[max(t[2] + y0 - 5, 0):t[3] + y0 + 5, max(t[0] + x0 - 5, 0):t[1] + x0 + 5])
        label = np.full((70, 250), 255, np.uint8)
        cv2.putText(label, 'Number', (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 1.4, 0, 3)
        for k in range(0, len(crops), 30):
            rows = []
            for cr in crops[k:k + 30]:
                h, w = cr.shape
                s = min(56 / h, 3.0)
                cr = cv2.resize(cr, (max(int(w * s), 1), max(int(h * s), 1)), interpolation=cv2.INTER_CUBIC)
                row = np.full((110, 620), 255, np.uint8)
                row[20:90, :250] = label
                w2 = min(cr.shape[1], 340)
                row[28:28 + cr.shape[0], 265:265 + w2] = cr[:, :w2]
                rows.append(row)
            cv2.imwrite(f'num/{name}_{k // 30:02d}.png', np.vstack(rows))
        (root / 'cand.json').write_text(json.dumps({'cands': cands, 'cols': cols}), encoding='utf-8')
        print(name, len(cands))


main()
