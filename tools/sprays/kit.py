"""Shared tools: letters as bones, flat shapes, cel shading, SVG output."""
import math, random
from functools import reduce
import numpy as np, shapely
from shapely import LineString, Point, Polygon, box, unary_union
from shapely.affinity import translate as mv, rotate, scale, affine_transform
from skimage.measure import find_contours

LIGHT = np.array([-.5, -.86])
PAL = {  # ink, main ramp (dark to light), second ramp, light, light shade, pop, pop 2
    'gratio':   dict(ink='#0e0e0e', a=['#7a2c07', '#c9580f', '#f08a1e', '#ffb656', '#ffe0a6'], b=['#20160c', '#3e301c', '#5b4a30'], w='#fff6e6', ws='#d9bf97', p='#ff4b1f', q='#8f7bff'),
    'school21': dict(ink='#090d1c', a=['#00451d', '#007a2b', '#00b01a', '#00db00', '#a6ff9e'], b=['#2c0f78', '#5a22d6', '#8d5bff'], w='#f1fff2', ws='#a9d9b6', p='#8d5bff', q='#ffe14a'),
    'danbot':   dict(ink='#0e1425', a=['#1d2a66', '#3a50a6', '#5870cc', '#7f98ea', '#c9d5ff'], b=['#0a2f9e', '#155dfc', '#5b95ff'], w='#f3f6ff', ws='#aab6dc', p='#ffc34d', q='#3fd6a0'),
}
# Angular bones, each letter in a 1 x 1 box.
B = {
    'G': [[(.95, .16), (.3, .02), (.03, .5), (.3, .98), (.92, .86), (.94, .52), (.52, .5)]],
    'R': [[(.1, 1), (.12, .02)], [(.02, .06), (.8, .04), (.92, .3), (.2, .55)], [(.34, .52), (.98, 1)]],
    'A': [[(.02, 1), (.5, 0)], [(.44, 0), (.98, 1)], [(.12, .68), (.86, .62)]],
    'T': [[(0, .1), (1, .04)], [(.52, .06), (.46, 1)]],
    'I': [[(.52, 0), (.46, 1)]],
    'O': [[(.5, 0), (.02, .42), (.36, 1), (.96, .66), (.72, .06), (.42, .02)]],
    'S': [[(.95, .1), (.3, .02), (.06, .32), (.9, .62), (.7, .98), (.02, .9)]],
    '2': [[(.04, .22), (.5, 0), (.94, .28), (.06, .94), (1, .96)]],
    '1': [[(.08, .28), (.58, 0), (.54, 1)], [(.1, .98), (.98, .95)]],
    'D': [[(.1, 1), (.12, 0)], [(.02, .03), (.66, .06), (.98, .5), (.62, .95), (.02, .98)]],
    'N': [[(.08, 1), (.14, 0)], [(.1, .02), (.86, .98)], [(.84, 1), (.94, 0)]],
    'B': [[(.1, 1), (.12, 0)], [(.02, .03), (.78, .1), (.76, .38), (.2, .48)], [(.2, .48), (.94, .6), (.86, .94), (.02, .98)]],
    'H': [[(.08, 1), (.14, 0)], [(.86, 1), (.92, 0)], [(.04, .54), (.96, .44)]],
}
WIDE = dict(I=.38, T=.92, G=1.02, O=1.0, N=1.02)


class Art:
    def __init__(self, who, seed=1): self.c, self.items, self.r = PAL[who], [], random.Random(seed)
    def add(self, g, fill):
        g = g if not isinstance(g, (list, tuple)) else unary_union(list(g))
        if not g.is_empty: self.items.append((g, fill))
        return g
    def ink(self, g, w, drop=(0, 0), fill=None, join='mitre'):
        """An inked edge: heavier on the side away from the light."""
        e = g.buffer(w, join_style=join, mitre_limit=2.6)
        if drop != (0, 0): e = unary_union([e, drag(e, *drop)])
        return self.add(e, fill or self.c['ink'])
    def map(self, f): self.items = [(warp(g, f), c) for g, c in self.items]
    def svg(self, rough=.3, pad=14):
        x0, y0, x1, y1 = shapely.total_bounds([g for g, _ in self.items]); x0 -= pad; y0 -= pad; out = []; self.origin = (float(x0), float(y0))
        for g, c in self.items:
            d = path(mv(g.simplify(rough), -x0, -y0))
            if out and out[-1][1] == c and len(d) < 400: out[-1][0] += d
            else: out.append([d, c])
        w, h = round(x1 - x0 + pad), round(y1 - y0 + pad)
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">' + ''.join(f'<path fill="{c}" d="{d}"/>' for d, c in out) + '</svg>\n', w, h


