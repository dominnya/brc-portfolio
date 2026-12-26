"""Ways to build a piece out of letters and signs. Flat colours, no shine, no faces."""
import shapely.ops
from kit import *
from layout import S, bone_rows, slab_rows
from styles import blade, nib

flatten = lambda rows: [g for r in rows for g in r]
def skin(art, g, *layers, join='mitre'):
    """Edges around a shape, from the outside in: (width, colour)."""
    for w, col in layers: art.add(g.buffer(w, join_style=join, mitre_limit=2.2), col)
def shade(p, q, t=.5): return '#' + ''.join(f'{round(int(p[i:i + 2], 16) * (1 - t) + int(q[i:i + 2], 16) * t):02x}' for i in (1, 3, 5))
def print_over(*cols): return '#' + ''.join(f'{round(255 * np.prod([int(c[i:i + 2], 16) / 255 for c in cols])):02x}' for i in (1, 3, 5))
def fat(st, r): return LineString(rounder(st, 2) if len(st) > 2 else st).buffer(r)


def textura(art, rows, ornament=True, **_):
    """Broken letters from one broad nib. All the rhythm is in the angle."""
    c = art.c; one = sum(map(len, rows)) == 1; own = {'S': [[(.02, .34), (.34, .06), (.62, .2), (.98, .02)], [(.08, .28), (.08, .46), (.92, .6), (.92, .78)], [(.98, .72), (.66, .98), (.36, .82), (0, 1)]]}
    L = bone_rows(rows, {**B, **(own if one else {})}, gap=50, vgap=110); G = []
    for r in L:
        for ch, sts, lw, h in r: w = min(210, max(74, lw * .3)); G += [nib(np.vstack([np.linspace(a, b, 9) for a, b in zip(st, st[1:])]), w, -47, .1) for st in sts]
    g = unary_union(G); thin = []
    if ornament: thin = [nib(spline(p), 30, -47, .2) for p in ([(400, -120), (400, 200), (400, 620), (400, 930)], [(-60, 560), (-130, 760), (60, 900), (250, 800)], [(860, 240), (930, 40), (740, -100), (560, 0)])] + [rotate(box(x - r, y - r, x + r, y + r), 43) for x, y, r in ((-70, 120, 34), (-70, 230, 22), (870, 690, 34), (870, 580, 22))]
    both = unary_union([g, *thin]); skin(art, both, (34, c['a'][2]), (15, c['w'])); art.add(unary_union(thin), c['a'][2]); art.add(g.buffer(7, join_style='mitre'), c['w']); art.add(g, c['ink'])


LINES = {  # letters as streets: only straight ways and hard turns, on a grid of 2 x 4
    'S': [[(2, 0), (0, 0), (0, 2), (2, 2), (2, 4), (0, 4)]], 'T': [[(0, 0), (2, 0)], [(1, 0), (1, 4)]], 'O': [[(0, 0), (2, 0), (2, 4), (0, 4), (0, 0)]], 'R': [[(0, 4), (0, 0), (2, 0), (2, 2), (0, 2)], [(1, 2), (2, 3), (2, 4)]],
    'N': [[(0, 4), (0, 0), (1, 0), (2, 1), (2, 4)]], 'A': [[(0, 4), (0, 1), (1, 0), (2, 1), (2, 4)], [(0, 2.6), (2, 2.6)]], 'K': [[(0, 0), (0, 4)], [(2, 0), (2, 1), (1, 2), (2, 3), (2, 4)], [(0, 2), (1, 2)]], 'H': [[(0, 0), (0, 4)], [(2, 0), (2, 4)], [(0, 2), (2, 2)]]}
def stripes(art, rows, inks=None, **_):
    """Every line runs next to its neighbours, like lanes. They never cross, only turn."""
    c = art.c; ls = []; H = S / len(rows)
    for j, r in enumerate(rows):
        w = S / len(r)
        for i, ch in enumerate(r): ls += [LineString([(i * w + w * (.2 + .3 * x), j * H + H * (.14 + .18 * y)) for x, y in st]) for st in LINES[ch]]
    base = shapely.MultiLineString(ls); step = 13; cols = inks or [c['ink'], c['a'][3], c['ink'], c['w'], c['ink'], c['p']]
    art.add(base.buffer(step * 6.9, join_style='mitre', cap_style='square'), c['w'])
    for k, col in enumerate(cols): art.add(base.buffer(step * (6 - k), join_style='mitre', cap_style='square'), col)


