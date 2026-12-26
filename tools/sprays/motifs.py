"""Pieces that start from what the project is, and leave everything else out. One each, and used once."""
import shapely.ops
from kit import *
from abstract import flatten, print_over, shade, skin, tribal
from layout import S, bone_rows, slab_rows
from styles import BIT

sq = 'mitre'
def word(t, x, y, w, h, cut=None, chop=.22, gap=None, turn=0):
    """Block letters in a box."""
    g = unary_union(slab_rows([t], W=w, H=h, gap=gap if gap is not None else max(6, w * .03), cut=cut or max(6, min(w / len(t), h) * .15), chop=chop, plain=True)[0]); return rotate(mv(g, x, y), turn, origin=(x + w / 2, y + h / 2))
def words(rows, x=0, y=0, w=S, h=S, gap=26, cut=None): return mv(unary_union(flatten(slab_rows(rows, W=w, H=h, gap=gap, vgap=gap, cut=cut, chop=.22, plain=True))), x, y)
def inked(art, g, col, w=7, join=sq): art.add(g.buffer(w, join_style=join, mitre_limit=2), art.c['ink']); return art.add(g, col)
def bar(x0, y0, x1, y1, r=0): return box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r) if r else box(x0, y0, x1, y1)
def band(a, b, w): return LineString([a, b]).buffer(w / 2, cap_style='flat')
def ell(x, y, rx, ry): return scale(Point(x, y).buffer(1, 48), rx, ry)
def sheet(w=620, h=800, fold=150): return poly((0, 0), (w - fold, 0), (w, fold), (w, h), (0, h)), poly((w - fold, 0), (w - fold, fold), (w, fold))


def road(art, **_):                                        # storona: which side is it
    c = art.c; w = 176; pts = [(730, 60), (150, 150), (90, 380), (700, 420), (690, 660), (60, 740)]; segs = list(zip(pts, pts[1:])); every = unary_union([band(a, b, w) for a, b in segs]); skin(art, drag(every, 24, 34), (12, c['ink'])); art.add(drag(every, 24, 34), c['a'][1])
    for i in (1, 3, 0, 2, 4):
        a, b = map(np.array, segs[i]); u = (b - a) / np.hypot(*(b - a)); v = np.array([-u[1], u[0]]); L = np.hypot(*(b - a)); g = band(a - u * 60, b + u * 60, w); art.add(g.buffer(8, join_style=sq), c['ink']); art.add(g, c['b'][1] if i % 2 else c['b'][0]); [art.add(band(a - u * 60 + v * s * w * .4, b + u * 60 + v * s * w * .4, 9), c['w']) for s in (-1, 1)]; [art.add(band(a + u * t, a + u * (t + 52), 15), c['a'][3]) for t in np.arange(-34, L + 10, 92)]

def hexes(art, **_):                                       # civ6ranked: the map
    c = art.c; R = 158; hx = lambda x, y, r=R: Polygon([(x + r * math.cos(i * math.pi / 3), y + r * math.sin(i * math.pi / 3)) for i in range(6)]); spots = [(400, 400)] + [(400 + 274 * math.cos(math.pi / 6 + i * math.pi / 3), 400 + 274 * math.sin(math.pi / 6 + i * math.pi / 3)) for i in range(6)]; every = unary_union([hx(x, y) for x, y in spots]); skin(art, drag(every, 0, 46), (13, c['ink'])); art.add(drag(every, 0, 46), c['b'][0])
    for k, (x, y) in enumerate(spots):
        g = hx(x, y, R - 5); bg, fg = [(c['w'], c['ink']), (c['q'], shade(c['q'], c['ink'], .5)), (c['b'][2], c['b'][1]), (c['a'][3], c['a'][1]), (c['q'], shade(c['q'], c['ink'], .5)), (c['b'][2], c['b'][1]), (c['a'][3], c['a'][1])][k]; art.add(g.buffer(7), c['ink']); art.add(g, bg)
        if k in (1, 4): art.add(unary_union([LineString([(x + t, y + d + 13 * math.sin(t / 21)) for t in range(-170, 171, 6)]).buffer(8) for d in range(-120, 130, 42)]) & g, fg)
        elif k in (2, 5): art.add(unary_union([poly((x + i * 74 + j % 2 * 37 - 34, y + j * 66 + 26), (x + i * 74 + j % 2 * 37, y + j * 66 - 30), (x + i * 74 + j % 2 * 37 + 34, y + j * 66 + 26)) for i in range(-3, 3) for j in range(-2, 3)]) & g, fg)
        elif k: art.add(unary_union([Point(x + i * 46 + j % 2 * 23, y + j * 40).buffer(9) for i in range(-4, 5) for j in range(-4, 5)]) & g, fg)
    for (x, y), ch in zip([spots[4], spots[6], spots[3], spots[1]], 'CIV6'): w = 25 if ch == 'I' else 62; inked(art, word(ch, x - w, y - 74, w * 2, 148, 22), c['w'], 13)
    crown = poly((330, 456), (314, 348), (362, 392), (400, 320), (438, 392), (486, 348), (470, 456)); art.add(crown, c['a'][2])

def insignia(art, **_):                                    # civ6ranked: the rank
    c = art.c; tribal(art, [], hooks=[([(400, 330), (640, 180), (830, -60)], 92), ([(400, 420), (700, 400), (880, 190)], 82), ([(410, 510), (640, 590), (850, 480)], 74)], spine=((400, -60), (400, 700), 66))
    for k, col in enumerate((c['p'], c['w'], c['p'])): y = 600 + k * 112; g = poly((150, y - 90), (400, y + 60), (650, y - 90), (650, y - 18), (400, y + 132), (150, y - 18)); art.add(g.buffer(13, join_style=sq), c['ink']); art.add(g, col)
    plate = box(196, 372, 604, 540); art.add(plate.buffer(24, join_style=sq), c['ink']); art.add(plate.buffer(12, join_style=sq), c['p']); art.add(plate, c['ink']); art.add(word('CIV6', 220, 394, 360, 124, 22), c['w'])

