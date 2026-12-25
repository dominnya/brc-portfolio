"""Ten ways to spray three company names, as flat vector shapes.

    python styles.py slab            one style, all three companies
    python styles.py slab gratio     just one

The three on the page go to src/assets/sprays, all others to tools/sprays/unused (not in git).
Needs: pip install numpy shapely scikit-image
Colours are in PAL in kit.py. The shapes are drawn here: no fonts, no logo files, nothing from the game.
"""
from kit import *
WORD = dict(gratio='GRATIO', school21='S21', danbot='DANBOT')


# ---------- 1. crystal: every stroke is a cut gem ----------
def shard(art, p, q, w, e0, e1, bias=0, ramp=None, depth=(12, 20)):
    p, q = np.array(p, float), np.array(q, float); u = (q - p) / np.hypot(*(q - p)); n = np.array([u[1], -u[0]])
    if n @ LIGHT < 0: n = -n
    k0, k1 = art.r.uniform(-.35, .35), art.r.uniform(-.35, .35); t = art.r.uniform(.85, 1.15)
    T0, T1 = p - u * e0 + n * w * k0, q + u * e1 + n * w * k1
    j = art.r.choice([.72, 1.18]); a, b, c, d = p + n * w * .5 * t * j, q + n * w * .5 * (1.9 - j), q - n * w * .5 * t * (1.9 - j), p - n * w * .5 * j
    L = np.hypot(*(q - p)); m0, m1 = p + u * L * .12 + n * bias * w, q - u * L * .12 + n * bias * w
    body = Polygon([T0, a, b, T1, c, d]).convex_hull; art.add(drag(body, *depth), art.c['ink'])
    ramp = ramp or art.c['a']
    for f, nn in (((T0, a, m0), n - u), ((a, b, m1, m0), n), ((b, T1, m1), n + u), ((T1, c, m1), u - n), ((c, d, m0, m1), -n), ((d, T0, m0), -u - n)):
        v = (nn / np.hypot(*nn)) @ LIGHT * .5 + .5
        art.add(Polygon(f).buffer(.4), ramp[min(4, max(0, int(v * 4.6 + art.r.uniform(-.25, .3))))])
    return body

def bubbles(art, spots, ramp):
    for x, y, r in spots:
        c = Point(x, y).buffer(r); art.add(c, ramp[2]); art.add(c - Point(x - r * .16, y - r * .2).buffer(r * 1.02), ramp[1])
        art.add(Point(x - r * .34, y - r * .4).buffer(r * .3), ramp[4])

def crystal(who):
    art = Art(who, 7); word = WORD[who]; big = len(word) < 4; h = 400; w = 330 if big else 215
    L = place(word, w, h, 62 if big else 34, r=art.r, bounce=16); W = L[-1][2] + L[-1][3]
    for _ in range(9): art.add(hexa(art.r.uniform(-60, W + 60), art.r.choice([art.r.uniform(-90, 40), art.r.uniform(h - 40, h + 90)]), art.r.uniform(22, 62), art.r.uniform(0, 1)), art.c['w'])
    bub = [art.c['b'][0], art.c['b'][1], art.c['b'][1], art.c['b'][2], art.c['w']] if who != 'gratio' else ['#a32a00', '#d63a08', '#ff4b1f', '#ff7a4a', '#ffd9a0']
    bubbles(art, [(W * f + art.r.uniform(-30, 30), h * art.r.choice([.02, .12, .9, 1.02]), art.r.uniform(34, 88)) for f in np.linspace(.03, .97, 9)], bub)
    for i in range(len(L) * 3 + 6):                        # spikes shooting out from behind
        f = (i + .5) / (len(L) * 3 + 6); x, y = W * f, h * art.r.uniform(.3, .7); g = (f - .5) * 2.3 + art.r.uniform(-.25, .25); s = 1 if i % 2 else -1
        v = np.array([math.sin(g), s * math.cos(g)]); p = np.array([x, y]) + v * h * .2; shard(art, p, p + v * h * art.r.uniform(.2, .4), 74, 30, 140, 0, [art.c['a'][k] for k in (0, 0, 1, 1, 2)])
    order = sorted(range(len(L)), key=lambda i: (i % 2, i))
    for i in order:
        for st in L[i][1]:
            for a, b in zip(st, st[1:]):
                a, b = a + [art.r.uniform(-7, 7), 0], b + [0, art.r.uniform(-7, 7)]
                shard(art, a, b, 124 if big else 92, art.r.uniform(26, 74), art.r.uniform(30, 92), art.r.uniform(-.14, .2))
    art.map(lambda x, y: (x + (h / 2 - y) * .16, y + np.sin(x / W * math.pi) * -34)); return art


# ---------- 2. blocks: pixels pushed out of the wall ----------
BIT = {'G': '11111 11000 11000 11011 11001 11111', 'R': '11110 11011 11011 11110 11011 11001', 'A': '01111 11011 11011 11111 11011 11011', 'T': '1111 1111 0110 0110 0110 0110', 'I': '11 11 11 11 11 11',
       'O': '11111 11011 11011 11011 11011 11111', 'S': '11111 11000 11111 00011 00011 11111', '2': '11111 00011 00111 11100 11000 11111', '1': '1110 0110 0110 0110 0110 1111',
       'D': '11110 11011 11011 11011 11011 11110', 'N': '11001 11101 11111 11011 11001 11001', 'B': '11110 11011 11110 11011 11011 11111'}
