"""Cut every CSIR question out of the Badgujar PDF as an image and pair it with the printed answer key.

Output (all git-ignored, because it is copyrighted material):
    library/mock/<id>.webp    one image per question
    library/mock/bank.js      window.MOCKBANK = [{id, t, s, n, p, k, ex, img}]

Run from the chemistry-hub folder:  python tools/build_mock_bank.py
"""
import json
import re
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT / "library" / "badgujar-2024.pdf"
OUT = ROOT / "library" / "mock"
OFFSET = 9          # file page = printed page + 9
SCALE = 2.0         # 144 dpi
X0, X1 = 0.035, 0.975  # horizontal crop, as fractions of the page width

QSTART = re.compile(r"^\s*(\d{1,3})\s*\)")
SEC_B = re.compile(r"(?i)questions?\s+(with|of)\s+(two|2)[\s-]*marks?")
SEC_C = re.compile(r"(?i)questions?\s+(with|of)\s+(four|4)[\s-]*marks?")
SEC_OFF = re.compile(r"(?i)questions?\s+from\s+gate|gate\s+exam")
KEY = re.compile(r"(?i)^\s*answer\s*key")
HINT = re.compile(r"(?i)^\s*hints?\s*(&|and)\s*solutions?")
TOPIC = re.compile(r"(?i)^\s*topic\s*[:\-–]*\s*(\d{1,2})\s*[:\-–.]*\s*(.*)$")
RUNNING = re.compile(r"(?i)book for net/slet/gate|^\s*topic\s*[-–:].*:\s*\d{1,3}\s*$|^\s*topic\s*:")
HINTANS = re.compile(r"(?i)^\s*(\d{1,3})\s*\)\s*ans(?:wer)?\s*[:.\-]*\s*\(\s*([a-d])\s*\)")
NUM_MARGIN = 0.09    # question numbers start at the left margin; numbered reagent steps do not
PAGENO = re.compile(r"^\s*\d{1,3}\s*$")
DATE = re.compile(r"\[\s*((?:\d{1,2}\s+)?(?:june|dec|nov|sept?|feb|july)\.?\s*[-,]?\s*\d{4})\s*\]", re.I)


# Keys checked by hand and found wrong: id -> (correct letter, what to tell the student)
FIXES = {
    "t05B028": ("b", "The book's key is wrong here. The official CSIR key (June 2016, Q36) gives (b): the chelate effect is mainly an entropy effect."),
    "t16B029": ("b", "The book's key is wrong here. The official CSIR key (June 2016, Q47) gives (b): the two hydrogens are diastereotopic."),
    "t13C031": ("a", "The book's key is wrong here. The official CSIR key (June 2016, Q124) gives (a): a line that splits into three starts from J = 0."),
    "t01C029": ("d", "The book's key is wrong here. The official CSIR key (June 2016, Q139) gives (d): adding a basis function cannot raise any variational energy level."),
    "t05C058": ("c", "The book's key is wrong here. The official CSIR key (December 2016, Q73) gives (c): the colour of this Ce(IV) complex is ligand-to-metal charge transfer, so statement C is false."),
    "t16C020": ("b", "The book's key is wrong here. The official CSIR key (December 2016, Q102) gives (b): the official paper prints the same four options."),
    "t15B123": ("b", "The printed key says (c), but it puts benzoic acid first, and the book's own explanation "
                     "gives C > B > A, which is option (b)."),
    "t04B048": ("d", "The printed key says (b). Xenon gives away an electron to PtF6 (a base) and XeF4 accepts "
                     "a fluoride ion (an acid), so (d) is correct, as the book's own solution says."),
    "t05B004": ("b", "The printed key says 5 isomers. [Ru(bpy)2Cl2] has three: trans, and the two enantiomers "
                     "of cis."),
    "t08B011": ("c", "The printed key says +1 because it treats tropylium as neutral. Tropylium is the cation "
                     "C7H7+, so in a complex of total charge +1 the molybdenum is 0."),
    "t13C002": ("b", "The printed key uses a shift of 4B. The first rotational Raman Stokes line (J = 0 to 2) is "
                     "shifted by 6B = 12 cm-1, giving 20475 cm-1."),
}