def cards(art, **_):                                       # profile-card: a hand of them
    c = art.c; base = bar(-215, -640, 215, 0, 46)
    for t, col, k in ((-34, c['b'][1], 0), (-13, c['p'], 1), (8, c['a'][1], 2), (29, c['w'], 3)):
        put = lambda g: mv(rotate(g, t, origin=(0, 90)), 400, 760); inked(art, put(base), col, 12, 'round'); art.add(put(bar(-215, -640, 215, -470, 46) | box(-215, -540, 215, -440)) & put(base), shade(col, c['ink'], .34) if k < 3 else c['a'][3]); av = Point(-90, -440).buffer(92); inked(art, put(av), c['w'] if k < 3 else c['b'][2], 13)
        if k == 3: art.add(put(word('P', -138, -496, 96, 112, 18)), c['w']); inked(art, put(Point(-24, -376).buffer(26)), c['p'], 10); [art.add(put(bar(-170, y, x, y + 28, 14)), col2) for y, x, col2 in ((-306, 60, c['ink']), (-250, 150, c['a'][4]), (-206, 110, c['a'][4]), (-130, -20, c['b'][2]))]; art.add(put(bar(0, -130, 150, -102, 14)), c['a'][3])

def bust(art, **_):                                        # profile-card: everybody's avatar
    c = art.c; area = bar(0, 0, 800, 800, 120); skin(art, drag(area, 18, 26), (13, c['ink'])); art.add(area, c['a'][3]); art.add(unary_union([Point(400, 330).buffer(r) - Point(400, 330).buffer(r - 26) for r in range(230, 800, 62)]) & area, c['a'][1]); body = (Point(400, 320).buffer(168) | ell(400, 860, 330, 330)) & area; art.add(body.buffer(12) & area, c['ink']); art.add(body, c['w']); dots = []
    for i in range(-2, 30):
        for j in range(-2, 34): x, y = i * 30 + j % 2 * 15, j * 26; r = 15.5 * min(1, max(0, (x - 180) / 560 + (y - 260) / 1500)) ** .8; r > 2 and dots.append(Point(x, y).buffer(r, 6))
    art.add(unary_union(dots) & body, c['b'][1]); inked(art, Point(676, 676).buffer(88), c['p'], 26)

def keys(art, **_):                                        # keyboard: eight letters, one of them down
    c = art.c; T = lambda g, up: affine_transform(g, [1, -.34, 0, .8, 272, -up]); rows = ['#KEY', 'BO##', '#ARD', '####']; u = 200
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            down = (i, j) == (2, 0); up = 12 if down else 74; g = bar(i * u + 9, j * u * 1.16 + 9, i * u + u - 9, j * u * 1.16 + u * 1.16 - 9, 26); top = T(g, up); solid = drag(top, 0, up + 26); col = c['p'] if down else (c['a'][3], c['b'][1], c['q'])[(i * 2 + j) % 3] if ch == '#' else c['w']; inked(art, solid, shade(col, c['ink'], .55), 9); art.add(top.buffer(4), c['ink']); art.add(top, col)
            if ch != '#': art.add(T(word(ch, i * u + 46, j * u * 1.16 + 46, u - 92, u * 1.16 - 92, 22), up), c['ink'])
    sil = unary_union([g for g, _ in art.items]); art.items.insert(0, (sil.buffer(9, join_style='round'), c['ink']))

def cap(art, **_):                                         # keyboard: just the one
    c = art.c; o, i = [(0, 0), (800, 0), (800, 800), (0, 800)], [(110, 50), (690, 50), (690, 610), (110, 610)]; every = Polygon(o).buffer(30); skin(art, drag(every, 0, 40), (14, c['ink'])); art.add(drag(every, 0, 40), c['b'][0])
    for k, col in enumerate((c['w'], c['a'][1], c['a'][0], c['a'][2])): art.add(Polygon([o[k], o[(k + 1) % 4], i[(k + 1) % 4], i[k]]).buffer(30, join_style='round') & every, col)
    for k in range(4): art.add(LineString([o[k], i[k]]).buffer(5) & every, c['ink'])
    face = Polygon(i).buffer(24); art.add(face.buffer(9), c['ink']); art.add(face, c['a'][3]); g = word('K', 210, 120, 380, 420, 74, .1); art.add(drag(g, 14, 18), c['ink']); art.add(g, c['p'])

SHAPES = [[(0, 0), (1, 0), (2, 0), (3, 0)], [(0, 0), (1, 0), (0, 1), (1, 1)], [(0, 0), (1, 0), (2, 0), (1, 1)], [(1, 0), (2, 0), (0, 1), (1, 1)], [(0, 0), (1, 0), (1, 1), (2, 1)], [(0, 0), (0, 1), (1, 1), (2, 1)], [(2, 0), (0, 1), (1, 1), (2, 1)]]
def turns(s):
    out = []
    for _ in range(4): s = [(-y, x) for x, y in s]; m = min(s, key=lambda p: (p[1], p[0])); t = sorted((x - m[0], y - m[1]) for x, y in s); t in out or out.append(t)
    return out
def pack(free, r):
    """Fills a shape with tetrominoes, or gives up on it."""
    if not free: return []
    x, y = min(free, key=lambda p: (p[1], p[0])); options = [(k, t) for k, s in enumerate(SHAPES) for t in turns(s)]; r.shuffle(options)
    for k, t in options:
        cells = {(x + a, y + b) for a, b in t}
        if cells <= free:
            rest = pack(free - cells, r)
            if rest is not None: return [(k, cells), *rest]
    return None
def stacked(art, **_):                                     # tetris: one more, and the wall is gone
    c = art.c; u = 100; hole = {(3, 2), (4, 2), (5, 2), (4, 3)}; free = {(i, j) for i in range(8) for j in range(8)} - hole; pieces = pack(free, art.r); g = lambda cells: unary_union([box(i * u, j * u, i * u + u, j * u + u) for i, j in cells]).buffer(.1); cols = [c['a'][3], c['p'], c['b'][2], c['q'], c['a'][1], c['w'], c['b'][1]]; skin(art, box(0, 0, 800, 800), (18, c['ink'])); art.add(box(0, 0, 800, 800), c['ink'])
    for k, cells in pieces: p = g(cells).buffer(-6, join_style=sq); art.add(p, cols[k]); k % 2 and art.add(unary_union([band((-100, q), (900, q - 1000), 9) for q in range(0, 1900, 38)]) & p, shade(cols[k], c['ink'], .4))
    p = rotate(mv(g(hole), 26, -214), 9); art.add(drag(p, 16, 22).buffer(11, join_style=sq), c['ink']); art.add(drag(p, 16, 22), c['ws']); art.add(p, c['w'])

