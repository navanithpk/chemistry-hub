"""Crop each located question, attach the official key, and sort it by topic. Runs inside the work folder.

Writes library/mock/official/<id>.webp and library/mock/official.js
"""
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import cv2
import numpy as np
import pypdfium2 as pdfium
from PIL import Image

from seg import PAPERS, SOURCE, ROOT

MOCK = ROOT / "library" / "mock"
OUT = MOCK / "official"
MONTH = {"06": "June", "12": "December"}
PHYSICAL = 21     # the book has no such topic

# Thermodynamics, kinetics, electrochemistry, statistical mechanics, surfaces, polymers, data handling.
PHYS = re.compile(
    r"(?i)rate constant|rate law|order of (the )?reaction|half[- ]life|activation energy|arrhenius|steady[- ]state|"
    r"lindemann|michaelis|enthalp|entropy|gibbs|helmholtz|free energy|adiabatic|isothermal|isobaric|heat capacity|"
    r"carnot|chemical potential|fugacity|phase (diagram|rule|transition)|colligative|boiling point elevation|"
    r"freezing point|osmotic|vapou?r pressure|raoult|henry'?s law|partition function|boltzmann|ensemble|microstate|"
    r"degeneracy of|fermion|boson|maxwell|mean free path|collision|ideal gas|real gas|van der waals equation|"
    r"compressibility|critical (point|temperature)|electrochemi|electrode|cell (potential|emf)|emf|nernst|conductance|"
    r"conductivity|transference|transport number|debye|h[uü]ckel limiting|ionic strength|activity coefficient|"
    r"overpotential|adsorption|langmuir|isotherm|surface tension|micelle|colloid|polymer|molar mass|monomer|"
    r"polydispers|random coil|viscosity|standard deviation|confidence limit|significant figures|equilibrium constant")


# Crops looked at by eye and found unusable: options cut off, or a neighbouring question attached.
EXCLUDE = set("""
p1506Q071 p1806Q001 p1806Q053 p1806Q092 p1812Q025 p1812Q026 p1906Q110
p1506Q019 p1506Q100 p1506Q102 p1506Q103 p1506Q108 p1506Q121 p1506Q122 p1506Q125 p1506Q142 p1512Q053 p1512Q073
p1512Q087 p1606Q096 p1606Q101 p1612Q115 p1706Q019 p1706Q046 p1712Q063 p1712Q068 p1712Q084 p1712Q086 p1712Q114
p1806Q013 p1806Q019 p1806Q035 p1806Q042 p1806Q075 p1806Q081 p1806Q086 p1806Q099 p1806Q109 p1806Q111 p1806Q116
p1812Q011 p1812Q019 p1812Q059 p1812Q061 p1812Q066 p1812Q085 p1812Q089 p1812Q098 p1812Q103 p1812Q114 p1906Q049
p1906Q054 p1906Q093
""".split())


def keys_of(name, n):
    """Booklet A is listed first in every key file, so the first answer seen for a number is its own."""
    doc = pdfium.PdfDocument(SOURCE / f"{name}-key.pdf")
    ans = r"(?:[1-4](?:\s*(?:or|and|,|&|/)\s*[1-4])*|\*)"
    pair = re.compile(rf"(\d{{1,3}})\s+({ans})")
    whole = re.compile(rf"^\s*(?:\d{{1,3}}\s+{ans}\s*)+$")
    out = {}
    for i in range(len(doc)):
        for line in doc[i].get_textpage().get_text_range().splitlines():
            if whole.match(line):
                for q, a in pair.findall(line):
                    if 1 <= int(q) <= n:
                        out.setdefault(int(q), [int(x) for x in re.findall(r"[1-4]", a)])
    return out


def part_of(name, q):
    last_b = 70 if PAPERS[name] == 145 else 60
    return "A" if q <= 20 else "B" if q <= last_b else "C"


def trim(segs, pages_words, q):
    """Cut a block that starts with the Hindi copy, or runs on into the next question."""
    if q < 5:
        return segs          # indistinguishable from the option numbers 1-4
    segs = [list(s) for s in segs]
    for again, numbers in ((True, {q}), (False, {q + 1, q + 2})):
        for i, (pg, x0, x1, y0, y1) in enumerate(segs):
            ys = [y for t, x, y, w, h in pages_words[pg]
                  if re.fullmatch(r"\d{1,3}[.,]", t) and int(t[:-1]) in numbers and x0 - 6 <= x < x0 + 0.15 * (x1 - x0)
                  and y0 + (40 if i == 0 else 0) <= y < y1]
            if ys:
                if again:                                   # start at the second (English) copy
                    segs = [[pg, x0, x1, max(ys) - 8, y1]] + segs[i + 1:]
                else:
                    segs = segs[:i] + ([[pg, x0, x1, y0, min(ys) - 8]] if min(ys) - 8 - y0 > 14 else [])
                break
    return segs


def tidy(gray, ink, seg):
    """One column piece: trimmed to its ink, with long blank gaps closed up."""
    _, x0, x1, y0, y1 = seg
    g, k = gray[y0:y1, x0:x1], ink[y0:y1, x0:x1].copy()
    # rules between the columns and across the page are not content
    k[cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((120, 1), np.uint8)) > 0] = 0
    rows = (k > 0).sum(axis=1) > 2
    if not rows.any():
        return None
    ys = np.flatnonzero(rows)
    xs = np.flatnonzero((k[rows] > 0).sum(axis=0) > 0)
    g = g[:, max(xs[0] - 8, 0):xs[-1] + 9]
    keep, blank = [], 0
    for y in range(max(ys[0] - 6, 0), min(ys[-1] + 8, len(rows))):
        blank = 0 if rows[y] else blank + 1
        if blank <= 28:
            keep.append(y)
    piece = g[keep]
    if len(keep) < 20 or (k > 0).sum() < 150:
        return None
    # a lone page number or footer at the top of the next column is not part of the question
    if len(keep) < 60 and piece.shape[1] < 140:
        return None
    return piece