def tribal(art, rows, hooks=(), spine=((400, -160), (400, 960), 74), **_):
    """A sign without a sound: blades grown out of one axis, and mirrored."""
    c = art.c; half = [blade(np.array(p, float), w, 0, 0, 26) for p, w in hooks]; flip = lambda g: scale(g, -1, 1, origin=(400, 0)); a, b, w = spine; body = unary_union(half + [flip(g) for g in half] + [blade(np.array([a, (400, 400), b], float), w, 0, 0, 26)]); body = body.buffer(5).buffer(-10).buffer(5)
    solid = drag(body, 0, 34); skin(art, solid, (26, c['ink']), (15, c['p'])); art.add(solid.buffer(3), c['ink']); art.add(body, c['a'][3]); inner = body.buffer(-13); art.add(inner - inner.buffer(-6), c['ink']); art.add(unary_union([rotate(box(400 - r, y - r, 400 + r, y + r), 45) for y, r in ((400, 46),)]).buffer(9, join_style='mitre'), c['ink']); art.add(rotate(box(364, 364, 436, 436), 45), c['w'])


def origami(art, rows, **_):
    """Letters creased into planes. The light comes from one side only."""
    c = art.c; ramp = [c['a'][0], c['a'][1], c['a'][2], c['a'][3], c['a'][4]]; L = flatten(slab_rows(rows, gap=34, vgap=40, chop=.42)); L = [rotate(g, art.r.uniform(-6, 6)) for g in L]; every = unary_union(L); skin(art, drag(every, -26, 34), (12, c['ink'])); art.add(drag(every, -26, 34), c['b'][1]); art.add(every.buffer(7, join_style='mitre'), c['ink'])
    for g in L:
        x0, y0, x1, y1 = g.bounds; pts = [p for q in getattr(g, 'geoms', [g]) for p in list(q.exterior.coords)[:-1]] + [(art.r.uniform(x0, x1), art.r.uniform(y0, y1)) for _ in range(7)]
        for t in shapely.delaunay_triangles(shapely.MultiPoint(pts)).geoms:
            e = np.array(t.exterior.coords)[:3]; m = e.mean(0) - [(x0 + x1) / 2, (y0 + y1) / 2]; v = (m / (np.hypot(*m) + 1)) @ LIGHT; art.add((t & g).buffer(-1), ramp[int(np.clip(2 + v * 2.3 + art.r.uniform(-.7, .7), 0, 4))])


def planes(art, rows, **_):
    """Three sides of a box that no longer hold together."""
    c = art.c; k = .5; faces = [([1, 1, -k, k], (400, -20), c['a'][4], 0), ([1, 0, k, 1], (-10, 262), c['a'][3], 1), ([1, 0, -k, 1], (440, 462), c['a'][1], 2)]; words = (rows + [None] * 3)[:3] if len(rows) == 3 else [None, *rows]
    for (a, b, d, e), (x, y), col, n in faces:
        M = lambda g, up=0: affine_transform(g, [a, b if b == 0 else -1, d if b == 0 else k, e, x, y - up]) if b == 0 else affine_transform(g, [.9, -.9, .45, .45, x, y - up]); f = M(box(0, 0, 370, 370)); solid = drag(f, 0, 40); art.add(solid.buffer(11, join_style='mitre'), c['ink']); art.add(solid, shade(col, c['ink'], .6)); art.add(f, col); art.add(f - M(box(14, 14, 356, 356)), c['ink'])
        if words[n]: [art.add(M(mv(g, 34, 34)), c['ink'] if n < 2 else c['w']) for g in slab_rows([words[n]], W=302, H=302, gap=12, cut=52 / len(words[n]) + 3, chop=.14, plain=True)[0]]
        else: [art.add(M((Point(0, 370).buffer(r, 24) - Point(0, 370).buffer(r - 36, 24)) & box(14, 14, 356, 356)), c['p']) for r in (90, 180, 270, 360)]
    for x, y, r, col in ((60, 90, 44, c['p']), (790, 200, 30, c['w'])): q = rotate(box(x - r, y - r, x + r, y + r), 30); art.add(drag(q, 0, 26).buffer(10, join_style='mitre'), c['ink']); art.add(drag(q, 0, 26), shade(col, c['ink'], .6)); art.add(q, col)


def tangram(art, shapes, **_):
    """Cut from one sheet, and put together as something else."""
    c = art.c; cols = dict(a=c['a'][3], b=c['a'][1], w=c['w'], p=c['p'], r=c['b'][1], l=c['a'][4]); G = [(Polygon(p), cols[k]) for p, k in shapes]; sh = unary_union([mv(g, 22, 30) for g, _ in G] + [g for g, _ in G]); skin(art, sh, (13, c['ink'])); art.add(sh, c['ink']); [art.add(g.buffer(-3, join_style='mitre'), col) for g, col in G]