def blocks(who):
    art = Art(who, 11); word = WORD[who]; s = 74 if len(word) < 4 else 50; c = art.c; cells = []; x = 0
    tones = [(c['a'][3], c['a'][1], c['a'][0]), (c['w'], c['ws'], c['b'][0]), (c['a'][2], c['a'][1], c['a'][0]), (c['b'][1], c['b'][0], c['ink'])]
    for n, ch in enumerate(word):
        rows = BIT[ch].split(); dy = (0, 1, -1, 1, 0, -1)[n % 6]; base = (3, 1.6, 2.6, 1.4, 3.2, 2)[n % 6]
        for j, row in enumerate(rows):
            for i, v in enumerate(row):
                if v == '1': cells.append((x + i, j + dy, base + art.r.choice([0, 0, 0, .5, 1]), tones[(0, 1, 0, 3, 0, 1)[n % 6]]))
        x += len(rows[0])
    have = {(a, b) for a, b, *_ in cells}; solid = set(have)
    for _ in range(26):                                    # loose ones, breaking off at both ends
        a, b = art.r.choice([art.r.randint(-4, -1), art.r.randint(x, x + 4), art.r.randint(0, x)]), art.r.choice([-2, -1, 6, 7, 8, art.r.randint(0, 6)])
        if (a, b) in have: continue
        have.add((a, b)); cells.append((a, b, art.r.uniform(.4, 1.6), art.r.choice(tones + [(c['b'][1], c['b'][0], c['ink'])])))
    ox, oy = -.42, -.36; cells.sort(key=lambda q: (q[0] + q[1], q[0]))
    sil, tones, bits = [], tones + [(c['b'][1], c['b'][0], c['ink'])], []
    for a, b, d, (f, sd, un) in cells:
        P = lambda u, v, z: ((u + ox * z) * s, (v + oy * z) * s)
        front = Polygon([P(a, b, d), P(a + 1, b, d), P(a + 1, b + 1, d), P(a, b + 1, d)])
        right = Polygon([P(a + 1, b, d), P(a + 1, b, -.6), P(a + 1, b + 1, -.6), P(a + 1, b + 1, d)]); under = Polygon([P(a, b + 1, d), P(a + 1, b + 1, d), P(a + 1, b + 1, -.6), P(a, b + 1, -.6)])
        sil.append(unary_union([front, right, under]).buffer(9, join_style='mitre')); art.add(unary_union([front, right, under]).buffer(2.6, join_style='mitre'), c['ink'])
        for g, col in ((right, sd), (under, un), (front, f)): art.add(g.buffer(-1.6, join_style='mitre'), col)
        dash = art.r.random() < .16; bits.append([a, b, round(d, 2), [t[0] for t in tones].index(f), int(dash), int((a, b) not in solid)])
        if dash:
            x0, y0 = P(a, b, d); art.add(box(x0 + s * .2, y0 + s * .2, x0 + s * .8, y0 + s * .34), c['ink'])
    art.items.insert(0, (unary_union(sil), c['ink']))
    W = x * s; art.live = dict(cells=bits, tones=tones, ink=c['ink'], size=s, wide=W)
    art.map(lambda X, Y: (X * (1 - X / W * .1), (Y - 150) * (1.16 - .3 * X / W) - X * .1 + (Y - 150) * 0)); return art