def drop(art, **_):                                        # tetris: down it goes
    c = art.c; u = 250; T = unary_union([box(0, 340, 3 * u, 340 + u), box(u, 340 + u, 2 * u, 340 + 2 * u)]); trails = [(x, w, h) for x, w, h in ((0, 60, 290), (74, 34, 180), (126, 80, 330), (226, 40, 240), (284, 90, 340), (394, 30, 200), (440, 70, 310), (528, 46, 150), (590, 100, 300), (706, 44, 220))]; bars = unary_union([box(x, 340 - h, x + w, 340) for x, w, h in trails]); skin(art, drag(T, 34, 44) | bars, (15, c['ink'])); art.add(drag(T, 34, 44), c['b'][0])
    for k, (x, w, h) in enumerate(trails): art.add(box(x, 340 - h, x + w, 342), (c['b'][2], c['a'][3], c['p'], c['w'])[k % 4])
    for i, j in ((0, 0), (1, 0), (2, 0), (1, 1)): x, y = i * u, 340 + j * u; art.add(box(x + 5, y + 5, x + u - 5, y + u - 5).buffer(6, join_style=sq), c['ink']); art.add(box(x + 7, y + 7, x + u - 7, y + u - 7), c['b'][1]); art.add(box(x + 44, y + 44, x + u - 44, y + u - 44), c['b'][2]); art.add(poly((x + 7, y + 7), (x + u - 7, y + 7), (x + u - 44, y + 44), (x + 44, y + 44)), shade(c['b'][2], c['w'], .5)); art.add(poly((x + 7, y + u - 7), (x + u - 7, y + u - 7), (x + u - 44, y + u - 44), (x + 44, y + u - 44)), c['b'][0])

def pencils(art, **_):                                     # blog: what it is written with
    c = art.c
    def pencil(a, b, w, col):
        a, b = np.array(a, float), np.array(b, float); u = (b - a) / np.hypot(*(b - a)); v = np.array([-u[1], u[0]]) * w / 2; q = b - u * w * 1.25; body = Polygon([a + v, a - v, q - v, q + v]); tip = Polygon([q + v, q - v, b]); art.add((body | tip).buffer(9, join_style=sq, mitre_limit=2), c['ink']); art.add(body, col); art.add(Polygon([a + v, a + v * .34, q + v * .34, q + v]), shade(col, c['w'], .5)); art.add(Polygon([a - v, a - v * .34, q - v * .34, q - v]), shade(col, c['ink'], .4)); art.add(tip, c['w']); art.add(Polygon([b, b - u * w * .5 + v * .4, b - u * w * .5 - v * .4]), c['ink']); art.add(Polygon([a + v, a - v, a - v + u * w * .5, a + v + u * w * .5]), c['q']); art.add(band(a + u * w * .5, a + u * w * .66, w), c['ink'])
    pencil((190, 860), (170, -60), 150, c['a'][3]); pencil((110, 40), (760, 236), 132, c['p']); pencil((800, 210), (230, 440), 124, c['a'][2]); pencil((200, 420), (850, 600), 132, c['p']); pencil((880, 600), (120, 830), 128, c['a'][3]); sil = unary_union([g for g, _ in art.items]); art.items[:0] = [(drag(sil, 20, 28).buffer(5), c['ink'])]

def columns(art, **_):                                     # blog: the front page
    c = art.c; page = box(0, 0, 700, 800); art.add(mv(page, 34, 34).buffer(12, join_style=sq), c['ink']); art.add(mv(page, 34, 34), c['b'][1]); inked(art, page, c['w'], 12); art.add(box(0, 0, 700, 214), c['a'][2]); art.add(word('BLOG', 36, 34, 628, 148, 30), c['w']); art.add(box(0, 214, 700, 226), c['ink']); art.add(box(36, 262, 430, 560), c['p']); art.add(Point(236, 412).buffer(118), c['a'][1]); art.add(unary_union([box(36, y, 430, y + 11) for y in range(270, 560, 24)]) & Point(236, 412).buffer(118), c['p']); r = art.r
    for x0, x1, y0, y1 in ((464, 664, 262, 760), (36, 216, 596, 760), (250, 430, 596, 760)): [art.add(box(x0, y, x1 - (r.randint(20, 110) if k % 5 == 4 else 0), y + 15), c['ink'] if k % 5 else c['a'][2]) for k, y in enumerate(range(y0, y1, 29))]
    art.map(lambda x, y: (x + y * .07, y - x * .08))

def deck(art, **_):                                        # brc-portfolio: the board
    c = art.c; T = lambda g: rotate(g, -45, origin=(0, 0)); long = LineString([(-390, 0), (390, 0)]).buffer(150); [inked(art, T(bar(x - 52, y - 40, x + 52, y + 40, 20)), c['w'], 12) for x in (-300, 300) for y in (-172, 172)]; skin(art, T(drag(long, 14, 26)), (13, c['ink'])); art.add(T(drag(long, 14, 26)), c['b'][0]); art.add(T(long), c['a'][3])
    for k, (x, col) in enumerate(((-540, c['b'][2]), (-440, c['ink']), (-410, c['p']), (300, c['ink']), (330, c['a'][1]), (430, c['q']))): art.add(T(poly((x, -170), (x + (30 if col == c['ink'] else 100), -170), (x - 60 + (30 if col == c['ink'] else 100), 170), (x - 60, 170))) & T(long), col)
    g = word('BRC', -290, -112, 560, 224, 40); art.add(T(g.buffer(9, join_style=sq)), c['ink']); art.add(T(g), c['w']); [art.add(T(Point(x + dx, y).buffer(10)), c['ink']) for x in (-440, 420) for dx in (-22, 22) for y in (-26, 26)]