def path(g):
    f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
    out = ''
    for p in getattr(g, 'geoms', [g]):
        if p.geom_type != 'Polygon' or p.area < 3: continue
        for r in [p.exterior, *p.interiors]: out += 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in list(r.coords)[:-1]) + 'Z'
    return out


def poly(*p): return Polygon(p).buffer(0)
def drag(g, dx, dy, *_):
    """The solid you get by dragging a shape: a block shadow."""
    out = [g, mv(g, dx, dy)]
    for p in getattr(g, 'geoms', [g]):
        for r in [p.exterior, *p.interiors]:
            c = np.array(r.coords)
            for a, b in zip(c, c[1:]):
                if abs((b[0] - a[0]) * dy - (b[1] - a[1]) * dx) > .01: out.append(Polygon([a, b, b + [dx, dy], a + [dx, dy]]))
    return unary_union(shapely.set_precision([q if q.is_valid else q.buffer(0) for q in out], .01)).buffer(.4, join_style='mitre').buffer(-.4, join_style='mitre')
def warp(g, f):
    def t(a): x, y = f(a[:, 0], a[:, 1]); return np.column_stack([x, y])
    return shapely.make_valid(shapely.transform(shapely.segmentize(g, 9), t))
def rounder(pts, n=3):
    p = np.array(pts, float)
    for _ in range(n):
        q = np.empty((2 * len(p) - 2, 2)); q[::2] = .75 * p[:-1] + .25 * p[1:]; q[1::2] = .25 * p[:-1] + .75 * p[1:]
        p = np.vstack([p[0], q[1:-1], p[-1]]) if len(p) > 2 else p
    return p
def spline(pts, n=24):
    p = np.array(pts, float)
    if len(p) == 2: return np.linspace(p[0], p[1], n)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); t = np.linspace(0, 1, n, endpoint=False)[:, None]; out = []
    for a, b, c, e in zip(p, p[1:], p[2:], p[3:]):
        out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t ** 2 + (3 * b - a - 3 * c + e) * t ** 3))
    return np.vstack(out + [p[-2:-1]])
def place(word, w, h, gap, bones=B, bounce=0, r=None):
    """Bones of a whole word, in px: [(letter, [strokes], x, width)]"""
    x, out = 0, []
    for i, ch in enumerate(word):
        lw = w * WIDE.get(ch, 1); dy = (r.uniform(-bounce, bounce) if r else 0)
        out.append((ch, [np.array(s, float) * [lw, h] + [x, dy] for s in bones[ch]], x, lw)); x += lw + gap
    return out
def star(x, y, R, r, n, turn=0):
    return Polygon([(x + math.cos(turn + math.pi * i / n) * (R if i % 2 == 0 else r), y + math.sin(turn + math.pi * i / n) * (R if i % 2 == 0 else r)) for i in range(2 * n)])
def hexa(x, y, r, turn=0): return Polygon([(x + r * math.cos(turn + i * math.pi / 3), y + r * math.sin(turn + i * math.pi / 3)) for i in range(6)])
def region(f, level, x0, y0, s):
    """Everything above level in a grid of numbers, as a shape."""
    f = np.pad(f, 1, constant_values=f.min() - 9); rings = []
    for c in find_contours(f, level):
        if len(c) < 8: continue
        p = Polygon(np.column_stack([(c[:, 1] - 1) * s + x0, (c[:, 0] - 1) * s + y0]))
        rings.append(p if p.is_valid else p.buffer(0))
    return reduce(lambda a, b: a.symmetric_difference(b), rings, Polygon())
def marble(X, Y, seed, warpiness=.92, zoom=230.):
    """The same pattern as liquid.js."""
    x, y = X / zoom, Y / zoom
    for k in range(1, 8):
        x, y = x + np.sin(y * k * .9 + 6 + seed * k) * warpiness / k, y + np.cos((x + np.sin(y * k * .9 + 6 + seed * k) * warpiness / k) * k * .8 - 5 + seed * 1.7 * k) * warpiness / k
    return .5 * (np.sin(x * .95) + np.sin(y * .85 + 1)) + .06 * np.sin(x * 3.1 + y * 2.3)