def lines_of(page):
    """Text lines of a page as (text, top, bottom); coordinates are measured from the page top, in points."""
    tp = page.get_textpage()
    h = page.get_height()
    n = tp.count_chars()
    out, cur, top, bot, x = [], [], None, None, None
    for i in range(n):
        ch = tp.get_text_range(i, 1)
        if ch in ("\r", "\n", ""):
            if cur and "".join(cur).strip():
                out.append(("".join(cur), top, bot, x))
            cur, top, bot, x = [], None, None, None
            continue
        cur.append(ch)
        if not ch.isspace():
            left, b, right, t = tp.get_charbox(i)
            x = left if x is None else x
            top = h - t if top is None else min(top, h - t)
            bot = h - b if bot is None else max(bot, h - b)
    if cur and "".join(cur).strip():
        out.append(("".join(cur), top, bot, x))
    return out


def parse_key(text_lines):
    """Answer key of one topic -> {('B'|'C', number): letter}."""
    key, sec = {}, None
    for t in text_lines:
        if SEC_OFF.search(t):
            sec = None
        elif SEC_B.search(t) or re.search(r"(?i)two\s+marks", t):
            sec = "B"
        elif SEC_C.search(t) or re.search(r"(?i)four\s+marks", t):
            sec = "C"
        elif sec and re.fullmatch(r"(\s*\d{1,3}\s*[\).\-]?\s*\(?[a-d*](\s*,\s*[a-d])*\)?)+\s*", t, re.I):
            for num, ans in re.findall(r"(\d{1,3})\s*[\).\-]?\s*\(?([a-d*](?:\s*,\s*[a-d])*)", t, re.I):
                key[(sec, int(num))] = ans.lower().replace(" ", "")
    return key