# ---------- 3. hoses: letters bent out of ribbed tube, tied in a knot ----------
def hoses(who):
    art = Art(who, 3); word = WORD[who]; c = art.c; big = len(word) < 4; h = 370; r = 62 if big else 45; w = 290 if big else 196
    L = place(word, w, h, 40 if big else 14, r=art.r, bounce=34); W = L[-1][2] + L[-1][3]; seq = []
    mains = [(c['a'][3], c['a'][1], c['a'][4]), (c['w'], c['ws'], '#ffffff'), (c['a'][2], c['a'][0], c['a'][4]), (c['p'], c['ink'], c['w'])]
    knot = [spline(p) for p in ([(-150, h * .3), (-20, h * .95), (W * .16, h * 1.16), (W * .3, h * .3), (W * .46, -h * .16), (W * .6, h * .5), (W * .74, h * 1.18), (W * .96, h * .9), (W + 150, h * .42)],
                                [(-90, h * 1.12), (W * .04, h * .2), (W * .2, -h * .18), (W * .36, h * .6), (W * .5, h * 1.2), (W * .7, h * .2), (W * .86, -h * .16), (W + 110, h * .1)])]
    for p in knot: seq.append((p, (c['b'][1], c['b'][0], c['b'][2]), r * .62, True))
    letters = [(n, st) for n, (_, strokes, *_) in enumerate(L) for st in strokes]; art.r.shuffle(letters)
    for n, st in letters: seq.append((rounder(st + np.array([art.r.uniform(-12, 12), art.r.uniform(-12, 12)]), 3) if len(st) > 2 else spline(st + art.r.uniform(-12, 12)), mains[(0, 1, 2, 3, 0, 1)[n % 6]], r * art.r.uniform(.9, 1.08), n % 2 == 1))
    cut = len(seq) // 2; seq.insert(cut, (LineString(knot[0]).segmentize(6), (c['b'][1], c['b'][0], c['b'][2]), r * .62, True)); full = np.array(seq[cut][0].coords); a, b = int(len(full) * .4), int(len(full) * .62); seq[cut] = (full[a:b], *seq[cut][1:])
    all_ = unary_union([LineString(p).buffer(rr + 7) for p, _, rr, _ in seq]); solid = drag(all_, 16, 24); art.add(solid.buffer(17), c['w']); art.add(solid.buffer(4), c['ink'])
    done = Polygon()
    for k, (p, (col, dark, hi), rr, ribs) in enumerate(seq):
        line = LineString(p); g = line.buffer(rr, cap_style='flat'); mid = k == cut
        art.add(mv(g.buffer(7), 11, 18) & done, c['ink'])
        if not mid: art.ink(g, 7, (3, 5), join='round')
        else: art.add(g.buffer(7, join_style='round') - unary_union([Point(*p[0]).buffer(rr * 1.3), Point(*p[-1]).buffer(rr * 1.3)]), c['ink'])
        art.add(g, col); art.add(g - mv(g, -rr * .5, -rr * .62) - (Point(*p[0]).buffer(rr * .9) | Point(*p[-1]).buffer(rr * .9) if mid else Polygon()), dark)
        art.add((mv(line, -rr * .34, -rr * .42).buffer(rr * .1) & g.buffer(-rr * .2)) - Point(*p[len(p) // 2]).buffer(rr * 1.3), hi)
        if ribs:
            for t in np.arange(rr * .7, line.length - rr * .5, rr * .62):
                q, q2 = line.interpolate(t), line.interpolate(t + 2); u = np.array([q2.x - q.x, q2.y - q.y]); u /= np.hypot(*u) + 1e-9; v = np.array([-u[1], u[0]]); o = np.array([q.x, q.y])
                art.add(LineString([o + v * rr * e + u * rr * .34 * (1 - e * e) for e in np.linspace(-1, 1, 9)]).buffer(2.6) & g, c['ink'])
        if mid: done = done | g; continue
        for end, prev in ((p[0], p[2]), (p[-1], p[-3])):
            u = (end - prev) / np.hypot(*(end - prev)); a = math.degrees(math.atan2(u[1], u[0])); cuff = rotate(box(end[0] - rr * .5, end[1] - rr * 1.2, end[0], end[1] + rr * 1.2), a, origin=tuple(end)); mouth = rotate(scale(Point(*end).buffer(rr), .5, 1.2), a, origin=tuple(end))
            art.ink(cuff | mouth, 6, (3, 5), join='round'); art.add(cuff | mouth, col); art.add(cuff - mv(cuff, -rr * .4, -rr * .6), dark); art.add(mouth, hi if hi != '#ffffff' else c['w']); art.add(scale(mouth, .68, .72), c['ink'])
        done = done | g.buffer(6)
    return art


# ---------- 4. liquid: the page's own marble, melting around the word ----------
def liquid(who):
    art = Art(who, 5); word = WORD[who]; c = art.c; big = len(word) < 4; h = 330; w = 300 if big else 196
    L = place(word, w, h, 52 if big else 26); W = L[-1][2] + L[-1][3]; m, s = 250, 3
    X, Y = np.meshgrid(np.arange(-m, W + m, s), np.arange(-m, h + m, s)); f = marble(X, Y, 2.2)
    # Pull the plane around before asking how far the letters are: the word sags and swirls.
    qx = X + 26 * np.sin(Y / 58 + 1) + 15 * np.sin(Y / 23 + X / 90); qy = Y + 24 * np.sin(X / 74) + 15 * np.sin(X / 31 + Y / 60) + 20 * f
    d = np.full(X.shape, 1e9)
    for _, strokes, *_ in L:
        lines = [LineString(rounder(st, 2)) for st in strokes]; dd = shapely.distance(shapely.MultiLineString(lines), shapely.points(qx, qy))
        d = np.minimum(d, dd)
    d = d - (44 if big else 31) * (1 + .22 * np.sin(X / 47 + 1) * np.cos(Y / 63))
    edge = d + 16 * f + 7 * np.sin(X / 26 + Y / 41)
    for lim, col in ((108, c['ink']), (96, c['a'][3]), (74, c['ink']), (66, c['p']), (47, c['a'][1]), (31, c['a'][4]), (22, c['ink'])): art.add(region(-edge, -lim, -m, -m, s), col)
    core = art.add(region(-d, 0, -m, -m, s), c['w'])
    low = region(np.minimum(-d + .3, (Y - h * .56) / 8 + 9 * f), 0, -m, -m, s); art.add(low, c['a'][3]); art.add(region(np.minimum(-d + .3, (Y - h * .74) / 8 + 8 * f), 0, -m, -m, s), c['a'][2])
    art.add((core - mv(core, 8, 10)).buffer(-1.8).buffer(1) & box(-m, h * .56, W + m, h + m), c['a'][4]); return art


# ---------- 5. blades: wildstyle, all points and arrows ----------
def blade(pts, w, p0, p1, n=20):
    """A stroke that swells and ends in a point (p = 0) or a slanted cut (p > 0)."""
    p = spline(pts, n); t = np.linspace(0, 1, len(p)); g = np.gradient(p, axis=0); g /= np.hypot(*g.T)[:, None]; N = np.column_stack([-g[:, 1], g[:, 0]])
    k = np.minimum(1, np.minimum(p0 + t * 3.4, p1 + (1 - t) * 3.4)) * (.78 + .34 * np.sin(np.pi * t)) * w / 2
    a, b = p + N * k[:, None], p - N * k[:, None]; return Polygon(np.vstack([a, b[::-1]])).buffer(0)
def arrow(tip, ang, s):
    g = poly((0, 0), (-1, -.78), (-.72, -.26), (-1.5, -.2), (-1.5, .2), (-.72, .26), (-1, .78)); g = scale(g, s, s, origin=(0, 0)); return mv(rotate(g, ang, origin=(0, 0)), *tip)
WILD = {
    'G': [([(1.12, .02), (.55, .0), (.02, .4), (.2, .98), (.8, 1.0), (.98, .6)], .0, .5), ([(1.2, .5), (.8, .52), (.42, .66)], .0, .0)],
    'R': [([(.0, 1.18), (.16, .6), (.12, -.12)], .0, .6), ([(-.2, .12), (.5, -.08), (1.02, .2), (.7, .5), (.1, .58)], .0, .2), ([(.3, .5), (.7, .82), (1.3, 1.12)], .5, .0)],
    'A': [([(-.18, 1.14), (.22, .6), (.56, -.18)], .0, .5), ([(.42, -.1), (.72, .5), (.98, 1.08)], .4, .4), ([(-.14, .6), (.4, .74), (1.14, .56)], .0, .0)],
    'T': [([(-.24, .24), (.4, .04), (1.26, -.08)], .0, .0), ([(.6, .02), (.42, .5), (.56, 1.22)], .5, .0)],
    'I': [([(.7, -.16), (.36, .4), (.5, 1.16)], .4, .0), ([(-.1, .1), (.5, .0), (1.1, .12)], .0, .0)],
    'O': [([(.62, -.14), (.06, .24), (.14, .84), (.6, 1.04)], .0, .3), ([(.4, 1.1), (.96, .8), (.96, .22), (.36, .0)], .0, .2)],
    'S': [([(1.2, .0), (.5, -.04), (.08, .26), (.5, .48), (.94, .68), (.6, 1.02), (-.2, 1.02)], .0, .0)],
    '2': [([(-.16, .34), (.3, -.06), (.86, .1), (.78, .5), (.06, 1.0)], .0, .4), ([(-.06, .92), (.5, .98), (1.26, .84)], .4, .0)],
    '1': [([(-.24, .44), (.2, .22), (.62, -.16)], .0, .5), ([(.6, -.14), (.46, .5), (.56, 1.1)], .6, .4), ([(-.2, 1.06), (.5, .98), (1.24, 1.1)], .0, .0)],
    'D': [([(.0, 1.14), (.18, .5), (.1, -.1)], .0, .5), ([(-.24, .02), (.6, -.06), (1.1, .4), (.84, .92), (-.1, 1.06)], .0, .0)],
    'N': [([(-.08, 1.2), (.14, .6), (.1, -.1)], .0, .5), ([(.02, -.04), (.5, .5), (.92, 1.06)], .5, .4), ([(.82, 1.08), (.86, .5), (1.12, -.26)], .4, .0)],
    'B': [([(.04, 1.12), (.18, .5), (.08, -.12)], .3, .5), ([(-.2, .06), (.5, -.08), (.9, .18), (.3, .48)], .0, .0), ([(.16, .46), (.8, .48), (1.08, .78), (.6, 1.06), (-.2, .98)], .2, .0)],
}
def blades(who):
    art = Art(who, 9); word = WORD[who]; c = art.c; big = len(word) < 4; h = 390; w = 310 if big else 200; sw = 104 if big else 76
    x, letters = 0, []
    for i, ch in enumerate(word):
        lw = w * WIDE.get(ch, 1); dy = (-14, 18, -6, 14, -20, 10)[i % 6]
        letters.append(unary_union([blade(np.array(p, float) * [lw, h] + [x, dy], sw * art.r.uniform(.9, 1.08), a, b) for p, a, b in WILD[ch]])); x += lw + (18 if big else 2)
    W = x
    ext = [unary_union([blade([(W * .06, h * .9), (-90, h * .72), (-150, h * .16)], sw * .7, .4, .7), arrow((-168, -20), -98, sw * 1.05)]),
           unary_union([blade([(W * .94, h * .2), (W + 100, h * .3), (W + 150, h * .82)], sw * .7, .4, .7), arrow((W + 164, h * 1.08), 80, sw * 1.05)]),
           unary_union([blade([(W * .3, h * 1.0), (W * .5, h * 1.3), (W * .8, h * 1.16)], sw * .5, .0, .6), arrow((W * .86, h * 1.1), -22, sw * .8)])]
    every = unary_union(letters + ext); solid = drag(every, -34, 46)
    art.add(unary_union([solid, every]).buffer(24, join_style='mitre', mitre_limit=3), c['w']); art.add(unary_union([solid, every]).buffer(13, join_style='mitre', mitre_limit=3), c['ink'])
    art.add(solid, c['b'][1]); art.add(solid - drag(every, -16, 22), c['b'][0])
    order = ext + [letters[i] for i in sorted(range(len(letters)), key=lambda i: ((i + 1) % 2, i))]
    for n, g in enumerate(order):
        e = n < len(ext); art.ink(g, 7, (3, 4)); art.add(g, c['p'] if e else c['a'][3])
        if not e:
            art.add(g & Polygon([(-400, h * .62), (W + 400, h * .4), (W + 400, h * 2), (-400, h * 2)]), c['a'][2]); art.add(g & Polygon([(-400, h * .86), (W + 400, h * .66), (W + 400, h * 2), (-400, h * 2)]), c['a'][1])
        art.add((g - mv(g, 9, 11)).buffer(-1.6).buffer(.8) & box(-400, -300, W + 400, h * .5), c['w'])
    return art


# ---------- 6. slab: one block, letters are only the cuts ----------
CUT = {'G': (1, [[(1.1, .34), (.36, .34), (.36, .68), (.7, .68)]], 'tl bl'), 'R': (1, [[(.36, .28), (.66, .28)], [(.5, 1.1), (.5, .7)], [(1.1, .52), (.78, .52)]], 'tr'), 'A': (1, [[(.5, .27), (.5, .44)], [(.5, 1.1), (.5, .72)]], 'tl tr'),
       'T': (.94, [[(-.1, .34), (.3, .34), (.3, 1.1)], [(1.1, .34), (.7, .34), (.7, 1.1)]], ''), 'I': (.42, [[(-.1, .24), (1.1, .24)]], ''), 'O': (1, [[(.5, .28), (.5, .72)]], 'tl tr bl br'),
       'S': (1, [[(1.1, .34), (.36, .34)], [(-.1, .67), (.64, .67)]], 'tl br'), '2': (1, [[(-.1, .34), (.64, .34)], [(1.1, .67), (.36, .67)]], 'tr bl'), '1': (.72, [], 'tl', [(-.1, .3, .28, .74), (.84, -.1, 1.1, .74)]),
       'D': (1, [[(.46, .28), (.46, .72)]], 'tr br'), 'N': (1, [[(.35, 1.1), (.35, .32)], [(.65, -.1), (.65, .68)]], ''), 'B': (1, [[(.36, .28), (.66, .28)], [(.36, .7), (.66, .7)], [(1.1, .49), (.84, .49)]], 'tr br'),
       'C': (1, [[(1.1, .5), (.4, .5)]], 'tl bl'), 'H': (1, [[(.5, -.1), (.5, .36)], [(.5, 1.1), (.5, .64)]], ''), 'L': (.84, [], 'bl', [(.46, -.1, 1.1, .68)])}
def slabs(word, w, h, gap, cut, chop=.2):
    x, out = 0, []
    for ch in word:
        k, cuts, corners, *gone = CUT[ch]; lw = w * k; g = box(0, 0, lw, h); q = chop * w
        for a, b, c, d in (gone[0] if gone else ()): g -= box(a * lw, b * h, c * lw, d * h)
        for t in corners.split():
            X, Y = (0 if 'l' in t else lw), (0 if 't' in t else h); sx, sy = (1 if X == 0 else -1), (1 if Y == 0 else -1); g -= Polygon([(X, Y), (X + q * sx, Y), (X, Y + q * sy)]).buffer(.01)
        for p in cuts: g -= LineString([(a * lw, b * h) for a, b in p]).buffer(cut / 2, cap_style='flat', join_style='mitre')
        out.append(mv(g, x, 0)); x += lw + gap
    return out, x - gap
def slab(who):
    art = Art(who, 2); c = art.c; word = dict(gratio='GRATIO', school21='SCHOOL21', danbot='DANBOT')[who]; w = 176 if len(word) < 7 else 142; h = 400
    L, W = slabs(word, w, h, 15, 20); m, s = 30, 3
    f = lambda x, y: (x + (h / 2 - y) * .2, (y - h / 2) * (.62 + .62 * np.abs(x / W - .46) ** 1.15 * 1.9) - (x / W - .5) * 70)
    L = [warp(g, f) for g in L]; every = unary_union(L); solid = drag(every, 44, 56)
    art.add(solid.buffer(26, join_style='mitre', mitre_limit=2), c['w']); art.add(solid.buffer(14, join_style='mitre', mitre_limit=2), c['ink']); art.add(solid, c['b'][1]); art.add(solid - drag(every, 20, 26), c['b'][0]); art.ink(every, 6)
    x0, y0, x1, y1 = every.bounds; X, Y = np.meshgrid(np.arange(x0 - 9, x1 + 9, s), np.arange(y0 - 9, y1 + 9, s)); F = marble(X, Y, 1.3, .8, 150); inside = shapely.contains_xy(every, X, Y); q = lambda v: np.quantile(F[inside], v)
    art.add(every, c['a'][3])
    for lv, col in ((.16, c['ink']), (.2, c['a'][1]), (.32, c['w']), (.44, c['a'][3]), (.66, c['ink']), (.7, c['p']), (.82, c['a'][4])): art.add(region(F, q(lv), x0 - 9, y0 - 9, s) & every, col)
    shine = art.add((every - mv(every, 7, 8)).buffer(-1.2).buffer(.6), c['w']); art.live = dict(letters=every, shine=shine); return art


# ---------- 7. orbit: the word bent into a wheel ----------
def orbit(who):
    art = Art(who, 4); c = art.c; word = dict(gratio='GRATIO', school21='SCHOOL21', danbot='DANBOT')[who]; L, W = slabs(word, 170, 300, 16, 22); W += 16
    lift = lambda t: 34 * np.cos(t * len(word))
    def f(x, y): t = x / W * 2 * math.pi - math.pi * .92; r = 330 - y * .72 + lift(t) * (1 - y / 300); return r * np.cos(t), r * np.sin(t)
    ring = [warp(g, f) for g in L]; every = unary_union(ring); hub = Point(0, 0).buffer(96)
    n = 2 * len(word); back = star(0, 0, 446, 352, n, .1); solid = drag(back, 22, 30); art.add(solid.buffer(16, join_style='mitre'), c['w']); art.add(solid.buffer(7, join_style='mitre'), c['ink']); art.add(back, c['b'][1])
    rays = unary_union([Polygon([(0, 0), (600 * math.cos(t), 600 * math.sin(t)), (600 * math.cos(t + .13), 600 * math.sin(t + .13))]) for t in np.arange(0, 2 * math.pi, .26)]); art.add(rays & back.buffer(-9), c['b'][2])
    art.ink(drag(every, 10, 14), 8); 
    for i, g in enumerate(ring):
        a, b = (c['a'][3], c['a'][1]) if i % 2 == 0 else (c['w'], c['ws']); art.add(g, a); art.add(g - mv(g, -9, -12), b)
    art.ink(hub, 7, (4, 6)); art.add(hub, c['w'])
    if who == 'gratio':
        for r, dx in ((78, 0), (54, 24), (30, 48)): art.add((Point(dx - 0, 30).buffer(r) - Point(dx, 30).buffer(r - 13)) & box(-200, -200, 200, 30), c['ink'])
    elif who == 'school21':
        for j, row in enumerate(('101', '010', '101')):
            for i, v in enumerate(row): art.add(box(-54 + i * 36, -54 + j * 36, -20 + i * 36, -20 + j * 36), c['a'][3] if v == '1' else c['ink'])
    else:
        for y in (-44, -12, 20): art.add(box(-58, y, 58, y + 24), c['ink']); art.add(Point(28, y + 12).buffer(6), c['p']); art.add(Point(44, y + 12).buffer(6), c['q'])
    return art


# ---------- 8. tag: one breath with a flat marker ----------
TAG = {'G': [[(.95, .1), (.45, -.05), (.02, .5), (.4, 1.02), (.9, .7), (.94, .44), (.5, .52)]], 'R': [[(.2, 1.1), (.24, .0)], [(-.1, .2), (.6, -.12), (.86, .24), (.24, .56), (.6, .72), (1.2, 1.12)]], 'A': [[(-.06, 1.1), (.5, -.1), (.78, 1.04)], [(-.1, .66), (1.0, .56)]],
       'T': [[(-.2, .1), (1.3, -.1)], [(.58, -.05), (.4, 1.1)]], 'I': [[(.6, .02), (.42, 1.06)]], 'O': [[(.6, .0), (.05, .4), (.3, 1.04), (.95, .6), (.6, -.02), (.3, .1)]], 'S': [[(1, .06), (.4, -.06), (.2, .3), (.8, .6), (.5, 1.06), (-.2, .9)]],
       'C': [[(.95, .1), (.3, .1), (.1, .7), (.5, 1.04), (.98, .8)]], 'H': [[(.2, -.1), (.08, 1.1)], [(-.04, .6), (.9, .42)], [(.94, -.14), (.74, 1.1)]], 'L': [[(.4, -.14), (.12, .94), (1.1, .9)]], '2': [[(.0, .2), (.6, -.08), (.8, .34), (.0, 1.0), (1.2, .94)]], '1': [[(.1, .3), (.66, -.1), (.46, 1.12)]],
       'D': [[(.24, 1.04), (.32, .0)], [(-.14, .1), (.7, .0), (.98, .5), (.6, 1.0), (-.08, 1.06)]], 'N': [[(.06, 1.1), (.24, -.02), (.72, 1.04), (.98, -.2)]], 'B': [[(.18, 1.08), (.3, -.04)], [(-.1, .08), (.76, .0), (.34, .46), (.94, .66), (.5, 1.06), (-.1, .98)]]}
def nib(p, w, ang, thin=.16):
    a = math.radians(ang); u = np.array([math.cos(a), math.sin(a)]) * w / 2; v = np.array([-u[1], u[0]]) * thin; q = np.array([u + v, u - v, -u - v, -u + v])
    return unary_union([Polygon(np.vstack([q + a_, q + b_])).convex_hull if False else shapely.MultiPoint(np.vstack([q + a_, q + b_])).convex_hull for a_, b_ in zip(p, p[1:])])
def tag(who):
    art = Art(who, 6); c = art.c; word = dict(gratio='GRATIO', school21='SCHOOL21', danbot='DANBOT')[who]; w = 170 if len(word) < 7 else 140; h = 300; x, G = 0, []
    for i, ch in enumerate(word):
        lw = w * (.5 if ch in 'I1' else 1); k = 1.25 if i == 0 else 1; 
        for st in TAG[ch]: G.append(nib(spline(np.array(st) * [lw * k, h * k] + [x, (h - h * k) * .6 - i * 9]), 58, -38))
        x += lw * k * (.86 if ch != 'I' else 1.2) + 6
    swash = nib(spline([(x + 20, h * .5 - 60), (x + 80, h * .9), (x * .6, h * 1.22), (-40, h * 1.3), (-90, h * 1.16), (x * .3, h * 1.24), (x * .9, h * 1.52)]), 50, -38)
    marks = [star(-70, 20, 52, 20, 4, .2), star(x + 90, -70, 40, 15, 4, .4)]; crown = Polygon([(w * .1, -96), (w * .0, -190), (w * .36, -140), (w * .6, -214), (w * .84, -146), (w * 1.24, -204), (w * 1.12, -104)])
    every = unary_union(G + [swash, crown] + marks); solid = drag(every, 18, 24)
    art.add(solid.buffer(17, join_style='round'), c['w']); art.add(solid.buffer(6, join_style='mitre', mitre_limit=2), c['ink']); art.add(solid, c['b'][1]); art.add(every, c['a'][3]); art.add(every & Polygon([(-400, h * .52), (x + 400, h * .3), (x + 400, 900), (-400, 900)]), c['a'][2])
    art.map(lambda X, Y: (X + (h - Y) * .1, Y - X * .06)); return art

# ---------- 9. grin: the word is somebody's teeth ----------
def grin(who):
    art = Art(who, 8); c = art.c; word = dict(gratio='GRATIO', school21='SCHOOL21', danbot='DANBOT')[who]; L, W = slabs(word, 170, 200, 9, 13, .16); R = 500
    mid = lambda t: -150 * np.abs(t) ** 1.8; half = lambda t: 128 * (1 - np.abs(t) ** 3.2) ** .6 + 16
    def f(x, y): t = (x / W * 2 - 1) * .985; return t * R, mid(t) + (y / 200 * 2 - 1) * half(t)
    T = np.linspace(-1, 1, 90); edge = lambda k, sg, wide: np.column_stack([T * (R + wide), mid(T) + sg * (half(T) + k)])
    mouth = lambda k: Polygon(np.vstack([edge(k, -1, k), edge(k, 1, k)[::-1]])).buffer(0)
    if who == 'gratio': head = unary_union([scale(Point(-150, -330).buffer(400), 1.05, .92), scale(Point(190, -300).buffer(330), 1.05, .98), Polygon(np.column_stack([T * 590, mid(T) + 160 + 60 * (1 - T ** 2)]).tolist() + [(560, -330), (-560, -330)]).buffer(30)])
    elif who == 'school21':
        s = 92; head = unary_union([box(i * s, -720 + a * s, (i + 1) * s, 240 - b * s) for i, a, b in zip(range(-7, 7), (4, 3, 2, 1, 1, 0, 1, 1, 0, 1, 1, 2, 3, 4), (4, 3, 2, 1, 1, 0, 0, 0, 0, 1, 1, 2, 3, 4))])
    else: head = Polygon([(-470, -690), (470, -690), (600, -560), (600, -120), (400, 170), (240, 235), (-240, 235), (-400, 170), (-600, -120), (-600, -560)])
    solid = drag(head, 30, 40); art.add(solid.buffer(24, join_style='mitre'), c['w']); art.add(solid.buffer(11, join_style='mitre'), c['ink']); art.add(head, c['a'][3]); art.add(head - mv(head, -46, -58), c['a'][1]); art.add((head - mv(head, 20, 24)).buffer(-2) & box(-900, -900, 300, -260), c['a'][4])
    if who == 'gratio':
        for k in (0, 1): art.add((scale(Point(-150, -330).buffer(330 - k * 66), 1.05, .92) - scale(Point(-150 + 8, -330 + 10).buffer(318 - k * 66), 1.05, .92)) & box(-700, -760, 80, -520), c['a'][1])
    if who == 'danbot':
        for y in (-650, -612): art.add(box(-400, y, 250, y + 18), c['a'][0])
        for x, col in ((320, c['p']), (380, c['q'])): art.ink(Point(x, -622).buffer(20), 7); art.add(Point(x, -622).buffer(20), col)
    art.ink(mouth(34), 0, fill=c['p'] if who != 'school21' else c['b'][1]); art.add(mouth(20), c['ink'])
    for i, g in enumerate(L):
        g = warp(g, f); art.add(g, c['w']); art.add(g - mv(g, -8, -11), c['ws'])
    lip = mouth(34); art.add(lip.buffer(8) - lip, c['ink'])
    for sx in (-1, 1):                                     # eyes, one idea per company
        x, y, rr = sx * 235, -330, 158 if sx < 0 else 132
        eye = Point(x, y).buffer(rr) if who == 'gratio' else box(x - rr, y - rr, x + rr, y + rr) if who == 'school21' else Polygon([(x - rr, y - rr * .6), (x - rr * .7, y - rr * .86), (x + rr, y - rr * .86), (x + rr, y + rr * .5), (x + rr * .7, y + rr * .78), (x - rr, y + rr * .78)])
        art.ink(eye, 11, (6, 9)); art.add(eye, c['w']); art.add(eye - mv(eye, 12, 15), c['ws'])
        if who == 'gratio':
            for k in (0, 1, 2): q = rr * (.8 - .25 * k); art.add(mv(Point(0, 0).buffer(q) - Point(0, 0).buffer(q - 20), x + rr * .1 * k, y + rr * .12 * k), c['ink'])
        elif who == 'school21':
            u = rr / 2.5
            for j, row in enumerate(('1111', '1001', '1001', '1111') if sx < 0 else ('1001', '0110', '0110', '1001')):
                for i, v in enumerate(row):
                    if v == '1': art.add(box(x - 2 * u + i * u, y - 2 * u + j * u, x - u + i * u, y - u + j * u), c['ink'])
        else:
            for k, col in enumerate((c['ink'], c['b'][1], c['ink'])): art.add(box(x - rr * .72, y - rr * .5 + k * rr * .4, x + rr * .72, y - rr * .24 + k * rr * .4), col)
    return art


# ---------- 10. echo: rings, and the word is where they flip ----------
def echo(who):
    art = Art(who, 10); c = art.c; word = dict(gratio='GRATIO', school21='S21', danbot='DANBOT')[who]; w = 210 if len(word) < 4 else 178; h = 420; L, W = slabs(word, w * (1.5 if len(word) < 4 else 1), h, 34, 42 if len(word) < 4 else 36, .26)
    f = lambda x, y: (x + (h / 2 - y) * .12 + 26 * np.sin(y / 70), (y - h / 2) * (1 + .26 * np.sin(x / W * math.pi)) + 34 * np.sin(x / W * 2 * math.pi + .6))
    every = unary_union([warp(g, f) for g in L]); cx, cy = {'gratio': (W * .8, h * .34), 'school21': (W * .5, 0), 'danbot': (W * .2, -h * .1)}[who]
    base = every.buffer(74, join_style='mitre' if who != 'gratio' else 'round', mitre_limit=2).buffer(-8); p = 30
    ring = (lambda r: Point(cx, cy).buffer(r, 48)) if who == 'gratio' else (lambda r: box(cx - r, cy - r, cx + r, cy + r)) if who == 'school21' else (lambda r: Polygon([(cx - r, cy - r * .5), (cx - r * .5, cy - r), (cx + r * .5, cy - r), (cx + r, cy - r * .5), (cx + r, cy + r * .5), (cx + r * .5, cy + r), (cx - r * .5, cy + r), (cx - r, cy + r * .5)]))
    rings = unary_union([ring(r + p / 2) - ring(r) for r in np.arange(p / 2, 1500, p)]) & base; flip = rings.symmetric_difference(every)
    solid = drag(base, 22, 30); art.add(solid.buffer(22, join_style='mitre', mitre_limit=2), c['w']); art.add(solid.buffer(9, join_style='mitre', mitre_limit=2), c['ink']); art.add(base, c['a'][3]); art.add(flip, c['ink'])
    art.add((flip & every).buffer(0), c['b'][1] if who != 'gratio' else '#c22f06'); art.add(every - flip, c['w'])
    art.live = dict(base=base, letters=every, centre=(cx, cy), pitch=p, colours=[c['a'][3], c['ink'], c['b'][1], c['w']]); return art

ALL = dict(crystal=crystal, blocks=blocks, hoses=hoses, liquid=liquid, blades=blades, slab=slab, orbit=orbit, tag=tag, grin=grin, echo=echo)
if __name__ == '__main__':
    import sys, pathlib
    st, who = sys.argv[1], sys.argv[2:] or list(PAL)
    home, used = pathlib.Path(__file__).parent, ('gratio-slab', 'school21-blocks', 'danbot-echo')
    site, spare = home.parent.parent / 'src/assets/sprays', home / 'unused'; spare.mkdir(exist_ok=True)
    for n in who:
        s, w, h = ALL[st](n).svg(.8 if st == 'hoses' else .3); ((site if f'{n}-{st}' in used else spare) / f'{n}-{st}.svg').write_text(s, newline='\n'); print(st, n, w, h, f'{len(s) // 1024} KB')
