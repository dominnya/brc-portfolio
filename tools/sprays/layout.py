"""Letters in rows that all end up equally wide."""
import alphabet
from kit import *
from styles import CUT

S = 800


def heights(widths, H, vgap):
    """Rows with wide letters get more of the height, so every letter keeps a similar shape."""
    k = np.array(widths) ** .6; return k / k.sum() * (H - vgap * (len(widths) - 1))
# Small letters are easier to read without the slits these two have in big ones.
PLAIN = {'T': (.92, [], '', [(-.1, .36, .3, 1.1), (.7, .36, 1.1, 1.1)]), 'I': (.36, [], '')}
def cell(ch, w, h, cut, chop, plain=False):
    k, cuts, corners, *gone = PLAIN.get(ch, CUT[ch]) if plain else CUT[ch]; lw = w * k; g = box(0, 0, lw, h); q = chop * min(w, h)
    for hole in (gone[0] if gone else ()):
        g -= box(hole[0] * lw, hole[1] * h, hole[2] * lw, hole[3] * h) if len(hole) == 4 else Polygon([(a * lw, b * h) for a, b in hole])
    for t in corners.split():
        X, Y = (0 if 'l' in t else lw), (0 if 't' in t else h); sx, sy = (1 if X == 0 else -1), (1 if Y == 0 else -1); g -= Polygon([(X, Y), (X + q * sx, Y), (X, Y + q * sy)]).buffer(.01)
    for p in cuts: g -= LineString([(a * lw, b * h) for a, b in p]).buffer(cut / 2, cap_style='flat', join_style='mitre')
    return g, lw
def slab_rows(rows, W=S, H=S, gap=13, vgap=13, cut=None, chop=.2, plain=False):
    ws = [(W - gap * (len(r) - 1)) / sum((PLAIN.get(c, CUT[c]) if plain else CUT[c])[0] for c in r) for r in rows]; out, y = [], 0
    for r, w, h in zip(rows, ws, heights(ws, H, vgap)):
        x, row = 0, []
        for ch in r: g, lw = cell(ch, w, h, cut or max(13, min(46, min(w, h) * .13)), chop, plain); row.append(mv(g, x, y)); x += lw + gap
        out.append(row); y += h + vgap
    return out
def bone_rows(rows, bones, W=S, H=S, gap=20, vgap=40):
    """[(letter, [strokes], width, height)] of every row"""
    wide = [sum(WIDE.get(c, 1) for c in r) for r in rows]; ws = [(W - gap * (len(r) - 1)) / k for r, k in zip(rows, wide)]; out, y = [], 0
    for r, w, h in zip(rows, ws, heights(ws, H, vgap)):
        out.append([(ch, [st + [0, y] for st in strokes], lw, h) for ch, strokes, _, lw in place(r, w, h, gap, bones)]); y += h + vgap
    return out