def paint(art, **_):                                       # brc-portfolio: its own liquid, let into the letters
    c = art.c; E = words(['BRC', 'PORT', 'FOLIO'], gap=16); E = warp(E, lambda x, y: (x + 26 * np.sin(y / 118), y + 26 * np.sin(x / 122 + 1))); solid = drag(E, 30, 40); skin(art, solid, (13, c['ink'])); art.add(solid, c['b'][1]); art.add(E.buffer(6, join_style=sq), c['ink']); X, Y = np.meshgrid(np.arange(-50, 860, 4), np.arange(-50, 860, 4)); F = marble(X, Y, 1.3, .92, 210); art.add(E, c['a'][3]); q = np.quantile(F, (.2, .27, .42, .5, .64, .7, .84))
    for v, col in zip(q, (c['p'], c['p'], c['w'], c['w'], c['a'][3], c['a'][2], c['a'][1])): art.add(region(F, v, -50, -50, 4) & E, col)

def lcd(art, **_):                                         # krosh: the smallest screen that still takes commands
    c = art.c; n = 22; u = 32; area = bar(-70, -70, n * u + 70, n * u + 70, 60); skin(art, drag(area, 0, 40), (13, c['ink'])); art.add(drag(area, 0, 40), c['b'][0]); art.add(area, c['b'][1]); art.add(box(-22, -22, n * u + 22, n * u + 22).buffer(8), c['ink']); art.add(box(-22, -22, n * u + 22, n * u + 22), c['a'][3]); on = set()
    for t, x0, y0 in (('KRO', 2, 3), ('SH', 2, 12)):
        x = x0
        for ch in t: on |= {(x + i, y0 + j) for j, row in enumerate(BIT[ch].split()) for i, v in enumerate(row) if v == '1'}; x += 6
    on |= {(14 + i, 12 + j) for i in range(5) for j in range(6)}; on |= {(i, 20) for i in range(2, 20, 2)}; cell = lambda i, j: box(i * u + 3, j * u + 3, i * u + u - 3, j * u + u - 3); art.add(unary_union([cell(i, j) for i in range(n) for j in range(n) if (i, j) not in on]), shade(c['a'][3], c['a'][2], .42)); art.add(unary_union([mv(cell(i, j), 7, 7) for i, j in on]), c['a'][2]); art.add(unary_union([cell(i, j) for i, j in on]), c['a'][0])

def prompt(art, **_):                                      # krosh: go on
    c = art.c; a, b = LineString([(110, 120), (430, 400), (110, 680)]), LineString([(470, 690), (760, 690)]); step = 19; cols = [c['ink'], c['w'], c['ink'], c['a'][3], c['ink'], c['p'], c['ink'], c['a'][3]]
    for k, col in enumerate(cols): art.add(unary_union([g.buffer(step * (7.4 - k * .92), join_style=sq, cap_style='square', mitre_limit=3) for g in (a, b)]), col)

def net(art, **_):                                         # korob: taken apart, it still says so
    c = art.c; u = 268; at = {'K': (1, 0), 'O': (0, 1), 'R': (1, 1), '0': (2, 1), 'B': (1, 2)}; T = lambda i, j, pts: Polygon([(i * u + x * u, j * u + y * u) for x, y in pts]); tabs = [T(1, 0, p) for p in (((0, 0), (1, 0), (.84, -.2), (.16, -.2)), ((0, .06), (0, .94), (-.24, .8), (-.24, .2)), ((1, .06), (1, .94), (1.24, .8), (1.24, .2)))] + [T(1, 2, p) for p in (((0, 1), (1, 1), (.84, 1.2), (.16, 1.2)), ((0, .06), (0, .94), (-.24, .8), (-.24, .2)), ((1, .06), (1, .94), (1.24, .8), (1.24, .2)))] + [T(0, 1, ((0, .06), (0, .94), (-.12, .8), (-.12, .2))), T(2, 1, ((1, .06), (1, .94), (1.12, .8), (1.12, .2)))]; faces = {k: T(i, j, ((0, 0), (1, 0), (1, 1), (0, 1))) for k, (i, j) in at.items()}; every = unary_union(tabs + list(faces.values())); skin(art, drag(every, 18, 26), (13, c['ink'])); art.add(drag(every, 18, 26), c['a'][0])
    for g in tabs: art.add(g, c['a'][1]); art.add(unary_union([box(x, -200, x + 9, 1000) for x in range(-200, 1100, 24)]) & g.buffer(-12), c['a'][2])
    for k, g in faces.items(): art.add(g, c['a'][4] if k == 'R' else c['a'][3]); x, y, _, _ = g.bounds; art.add(word('O' if k == '0' else k, x + 52, y + 46, u - 104, u - 92, 34), c['b'][1] if k == 'R' else c['ink'])
    for g in faces.values(): e = g.exterior; art.add(unary_union([shapely.ops.substring(e, d, d + 20).buffer(3.5, cap_style='flat') for d in np.arange(0, e.length, 34)]), c['ink'])

def nested(art, **_):                                      # korob: a box in a box in a box
    c = art.c; k = math.sqrt(3) / 2; hexagon = lambda r: [(400 + r * x, 400 + r * y) for x, y in ((0, -1), (k, -.5), (k, .5), (0, 1), (-k, .5), (-k, -.5))]; skin(art, drag(Polygon(hexagon(430)), 0, 30), (14, c['ink']))
    for n, r in enumerate((430, 344, 258, 172, 86)):
        h = hexagon(r); m = (400, 400); three = [Polygon([m, h[5], h[0], h[1]]), Polygon([m, h[1], h[2], h[3]]), Polygon([m, h[3], h[4], h[5]])] if n % 2 == 0 else [Polygon([m, h[0], h[1], h[2]]), Polygon([m, h[2], h[3], h[4]]), Polygon([m, h[4], h[5], h[0]])]; tones = (c['a'][4], c['a'][1], c['a'][3]) if n % 2 == 0 else (c['b'][2], c['b'][1], c['b'][0]); art.add(Polygon(h).buffer(6), c['ink']); [art.add(g.buffer(-2.5, join_style=sq), t) for g, t in zip(three, tones)]

