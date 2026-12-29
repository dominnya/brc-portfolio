"""The favicon, and the ones it was picked from.

    python icons.py                  all of them, and a sheet to compare them on, to tools/sprays/unused/icons (not in git)
    python icons.py can              makes this one the favicon: writes tools/favicon/icon.svg, `bun run favicon` does the rest

Needs: pip install numpy shapely scikit-image pillow
A tab gives it 16 px, so a pixel is 50 units here. Nothing that matters is thinner than that, and there are no small letters.
"""
import pathlib, sys
from PIL import Image, ImageDraw, ImageFont
from kit import *
from layout import S
from motifs import band, bar
from projects import colours
from square import Piece

C = colours('#0f120c', '#7a2600 #d0480a #f5801a #ffb12e #ffe59a', '#16301c #2f6b3a #5cae52', ('#fff8dc', '#d8cf9c'), '#e6df2c', '#2bb3a3')
EDGE, sq = 40, 'mitre'


def solid(art, g, dx, dy, side, w=EDGE, join=sq):
    """A thick edge around a shape, and the side it stands on."""
    d = drag(g, dx, dy); art.add(d.buffer(w, join_style=join, mitre_limit=2), C['ink']); art.add(d, side)
def lined(art, g, col, w=EDGE * .7, join=sq): art.add(g.buffer(w, join_style=join, mitre_limit=2), C['ink']); art.add(g, col)
def pips(spots, r): return unary_union([Point(x, y).buffer(r) for x, y in spots])


def domino(art):                                           # domin-nya: the tile
    T = lambda g: rotate(g, 32, origin=(400, 400)); tile = T(bar(170, 0, 630, 800, 80)); solid(art, tile, 50, 40, C['a'][2], join='round'); art.add(tile, C['w'])
    art.add(T(box(170, 370, 630, 430)), C['ink']); art.add(T(pips([(292, 112), (508, 262)], 74)), C['ink']); art.add(T(pips([(282, 522), (400, 614), (518, 706)], 66)), C['ink'])

def nya(art):                                              # domin-nya: the same tile, saying the rest of the name
    face = bar(20, 170, 780, 800, 110); ears = unary_union([Polygon([(20, 600), (20, 0), (370, 200)]), Polygon([(780, 600), (780, 0), (430, 200)])]).buffer(-16).buffer(16, join_style='round'); head = face | ears
    solid(art, head, 0, 50, C['a'][1], join='round'); art.add(head, C['a'][2]); art.add(head & box(0, 570, 800, 900), C['w']); art.add(unary_union([Polygon([(90, 270), (104, 120), (222, 206)]), Polygon([(710, 270), (696, 120), (578, 206)])]), C['ink'])
    art.add(box(20, 545, 780, 600), C['ink']); art.add(pips([(218, 385), (582, 385)], 98), C['ink']); art.add(pips([(218, 385), (582, 385)], 62), C['p']); art.add(pips([(400, 702)], 58), C['ink'])

def dee(art):                                              # d for dominnya: one line, sprayed over and over
    line = LineString([(150, 150), (430, 150), (650, 330), (650, 470), (430, 650), (150, 650), (150, 150)])
    for w, col in ((165, C['ink']), (122, C['p']), (74, C['ink']), (34, C['a'][2])): art.add(line.buffer(w, join_style=sq, mitre_limit=2) | (line.buffer(1) if w < 40 else Polygon()), col)

def kay(art):                                              # k for kamil: two strokes and a way out
    stem = Polygon([(40, 30), (270, 0), (270, 800), (40, 800)]); up = band((230, 470), (560, 180), 190); head = Polygon([(430, -10), (800, -10), (800, 360)]).buffer(16, join_style='round'); leg = Polygon([(300, 420), (480, 300), (800, 800), (500, 800)]); g = unary_union([up, head])
    solid(art, unary_union([stem, g, leg]), 40, 50, C['a'][1]); lined(art, leg, C['w']); lined(art, stem, C['w']); lined(art, g, C['a'][2]); art.add(stem & box(0, 690, 300, 760), C['w'])

def can(art):                                              # what everything here is painted with
    T = lambda g: rotate(g, 12, origin=(400, 400)); body = bar(290, 300, 730, 850, 40); rim = bar(270, 270, 750, 350, 30); dome = scale(Point(510, 290).buffer(1, 48), 175, 150) & box(0, 0, 900, 300); nozzle = bar(440, 20, 580, 170, 20); mist = Polygon([(400, 95), (-40, -70), (-90, 20), (-60, 90), (-100, 170), (-40, 260)]).buffer(-20).buffer(20, join_style='round')
    solid(art, T(unary_union([body, rim, dome, nozzle])), 40, 40, C['a'][1]); art.add(T(mist).buffer(EDGE, join_style='round'), C['ink']); art.add(T(mist), C['p']); art.add(T(dome), C['w']); lined(art, T(nozzle), C['q']); art.add(T(body), C['a'][2]); art.add(T(box(290, 480, 730, 700)), C['w']); lined(art, T(rim), C['w'])
    art.add(T(pips([(510, 590)], 72)), C['ink'])