def words(text):
    return [w for w in re.findall(r"[a-z][a-z0-9]+", text.lower()) if len(w) > 1]


GENERIC = set("the of is are and in to for which following with on at be by from that correct an this has will as "
              "major product formed reaction sequence statements statement answer compound compounds given".split())


def distinct(text):
    return set(words(text)) - GENERIC


class Sorter:
    """Naive Bayes over the book's topic-wise questions, for the topics the book has."""

    def __init__(self, bank, texts):
        self.n, self.tot = defaultdict(Counter), Counter()
        for q in bank["q"]:
            self.n[q["t"]].update(words(texts.get(q["id"], "")))
        for t, c in self.n.items():
            self.tot[t] = sum(c.values())
        self.v = len(set().union(*self.n.values()))

    def topic(self, text):
        phys = len({m.group(0).lower() for m in PHYS.finditer(text)})
        if phys >= 2 or (phys == 1 and len(words(text)) < 45):
            return PHYSICAL
        ws = words(text)
        return max(self.n, key=lambda t: sum(math.log((self.n[t][w] + 0.3) / (self.tot[t] + 0.3 * self.v)) for w in ws))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.webp"):
        old.unlink()
    bank = json.loads((MOCK / "bank.js").read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
    texts = json.loads((MOCK / "text.json").read_text(encoding="utf-8"))
    sorter = Sorter(bank, texts)
    book_sets = {q["id"]: (distinct(texts.get(q["id"], "")), q) for q in bank["q"]}

    items, papers, twins = [], {}, []
    for name, total in PAPERS.items():
        year, month = name.split("-")
        label = f"{MONTH[month]} {year}"
        keys = keys_of(name, total)
        assert len(keys) == total, f"{name}: {len(keys)} keys for {total} questions"
        blocks = json.loads(Path(f"ocr/{name}/blocks.json").read_text(encoding="utf-8"))
        pages, words_on = {}, {}
        got = 0
        for num, b in blocks.items():
            q = int(num)
            if not keys[q]:          # "*": the examiners gave the mark to everyone
                continue
            if f"p{year[2:]}{month}Q{q:03d}" in EXCLUDE:
                continue
            pieces = []
            for seg in b["segs"]:
                pg = seg[0]
                if pg not in pages:
                    gray, ink = (cv2.imread(f"ocr/{name}/{pg:02d}{e}.png", 0) for e in ("", ".ink"))
                    found = json.loads(Path(f"ocr/{name}/{pg:02d}.json").read_text(encoding="utf-8-sig")) or []
                    for t, x, y, w, h in found:      # footers and page numbers are not part of a question
                        if "A-H" in t or (t.isdigit() and y < 0.07 * gray.shape[0]):
                            gray[max(y - 6, 0):y + h + 6, max(x - 12, 0):x + w + 12] = 255
                            ink[max(y - 6, 0):y + h + 6, max(x - 12, 0):x + w + 12] = 0
                    pages[pg] = (gray, ink)
                    words_on[pg] = found
            for seg in trim(b["segs"], words_on, q):
                pg = seg[0]
                p = tidy(*pages[pg], seg)
                if p is not None:
                    pieces.append(p)
            height = sum(p.shape[0] for p in pieces)
            if not pieces or height > 2300 or height < 60:
                continue
            width = max(p.shape[1] for p in pieces)
            img = np.vstack([np.pad(p, ((0, 6), (0, width - p.shape[1])), constant_values=255) for p in pieces])
            qid = f"p{year[2:]}{month}Q{q:03d}"
            Image.fromarray(img).save(OUT / f"{qid}.webp", "WEBP", quality=72)
            sec = part_of(name, q)
            item = {"id": qid, "paper": name, "s": sec, "n": q, "k": keys[q]}
            if sec != "A":
                item["t"] = sorter.topic(b["text"])
                mine = distinct(b["text"])
                if len(mine) >= 9:      # the same question already in the book
                    best = max(((len(mine & w) / len(mine | w), i) for i, (w, _) in book_sets.items() if w), default=(0, None))
                    if best[0] >= 0.65:
                        item["dup"] = best[1]
                        twins.append((qid, best[1], keys[q], book_sets[best[1]][1]["k"]))
            items.append(item)
            got += 1
        papers[name] = {"name": label, "total": total, "got": got}
        print(f"{name}: {got} of {total} questions")
    data = {"papers": papers, "q": items}
    (MOCK / "official.js").write_text("window.MOCKOFFICIAL = " + json.dumps(data, separators=(",", ":")) + ";\n", encoding="utf-8")
    agree = sum("abcd".index(bk) + 1 in k for _, _, k, bk in twins)
    print(len(items), "questions in all |", len(twins), "also in the book; official key agrees with the book's on", agree)
    for qid, other, k, bk in twins:
        if "abcd".index(bk) + 1 not in k:
            print("  key differs:", qid, k, "book", other, bk)
    print("topics:", sorted(Counter(i["t"] for i in items if "t" in i).items()))


main()