def checks(art, **_):                                      # todo-tracker: nearly there
    c = art.c; u = 205; mark = {(0, 0): 'T', (1, 0): 'O', (2, 1): 'D', (3, 1): 'O'}; done = {(3, 0), (0, 1), (1, 2), (2, 2), (0, 3), (3, 3)}; every = box(-12, -12, 4 * u + 4, 4 * u + 4); skin(art, every, (14, c['ink'])); art.add(every, c['ink'])
    for j in range(4):
        for i in range(4):
            x, y = i * u, j * u; art.add(box(x + 4, y + 4, x + u - 12, y + u - 12), (c['b'][1] if (i + j) % 2 else c['b'][2]) if (i, j) in mark else c['a'][3] if (i, j) in done else c['w'])
            if (i, j) in mark: art.add(word(mark[i, j], x + 36, y + 32, 122, 130, 24), c['w'])
    for i, j in done: x, y = i * u, j * u; g = LineString([(x + 32, y + 104), (x + 84, y + 158), (x + 190, y - 10)]).buffer(21, cap_style='flat', join_style=sq); art.add(g.buffer(9, join_style=sq), c['ink']); art.add(g, c['p'])

def barbell(art, **_):                                     # gym-backend: load on both sides
    c = art.c; plates = [(-150, 56, 380), (-84, 68, 620), (-6, 80, 880)]; rod = box(-200, 372, 1000, 428); every = [(x, w, h) for x, w, h in plates] + [(800 - x - w, w, h) for x, w, h in plates]; art.add(rod.buffer(11, join_style=sq), c['ink']); art.add(rod, c['b'][2])
    for n, (x, w, h) in enumerate(every): g = bar(x, 400 - h / 2, x + w, 400 + h / 2, 18); inked(art, g, (c['p'], c['b'][1], c['a'][2])[n % 3], 11, 'round'); [art.add(box(x + 18, y, x + w - 18, y + 9), c['ink'] if n % 3 != 1 else c['a'][3]) for y in np.arange(400 - h / 2 + 34, 400 + h / 2 - 34, 25)]
    for i, ch in enumerate('GYM'): g = word(ch, 92 + i * 210, 110, 196, 580, 48, .3); inked(art, g, (c['a'][3], c['w'], c['a'][3])[i], 11)

def kettle(art, **_):                                      # gym-backend: a database, but heavier
    c = art.c; h = LineString([(230, 330), (170, 130), (260, -20), (540, -20), (630, 130), (570, 330)]).buffer(56, join_style='round'); cyl = box(60, 330, 740, 800) | ell(400, 800, 340, 92) | ell(400, 330, 340, 92); skin(art, drag(h | cyl, 18, 26), (13, c['ink'])); art.add(drag(h | cyl, 18, 26), c['b'][0]); art.add(h, c['b'][2]); art.add(h - mv(h, -16, -20), c['b'][1]); art.add(cyl.buffer(9), c['ink'])
    for n, y in enumerate((330, 487, 644)): g = box(60, y, 740, y + 156) | ell(400, y + 156, 340, 92); art.add(g.buffer(7), c['ink']); art.add(g, (c['a'][3], c['a'][2], c['a'][1])[n]); art.add(unary_union([box(x, 0, x + 11, 1000) for x in range(520, 760, 26)]) & g, shade((c['a'][3], c['a'][2], c['a'][1])[n], c['ink'], .4)); art.add(ell(400, y, 340, 92).buffer(6), c['ink']); art.add(ell(400, y, 340, 92), c['a'][4] if n == 0 else c['a'][0]); art.add(Point(150, y + 128).buffer(19), c['p'])
    art.add(ell(400, 330, 250, 58), c['ink']); art.add(warp(word('GYM', 0, 0, 380, 92, 18), lambda x, y: (x + 210, y + 420 + 34 * np.cos((x - 190) / 190 * 1.2))), c['w'])

def windows(art, **_):                                     # cuta: the console, dressed up
    c = art.c
    for n, (x, y, w, h, col) in enumerate(((180, 0, 620, 520, c['b'][1]), (0, 130, 560, 500, c['p']), (120, 300, 680, 520, c['a'][3]))):
        g = box(x, y, x + w, y + h); art.add(drag(g, 14, 18).buffer(11, join_style=sq), c['ink']); art.add(g, c['ink']); art.add(box(x, y, x + w, y + 62), col); [art.add(box(x + w - 48 * (k + 1), y + 18, x + w - 48 * (k + 1) + 28, y + 46), c['ink']) for k in range(3)]; inside = box(x + 10, y + 74, x + w - 10, y + h - 10); art.add(inside, (c['b'][0], c['w'], c['w'])[n])
        if n == 0: art.add(unary_union([Point(i * 34, j * 34).buffer(8) for i in range(32) for j in range(32)]) & inside, c['q'])
        if n == 1: art.add(unary_union([band((-300, q), (1000, q - 1300), 17) for q in range(0, 2300, 48)]) & inside, c['a'][3])
    g = word('CUTA', 164, 420, 592, 270, 50); slats = unary_union([box(0, y, 900, y + 15) for y in range(400, 720, 27)]); art.add(g, c['a'][2]); art.add(slats & g, c['a'][1]); art.add(poly((164, 726), (196, 748), (164, 770)), c['ink']); art.add(box(212, 740, 330, 756), c['a'][2])

def scan(art, **_):                                        # cuta: only the beam knows what it says
    c = art.c; t = np.linspace(0, 2 * math.pi, 160); se = lambda r: Polygon([(400 + r * np.sign(math.cos(a)) * abs(math.cos(a)) ** .46, 400 + r * np.sign(math.sin(a)) * abs(math.sin(a)) ** .46) for a in t]); skin(art, drag(se(430), 0, 34), (13, c['ink'])); art.add(drag(se(430), 0, 34), c['a'][1]); art.add(se(430), c['a'][3]); art.add(se(380), c['ink']); E = words(['CU', 'TA'], 120, 120, 560, 560, 34); lines = []; hot = []
    for y in range(34, 780, 28): bow = lambda x, y_: (x, y_ + (y - 400) * .06 * np.cos((x - 400) / 260)); lines.append(warp(box(10, y - 3, 790, y + 3), bow)); hot.append(warp(box(10, y - 11.5, 790, y + 11.5), bow))
    art.add(unary_union(lines) & se(366), c['b'][2]); art.add(unary_union(hot) & E.buffer(2) & se(366), c['w'])