def flip(art):                                             # the phone in the corner, open
    T = lambda g: rotate(g, -16, origin=(400, 400)); top = T(bar(200, -10, 600, 400, 60)); low = T(bar(200, 430, 600, 810, 60)); solid(art, top | low | T(box(260, 380, 540, 450)), 50, 40, C['a'][1], join='round'); art.add(T(box(240, 385, 560, 445)), C['ink'])
    lined(art, top, C['a'][2], 0); lined(art, low, C['a'][2], 0); art.add(T(bar(260, 50, 540, 345, 20)), C['ink']); art.add(T(bar(290, 80, 510, 315)), C['p']); art.add(T(Polygon([(290, 315), (290, 230), (400, 150), (510, 250), (510, 315)])), C['q'])
    art.add(T(unary_union([box(268 + i * 100, 480 + j * 100, 268 + i * 100 + 64, 480 + j * 100 + 64) for i in range(3) for j in range(3)])), C['ink'])

def cab(art):                                              # the monorail, coming in
    body = Polygon([(170, 0), (630, 0), (780, 180), (800, 620), (690, 740), (110, 740), (0, 620), (20, 180)]); solid(art, body, 0, 50, C['a'][1]); art.add(body, C['w']); art.add(body & box(-50, -50, 900, 110), C['a'][2]); art.add(Polygon([(150, 160), (650, 160), (710, 250), (710, 400), (90, 400), (90, 250)]), C['ink'])
    art.add(Polygon([(480, 160), (590, 160), (420, 400), (310, 400)]), C['q']); art.add(box(-20, 470, 820, 530) & body, C['a'][2]); art.add(pips([(180, 630), (620, 630)], 66), C['ink']); art.add(pips([(180, 630), (620, 630)], 38), C['p'])

def pointer(art):                                          # what everything here is clicked with, still wet
    g = Polygon([(80, 0), (700, 560), (430, 580), (560, 830), (400, 890), (275, 640), (80, 800)]).buffer(-10).buffer(10, join_style='round'); solid(art, g, 45, 30, C['a'][1], join='round'); art.add(g, C['w'])
    wet = (box(0, -50, 900, 330) | unary_union([bar(70, 200, 175, 560, 50), bar(245, 200, 350, 470, 50), bar(420, 200, 525, 520, 50)])).buffer(-20).buffer(20) & g; art.add(wet.buffer(34) & g, C['ink']); art.add(wet, C['a'][2])

ALL = dict(domino=domino, nya=nya, dee=dee, kay=kay, can=can, flip=flip, cab=cab, pointer=pointer)


class Icon(Piece):
    def square(self):
        """As big as it gets, but never stretched: a pip has to stay round."""
        x0, y0, x1, y1 = shapely.total_bounds([g for g, _ in self.items]); k = S / max(x1 - x0, y1 - y0)
        self.items = [(affine_transform(g, [k, 0, 0, k, (S - (x1 + x0) * k) / 2, (S - (y1 + y0) * k) / 2]), c) for g, c in self.items]; return self


def draw(name): art = Icon(C, 3); ALL[name](art); return art.square()
def picture(art, px):
    """The same shapes as pixels: drawn eight times as big, then shrunk."""
    k = 8; n = px * k; im = Image.new('RGBA', (n, n)); s = n / S
    for g, col in art.items:
        for p in getattr(g, 'geoms', [g]):
            if p.geom_type != 'Polygon': continue
            m = Image.new('L', (n, n)); d = ImageDraw.Draw(m); d.polygon([(x * s, y * s) for x, y in p.exterior.coords], fill=255); [d.polygon([(x * s, y * s) for x, y in r.coords], fill=0) for r in p.interiors]; im.paste(col, mask=m)
    return im.convert('RGBa').resize((px, px), Image.Resampling.BOX).convert('RGBA')
def compare(arts, out):
    """Every candidate as big as a sticker, and as small as it gets on a dark and a light tab."""
    w, h = 300, 420; sheet = Image.new('RGB', (w * 4, h * 2), '#5b6168'); pen = ImageDraw.Draw(sheet)
    for i, (name, art) in enumerate(arts.items()):
        x, y = i % 4 * w, i // 4 * h; big = picture(art, 240); sheet.paste(big, (x + 30, y + 20), big); pen.text((x + 150, y + 380), name, '#ffffff', ImageFont.load_default(22), 'mm')
        for n, back in enumerate(('#202124', '#dee1e6')):
            sheet.paste(back, (x + 30 + n * 120, y + 290, x + 150 + n * 120, y + 350))
            for px, dx in ((16, 22), (32, 62)): small = picture(art, px); sheet.paste(small, (x + 30 + n * 120 + dx, y + 320 - px // 2), small)
    sheet.save(out / 'sheet.png')

if __name__ == '__main__':
    here = pathlib.Path(__file__).parent; spare = here / 'unused/icons'
    if len(sys.argv) > 1: (here.parent / 'favicon/icon.svg').write_text(draw(sys.argv[1]).svg(1.2), newline='\n')
    else:
        spare.mkdir(parents=True, exist_ok=True); arts = {n: draw(n) for n in ALL}; [(spare / f'{n}.svg').write_text(a.svg(1.2), newline='\n') for n, a in arts.items()]; compare(arts, spare)