def main():
    doc = pdfium.PdfDocument(BOOK)
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.webp"):
        old.unlink()

    topic, name, sec, mode = None, "", None, "skip"
    qs, keys, names, hints = [], {}, {}, {}
    hsec = None
    cur, last = None, 0

    def close(y):
        nonlocal cur
        if cur:
            cur["parts"][-1][2] = y
            qs.append(cur)
            cur = None

    key_lines = []

    def flush_key():
        nonlocal key_lines
        if topic is not None and key_lines:
            keys.setdefault(topic, {}).update(parse_key(key_lines))
        key_lines = []

    for pno in range(OFFSET, len(doc)):
        page = doc[pno]
        h = page.get_height()
        lines = lines_of(page)
        printed = pno + 1 - OFFSET
        body = [ln for ln in lines if not RUNNING.search(ln[0]) and not PAGENO.match(ln[0])]
        # down to the footer if the page has one, so that drawings below the last text line are kept
        floor = min((t - 3 for text, t, _, _ in lines if t > h * 0.88 and (RUNNING.search(text) or PAGENO.match(text))),
                    default=h * 0.945)
        # from the running header (and its rule) downwards, so that a drawing above the first text line is kept
        ceil = max((b + 9 for text, _, b, _ in lines if b < h * 0.12 and (RUNNING.search(text) or PAGENO.match(text))),
                   default=h * 0.055)
        if cur:
            cur["parts"].append([pno, ceil, floor])

        for text, top, bottom, left in lines:
            if top is None:
                continue
            m = TOPIC.match(text)
            # A topic opening page has the word "Topic" near the top, without the running header's page number.
            if m and top < h * 0.3 and not re.search(r":\s*\d{2,3}\s*$", text) and int(m.group(1)) != topic \
                    and any(SEC_B.search(x[0]) for x in lines):
                close(top - 4)
                flush_key()
                topic, sec, mode = int(m.group(1)), None, "questions"
                rest = m.group(2).strip(" :-")
                if not rest:
                    i = [x[0] for x in lines].index(text)
                    rest = lines[i + 1][0].strip()
                names[topic] = rest.title()
                continue
            if KEY.match(text):
                close(top - 4)
                mode = "key"
                continue
            if mode == "key":
                if HINT.match(text):
                    flush_key()
                    mode = "hint"
                else:
                    key_lines.append(text)
                    continue
            if mode == "hint":
                # the worked solutions restate each answer: used to cross-check the printed key
                if HINT.match(text):
                    low = text.lower()
                    hsec = "B" if "two" in low else "C" if "four" in low else None
                a = HINTANS.match(text)
                if a and hsec:
                    hints[(topic, hsec, int(a.group(1)))] = a.group(2).lower()
                continue
            if mode != "questions":
                continue
            if SEC_OFF.search(text):
                close(top - 4)
                sec = None
                continue
            if SEC_B.search(text):
                close(top - 4)
                sec, last = "B", 0
                continue
            if SEC_C.search(text):
                close(top - 4)
                sec, last = "C", 0
                continue
            q = QSTART.match(text)
            # numbers run 1, 2, 3 ... within a section (one missed number is tolerated)
            if q and sec and left < page.get_width() * NUM_MARGIN and 0 < int(q.group(1)) - last <= 2:
                last = int(q.group(1))
                close(top - 3)
                cur = {"t": topic, "s": sec, "n": int(q.group(1)), "p": printed,
                       "text": text, "parts": [[pno, top - 3, floor]]}
            elif cur:
                cur["text"] += " " + text
    close(h * 0.93)
    flush_key()

    cache = {}

    def render(pno):
        if pno not in cache:
            if len(cache) > 3:
                cache.pop(next(iter(cache)))
            cache[pno] = doc[pno].render(scale=SCALE).to_pil().convert("L")
        return cache[pno]

    texts = {}
    bank, seen, stats = [], set(), {"nokey": 0, "dupe": 0, "tall": 0}
    for q in qs:
        k = keys.get(q["t"], {}).get((q["s"], q["n"]))
        if not k or k not in ("a", "b", "c", "d"):
            stats["nokey"] += 1
            continue
        qid = f't{q["t"]:02d}{q["s"]}{q["n"]:03d}'
        if qid in seen:
            stats["dupe"] += 1
            print("duplicate number:", qid, "on page", q["p"])
            continue
        strips = []
        for i, (pno, a, b) in enumerate(q["parts"]):
            if i and b - a < 14:
                continue
            img = render(pno)
            box = (int(img.width * X0), max(0, int(a * SCALE)), int(img.width * X1), min(img.height, int(b * SCALE)))
            if box[3] - box[1] > 8:
                strip = img.crop(box)
                ink = strip.point(lambda v: 255 if v < 200 else 0).getbbox()   # trim blank rows
                if ink:
                    strips.append(strip.crop((0, max(0, ink[1] - 6), strip.width, min(strip.height, ink[3] + 10))))
        height = sum(s.height for s in strips)
        if not strips or height > 2200 or len(strips) > 2:
            stats["tall"] += 1       # the question boundary was not found reliably
            continue
        out = Image.new("L", (strips[0].width, height), 255)
        y = 0
        for s in strips:
            out.paste(s, (0, y))
            y += s.height
        out.save(OUT / f"{qid}.webp", "WEBP", quality=80)
        date = DATE.search(q["text"])
        seen.add(qid)
        item = {"id": qid, "t": q["t"], "s": q["s"], "n": q["n"], "p": q["p"], "k": k,
                "ex": date.group(1) if date else ""}
        h = hints.get((q["t"], q["s"], q["n"]))
        if qid in FIXES:
            item["k"], item["note"] = FIXES[qid]
        elif h and h != k:
            item["doubt"] = h       # the key and the book's own solution disagree
        stats["checked"] = stats.get("checked", 0) + bool(h)
        stats["doubt"] = stats.get("doubt", 0) + ("doubt" in item)
        bank.append(item)
        texts[qid] = q["text"]

    data = {"topics": {str(t): names[t] for t in sorted(names)}, "q": bank}
    (OUT / "bank.js").write_text("window.MOCKBANK = " + json.dumps(data, separators=(",", ":")) + ";\n", encoding="utf-8")

    # the question texts, for sorting and de-duplicating the official papers (tools/pyq/build.py)
    (OUT / "text.json").write_text(json.dumps(texts), encoding="utf-8")

    print(f"{len(bank)} questions written; skipped: {stats}")
    for t in sorted(names):
        nb = sum(1 for x in bank if x["t"] == t and x["s"] == "B")
        nc = sum(1 for x in bank if x["t"] == t and x["s"] == "C")
        found = sum(1 for x in qs if x["t"] == t)
        print(f"  topic {t:2d} {names[t][:45]:45s} B={nb:3d} C={nc:3d} found={found:3d} keyed={len(keys.get(t, {}))}")


if __name__ == "__main__":
    main()