def petals(art, **_):                                      # cvet: colour, and also flower
    c = art.c; hue = ['#ff4d6d', '#ff9f1c', '#ffe14d', '#4fd66b', '#3fb8ff', '#8f7bff', '#ff7ad1', '#ff5fa0']; P = [rotate(ell(400, 190, 118, 232), k * 45, origin=(400, 400)) for k in range(8)]; every = unary_union(P); skin(art, every, (24, c['ink']), (11, c['w']), join='round'); [art.add(g, h) for g, h in zip(P, hue)]
    for k in range(8): art.add(P[k] & P[(k + 1) % 8], print_over(hue[k], hue[(k + 1) % 8]))
    for k in range(8): art.add(P[k] & P[(k + 1) % 8] & P[(k + 2) % 8], c['ink'])
    art.add(Point(400, 400).buffer(74), c['w']); art.add(Point(400, 400).buffer(40), c['ink'])

def swatches(art, **_):                                    # cvet: pick one
    c = art.c; hue = ['#5b2bd1', '#2f7bff', '#1fbf8f', '#ffd52e', '#ff8a1f', '#ff3b5c']; base = bar(-74, -760, 74, 60, 24)
    for k, h in enumerate(hue): put = lambda g, k=k: mv(rotate(g, -44 + k * 17.5, origin=(0, 0)), 400, 790); inked(art, put(base), c['w'], 10, 'round'); art.add(put(bar(-74, -760, 74, -120, 24)), h); [art.add(put(box(-74, y, 74, y + 118)), shade(h, c['w'] if n else c['ink'], .32)) for n, y in enumerate((-560, -300))]; k and k < 5 and art.add(put(word('CVET'[k - 1], -46, -724, 92, 118, 20)), c['ink'] if k in (3, 4) else c['w'])
    art.add(Point(400, 790).buffer(24), c['ink']); art.add(Point(400, 790).buffer(10), c['w'])

def waveform(art, **_):                                    # slova: say it, and it looks like this
    c = art.c; E = word('SLOVA', 20, 210, 760, 380, 46, .2, 22); n = 40; r = art.r; env = [min(1, .34 + .62 * abs(math.sin(k * .33 + .5)) * abs(math.sin(k * .117 + .7)) + r.uniform(0, .16)) for k in range(n)]; bars = [box(k * 20 + 3, 400 - 400 * e, k * 20 + 17, 400 + 400 * e) for k, e in enumerate(env)]; sil = unary_union([box(k * 20 - 1, 400 - 400 * max(e, .56) - 16, k * 20 + 21, 400 + 400 * max(e, .56) + 16) for k, e in enumerate(env)]); skin(art, sil, (16, c['p'])); art.add(sil.buffer(3), c['ink'])
    for k, g in enumerate(bars): art.add(g - E.buffer(9, join_style=sq), c['a'][2] if k % 2 else c['a'][3]); art.add(box(k * 20 + 1, 0, k * 20 + 19, 800) & E, c['w'])

def speech(art, **_):                                      # slova: words around words
    c = art.c; base = box(120, 120, 690, 530); cols = [c['ink'], c['w'], c['ink'], c['a'][3], c['ink'], c['a'][1], c['ink'], c['p']]
    for k, col in enumerate(cols): d = 132 - k * 17.5; art.add(base.buffer(d, join_style='round') | Polygon([(190 - d * .4, 520), (400 + d * .5, 520), (110 - d * .55, 800 + d * .5)]).buffer(d * .3), col)
    inked(art, words(['SLO', 'VA'], 128, 118, 552, 420, 24), c['w'], 11)

def lines(art, **_):                                       # cv: a page that says what it is
    c = art.c; page, fold = sheet(700, 800, 170); art.add(drag(page, 24, 32).buffer(13, join_style=sq), c['ink']); art.add(drag(page, 24, 32), c['b'][1]); art.add(page, c['w']); E = words(['CV'], 60, 230, 580, 470, 30, 84); r = art.r
    for k, y in enumerate(range(60, 760, 35)): end = (470 if y < 170 else 640) - (r.choice([0, 0, 60, 150]) if k % 4 == 3 else 0); art.add(box(60, y, end, y + 20) - E.buffer(8), c['a'][3]); art.add(box(0, y - 3, 700, y + 25) & E, c['b'][1] if k % 2 else c['b'][2])
    art.add(fold.buffer(8, join_style=sq), c['ink']); art.add(fold, c['a'][2])

def plaster(art, **_):                                     # nikita-2016: it still runs
    c = art.c; N = word('N', 0, 0, 800, 800, 118, .16); cuts = [((-100, 260), (900, 120)), ((240, -100), (420, 900)), ((-100, 700), (900, 520)), ((620, -100), (760, 900))]; parts = [N]
    for a, b in cuts: parts = [q for p in parts for q in shapely.ops.split(p, LineString([a, b])).geoms if q.area > 60]
    parts = [mv(p, (p.centroid.x - 400) * .09, (p.centroid.y - 400) * .09) for p in parts]; every = unary_union(parts); skin(art, drag(every, -24, 32), (13, c['ink'])); art.add(drag(every, -24, 32), c['b'][1]); [inked(art, p, (c['b'][2], c['w'], c['b'][2], c['p'])[k % 4], 5) for k, p in enumerate(parts)]
    for t in (38, -38): g = rotate(bar(40, 316, 760, 484, 84), t); art.add(g.buffer(12), c['ink']); art.add(g, c['a'][3]); pad = rotate(box(300, 316, 500, 484), t); art.add(pad, c['a'][4]); art.add(rotate(unary_union([Point(x, y).buffer(8) for x in (110, 160, 210, 590, 640, 690) for y in (356, 400, 444)]), t, origin=(400, 400)), c['a'][1])
    art.add(unary_union([Point(400 + i * 36, 400 + j * 36).buffer(9) for i in (-1, 0, 1) for j in (-1, 0, 1)]), c['a'][1])

