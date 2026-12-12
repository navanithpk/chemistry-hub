"""Give each English question block its number. Writes ocr/<paper>/blocks.json."""
import json
import re
from pathlib import Path

from seg import PAPERS

STOP = set('the of is are and in to for which following with on at be by from that correct an this has will as'.split())


def load_json(p):
    return json.loads(Path(p).read_text(encoding='utf-8-sig'))


def english(text):
    words = re.findall(r'[A-Za-z]+', text.lower())
    hits = sum(w in STOP for w in words)
    return (hits >= 2 and hits / len(words) >= 0.07), (hits / len(words) if words else 0)


def values(name, count):
    vals = [None] * count
    for k in range((count + 29) // 30):
        rows = {}
        for w in load_json(f'num/{name}_{k:02d}.json') or []:
            if w[1] + w[3] / 2 > 258:
                rows.setdefault((w[2] + w[4] // 2) // 110, []).append(w)
        for r, ws in rows.items():
            t = ''.join(w[0] for w in sorted(ws, key=lambda w: w[1]))
            t = t.translate(str.maketrans('lIOoSB', '110058'))
            m = re.match(r'^\D?(\d{1,3})(?!\d)', t)
            if m and k * 30 + r < count:
                vals[k * 30 + r] = int(m.group(1))
    return vals


def run(name, N):
    root = Path('ocr') / name
    data = load_json(root / 'cand.json')
    cands = sorted(data['cands'], key=lambda c: (c[0], c[1], c[2]))
    raw = data['cands']  # sheet rows follow the unsorted order
    vals_raw = values(name, len(raw))
    vmap = {tuple(c): v for c, v in zip(raw, vals_raw)}
    vals = [vmap[tuple(c)] for c in cands]
    cols = {(c[0], c[1]): c[2:] for c in data['cols']}
    for k, c in enumerate(cands):      # where the sheet failed, use the number the page OCR saw there
        if vals[k] is None:
            for w in load_json(root / f'{c[0]:02d}.json') or []:
                m = re.match(r'^(\d{1,3})[.,]?$', w[0])
                if m and abs(w[1] - c[3]) <= 14 and abs(w[2] - c[2]) <= 14:
                    vals[k] = int(m.group(1))
    order = sorted(cols)
    words = {pg: load_json(root / f'{pg:02d}.json') or [] for pg in {k[0] for k in order}}

    def segments(i, j):
        a, b = order.index(tuple(cands[i][:2])), order.index(tuple(cands[j][:2])) if j is not None else len(order) - 1
        out = []
        for k in range(a, min(b, a + 2) + 1):
            x0, x1, y0, y1 = cols[order[k]]
            top = cands[i][2] - 8 if k == a else y0
            bot = cands[j][2] - 8 if j is not None and k == b else y1
            if bot - top > 14:
                out.append([order[k][0], x0, x1, max(top, 0), bot])
        return out

    def text(segs):
        out = []
        for pg, x0, x1, y0, y1 in segs:
            ws = [w for w in words[pg] if x0 - 6 <= w[1] + w[3] / 2 <= x1 and y0 <= w[2] + w[4] / 2 < y1]
            out += [w[0] for w in sorted(ws, key=lambda w: (w[2] // 18, w[1]))]
        return ' '.join(out)

    info = []
    for i in range(len(cands)):
        option = lambda v: v is not None and v <= 4 and (vals[i] is None or vals[i] > 4)
        j = next((j for j in range(i + 1, len(cands)) if not option(vals[j])), None)
        s = segments(i, j)
        t = text(s)
        ok, ratio = english(t)
        info.append((s, t, ok, ratio))

    def score(i, n):
        ok = info[i][2]
        v = vals[i]
        if not ok:
            return -100
        return 10 if v == n else (3 if v is None else -2)

    # longest increasing assignment of numbers to candidates
    best = [0.0] * (N + 1)          # best[n]: best score with last number <= n
    path = [()] * (N + 1)
    for i in range(len(cands)):
        new, newp = best[:], path[:]
        for n in range(1, N + 1):
            s = score(i, n)
            if s > 0 or (s == -2 and vals[i] is not None and vals[i] > 4):
                c = best[n - 1] + s
                if c > new[n]:
                    new[n], newp[n] = c, path[n - 1] + ((i, n),)
        for n in range(1, N + 1):
            if new[n - 1] > new[n]:
                new[n], newp[n] = new[n - 1], newp[n - 1]
        best, path = new, newp
    anchors = [(i, n) for i, n in path[N] if vals[i] == n]
    chosen = {n: i for i, n in anchors}
    # fill a gap only when the English blocks between two sure numbers match it exactly
    for (i, a), (j, b) in zip([(-1, 0)] + anchors, anchors + [(len(cands), N + 1)]):
        inside = [k for k in range(i + 1, j) if info[k][2] and (vals[k] is None or vals[k] > 4 or b <= 5)]
        if b - a - 1 and len(inside) == b - a - 1:
            for n, k in zip(range(a + 1, b), inside):
                chosen[n] = k
    out = {n: {'segs': info[i][0], 'text': info[i][1], 'ratio': round(info[i][3], 3), 'sure': vals[i] == n} for n, i in sorted(chosen.items())}
    (root / 'blocks.json').write_text(json.dumps(out), encoding='utf-8')
    miss = [n for n in range(1, N + 1) if n not in out]
    print(name, 'of', N, '| found', len(out), '| by number', sum(b['sure'] for b in out.values()), '| missing', miss[:30])


for name, N in PAPERS.items():
    run(name, N)