def atom(art, **_):                                        # ikota: react, repeated
    c = art.c; ring = lambda t: rotate(ell(400, 400, 440, 168) - ell(400, 400, 396, 124), t, origin=(400, 400)); R = [ring(t) for t in (0, 60, 120)]; half = [rotate(box(-200, 400, 1000, 1000), t, origin=(400, 400)) for t in (0, 60, 120)]; skin(art, unary_union(R + [Point(400, 400).buffer(196)]), (22, c['ink'])); stripes_ = lambda g, t: rotate(unary_union([box(x, -200, x + 17, 1000) for x in range(-200, 1000, 34)]), t, origin=(400, 400)) & g
    for g, t, col in zip(R, (0, 60, 120), (c['a'][3], c['p'], c['a'][3])): art.add(g.buffer(7), c['ink']); art.add(g, col); art.add(stripes_(g, t), shade(col, c['ink'], .5))
    core = Point(400, 400).buffer(176, 48); art.add(core.buffer(12), c['ink']); art.add(core, c['w']); art.add(words(['IKO', 'TA'], 288, 292, 224, 216, 14, 20), c['ink'])
    for g, h, t, col in zip(R, half, (0, 60, 120), (c['a'][3], c['p'], c['a'][3])): q = g & h - core.buffer(-60); q = q - box(270, 280, 530, 520); art.add(q.buffer(7) - core.buffer(-30), c['ink']); art.add(q - core.buffer(-24), col); art.add(stripes_(q - core.buffer(-24), t), shade(col, c['ink'], .5))
    for t in (18, 96, 200): x, y = rotate(Point(400 + 418 * math.cos(math.radians(t)), 400 + 146 * math.sin(math.radians(t))), {18: 0, 96: 60, 200: 120}[t], origin=(400, 400)).coords[0]; inked(art, Point(x, y).buffer(40), c['q'], 11)

def bounce(art, **_):                                      # ikota: hic
    c = art.c; ups = (90, 330, 0, 240, 60); xs = (0, 96, 278, 452, 626); ws = (82, 168, 160, 160, 174); L = [(word(ch, x, 420 - u, w, 330, 34, .18), u) for ch, x, w, u in zip('IKOTA', xs, ws, ups)]; ghosts = lambda g, u: [mv(g, 0, u * k / 5 + 14 * k) for k in range(5, 0, -1)]; every = unary_union([q for g, u in L for q in [g, *ghosts(g, u)]]); skin(art, every, (24, c['ink']), (11, c['w']))
    art.add(every, c['ink'])
    for g, u in L:
        for k, q in enumerate(ghosts(g, u)): art.add(q.buffer(5, join_style=sq), c['ink']); art.add(q, (c['p'], c['a'][1], c['q'], c['a'][2], c['b'][2])[k])
        art.add(g.buffer(8, join_style=sq), c['ink']); art.add(g, c['a'][3])

def jet(art, **_):                                         # knrtu-kai-docx: an aviation institute, on paper
    c = art.c; page, fold = sheet(660, 800, 150); page, fold = [mv(g, 70, 0) for g in (page, fold)]; art.add(drag(page, 20, 28).buffer(13, join_style=sq), c['ink']); art.add(drag(page, 20, 28), c['b'][1]); art.add(page, c['w']); [art.add(box(120, y, 670 - (90 if k % 4 == 3 else 0) - (150 if y < 150 else 0), y + 15), c['a'][4]) for k, y in enumerate(range(56, 770, 33))]; art.add(fold.buffer(7, join_style=sq), c['ink']); art.add(fold, c['a'][3])
    half = [(400, -40), (446, 70), (452, 250), (860, 520), (860, 600), (452, 480), (438, 650), (560, 740), (560, 790), (400, 760)]; j = Polygon(half + [(800 - x, y) for x, y in half[::-1]]); j = rotate(j, 14, origin=(400, 400)); art.add(drag(j, 14, 20).buffer(12, join_style=sq, mitre_limit=2), c['ink']); art.add(drag(j, 14, 20), c['a'][0]); art.add(j, c['a'][2]); right = rotate(Polygon([(400, -90), (1000, -90), (1000, 900), (400, 900)]), 14, origin=(400, 400)); art.add(j & right, c['a'][1])
    for s in (-1, 1): [art.add(rotate(Polygon([(400 + s * x, 0), (400 + s * (x + 26), 0), (400 + s * (x + 26), 900), (400 + s * x, 900)]), 14, origin=(400, 400)) & j, col) for x, col in ((300, c['w']), (340, c['p']))]
    art.add(rotate(word('KAI', 346, 262, 108, 150, 12, .1, 6), 14, origin=(400, 400)), c['w'])

def quill(art, **_):                                       # shakespeare: the name, still wet
    c = art.c; a, b = np.array([850, -60.]), np.array([90, 800.]); u = (b - a) / np.hypot(*(b - a)); v = np.array([-u[1], u[0]]); t = np.linspace(0, 1, 40); L = 760; wide = 150 * np.sin(np.pi * np.clip(t * .94 + .05, 0, 1)) ** .7; mid = a + np.outer(t * L, u); vane = Polygon(np.vstack([mid + v * wide[:, None], (mid - v * wide[:, None] * .82)[::-1]])).buffer(0)
    vane -= unary_union([Polygon([a + u * (L * k) + v * s * 230, a + u * (L * k + 26) + v * s * 230, a + u * (L * k + 74) + v * s * 26]) for k, s in ((.22, 1), (.48, 1), (.34, -1), (.66, -1))]); shaft = LineString([a, b - u * 60]).buffer(9, cap_style='flat'); tip = Polygon([b, b - u * 96 + v * 24, b - u * 120, b - u * 96 - v * 24]); every = vane | shaft | tip; T = lambda t_, y, h, x=0, w=800: word(t_, x, y, w, h, 34, .24, 16); names = [T('SHAKE', 210, 250), T('SPEARE', 482, 226)]
    skin(art, drag(unary_union([every, *names]), 18, 26), (13, c['ink'])); art.add(drag(every, 18, 26), c['b'][0]); art.add(vane.buffer(8), c['ink']); art.add(vane, c['w']); art.add(vane & Polygon([a, b, b - v * 500, a - v * 500]), c['ws']); inked(art, tip, c['p'], 7); inked(art, shaft, c['p'], 5)
    for g, col in zip(names, (c['a'][3], c['w'])): art.add(drag(g, 14, 20).buffer(12, join_style=sq), c['ink']); art.add(drag(g, 14, 20), c['a'][0]); art.add(g, col)

def spiral(art, **_):                                      # omut: the O takes the others with it
    c = art.c; R = 268; disc = Point(R, R).buffer(R, 64); one = LineString([(R + (R - 18) * (1 - q) * math.cos(q * 6 * math.pi - .6), R + (R - 18) * (1 - q) * math.sin(q * 6 * math.pi - .6)) for q in np.linspace(0, .97, 260)]).buffer(21) & disc; rest = [rotate(word('M', 556, 20, 330, 400, 54), 7), rotate(word('U', 30, 562, 340, 380, 56), -6), rotate(word('T', 452, 470, 400, 440, 56), -9)]
    skin(art, drag(unary_union([disc, *rest]), 20, 28), (13, c['ink'])); art.add(drag(unary_union([disc, *rest]), 20, 28), c['a'][0]); art.add(disc.buffer(9), c['ink']); art.add(disc, c['a'][3]); art.add(one, c['a'][0]); art.add(Point(R, R).buffer(26), c['b'][2])
    for g, col in zip(rest, (c['w'], c['w'], c['w'])): inked(art, g, col, 9)

def sink(art, **_):                                        # omut: over the line it is a word, under it water
    c = art.c; E = unary_union([word(ch, i * 200, 20 + (0, 46, -10, 30)[i], 186, 760, 40) for i, ch in enumerate('OMUT')]); y0 = 540; water = Polygon([(-50, y0)] + [(x, y0 + 14 * math.sin(x / 40)) for x in range(-50, 851, 10)] + [(850, 860), (700, 920), (90, 920), (-50, 850)]); top = E & box(-90, -90, 900, y0); skin(art, water | top, (22, c['ink']), (10, c['w'])); art.add(water, c['a'][0]); inked(art, top, c['w'], 0)
    for k in range(14): y = y0 + 6 + k * 25; s = (8 + k * 5.6) * math.sin(k * 1.25); art.add(mv(E & box(-90, y, 900, y + 17), s, 0) & water, (c['a'][3], c['a'][2], c['b'][2])[k % 3])
    art.add(LineString([(x, y0 + 14 * math.sin(x / 40)) for x in range(-50, 851, 10)]).buffer(7), c['ink'])

def todo_list(art, **_):                                   # todo-tracker: exactly what it says
    c = art.c; pad = box(0, 0, 700, 800); art.add(drag(pad, 26, 34).buffer(13, join_style=sq), c['ink']); art.add(drag(pad, 26, 34), c['b'][0]); art.add(pad, c['w']); art.add(box(0, 0, 700, 250), c['b'][2]); art.add(box(0, 250, 700, 261), c['ink']); art.add(word('TODO', 46, 44, 608, 164, 32), c['w'])
    for k, (y, done) in enumerate(((300, 1), (424, 1), (548, 0))):
        q = box(52, y, 142, y + 90); art.add(q, c['ink']); art.add(q.buffer(-13, join_style=sq), c['a'][3] if done else c['w']); art.add(box(186, y + 30, (610, 540, 640)[k], y + 58), c['a'][4] if done else c['ink'])
        if done: art.add(box(172, y + 40, (624, 554)[k], y + 48), c['ink']); g = LineString([(66, y + 36), (98, y + 72), (170, y - 26)]).buffer(15, cap_style='flat', join_style=sq); art.add(g.buffer(7, join_style=sq), c['ink']); art.add(g, c['p'])
    art.add(box(0, 676, 700, 800), c['a'][2]); art.add(box(0, 668, 700, 679), c['ink']); art.add(word('TRACKER', 46, 700, 608, 80, 15), c['w']); art.map(lambda x, y: (x + y * .06, y - x * .07))

def flaps(art, **_):                                       # nikita-2016: delayed since
    c = art.c; rows = [('NIK', 0, 252), ('ITA', 262, 252), ('2016', 524, 276)]; case = box(-34, -34, 834, 834); skin(art, drag(case, 0, 34), (13, c['ink'])); art.add(drag(case, 0, 34), c['b'][0]); art.add(case, c['b'][1]); art.add(box(-14, -14, 814, 814), c['ink'])
    for t, y, h in rows:
        w = 800 / len(t)
        for i, ch in enumerate(t):
            loose = (t, i) == ('ITA', 2); T = (lambda g: rotate(g, 11, origin=(i * w + 20, y + 20))) if loose else (lambda g: g); x0, x1, y1 = i * w + 6, i * w + w - 6, y + h - 10; tile = box(x0, y, x1, y1).buffer(-12).buffer(12, join_style='round'); up = t != '2016'; bg, fg = (c['w'], c['ink']) if up else (c['p'], c['w']); n = .42 if ch in 'I1' else .72; gw = (x1 - x0) * n; g = word(ch, (x0 + x1 - gw) / 2, y + 28, gw, h - 66, 30 if up else 24)
            if loose: art.add(T(mv(tile, 12, 18)), c['b'][0])
            art.add(T(tile.buffer(5)), c['ink']); art.add(T(tile), bg); art.add(T(tile & box(x0, y + (h - 10) / 2, x1, y1)), shade(bg, c['ink'], .14)); art.add(T(g), fg); art.add(T(box(x0 - 2, y + (h - 10) / 2 - 4, x1 + 2, y + (h - 10) / 2 + 4)), c['ink']); [art.add(T(box(x - 8, y + (h - 10) / 2 - 20, x + 8, y + (h - 10) / 2 + 20)), c['b'][2]) for x in (x0 + 6, x1 - 6)]

def briefcase(art, **_):                                   # portfolio: open for business
    c = art.c; h = LineString([(268, 130), (268, 0), (532, 0), (532, 130)]).buffer(40, join_style='round'); case = bar(-30, 120, 830, 800, 60); skin(art, drag(case | h, 22, 32), (13, c['ink'])); art.add(drag(case | h, 22, 32), c['b'][0]); art.add(h.buffer(9), c['ink']); art.add(h, c['b'][2]); art.add(case.buffer(9), c['ink']); art.add(case, c['a'][3]); low = case & box(-100, 458, 900, 900); art.add(low, c['a'][1]); art.add(box(-30, 446, 830, 462), c['ink'])
    art.add(word('PORT', 36, 176, 728, 232, 42), c['ink']); art.add(word('FOLIO', 36, 512, 728, 232, 40), c['p'])
    for x in (150, 650): inked(art, box(x - 46, 424, x + 46, 492).buffer(5), c['w'], 9); art.add(box(x - 20, 446, x + 20, 470), c['ink'])
