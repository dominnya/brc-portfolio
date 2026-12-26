"""Square graffiti for the projects, as flat vector shapes.

    python square.py                 every project, to src/assets/pieces
    python square.py tetris blog     only these

Needs: pip install numpy shapely scikit-image
Who gets which colours and constructions is in projects.py. Constructions of a single idea are in motifs.py,
the ones for any word in abstract.py.
"""
import abstract, motifs
from kit import *
from layout import S
from projects import PROJECTS


class Piece(Art):
    def __init__(self, c, seed): self.c, self.items, self.r = c, [], random.Random(seed)
    def square(self):
        x0, y0, x1, y1 = shapely.total_bounds([g for g, _ in self.items]); w, h = x1 - x0, y1 - y0; k = S / max(w, h)
        sx, sy = (S / w, S / h) if .74 < w / h < 1.35 else (k, k)
        self.items = [(affine_transform(g, [sx, 0, 0, sy, (S - w * sx) / 2 - x0 * sx, (S - h * sy) / 2 - y0 * sy]), c) for g, c in self.items]; return self
    def svg(self, rough=.6):
        out = []
        for g, c in self.items:
            d = path(g.simplify(rough))
            if not d: continue
            if out and out[-1][1] == c and len(d) < 400: out[-1][0] += d
            else: out.append([d, c])
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}">' + ''.join(f'<path fill="{c}" d="{d}"/>' for d, c in out) + '</svg>\n'


def draw(name, number):
    c, words, pieces = PROJECTS[name]; kind, how = pieces[number - 1]; how = dict(how); rows = how.pop('rows', words).split()
    art = Piece(c, len(name) * 7 + number); (getattr(motifs, kind)(art, **how) if hasattr(motifs, kind) and kind != 'tribal' else abstract.tangram(art, **how) if kind == 'tangram' else getattr(abstract, kind)(art, rows, **how)); return kind, art.square().svg()
def work(job):
    import pathlib, time
    out = pathlib.Path(__file__).parents[2] / 'src/assets/pieces'; began = time.time()
    try: kind, svg = draw(*job)
    except Exception as e: import traceback; return f'{job} FAILED ' + traceback.format_exc()[-500:]
    (out / f'{job[0]}-{job[1]}.svg').write_text(svg, newline='\n'); return f'{job[0]}-{job[1]} {kind} {len(svg) // 1024} KB {time.time() - began:.1f}s'
if __name__ == '__main__':
    import pathlib, sys
    from concurrent.futures import ProcessPoolExecutor
    names, out = sys.argv[1:] or list(PROJECTS), pathlib.Path(__file__).parents[2] / 'src/assets/pieces'; out.mkdir(exist_ok=True)
    for old in (f for n in names for f in out.glob(f'{n}-[0-9].svg')): old.unlink()
    with ProcessPoolExecutor(8) as pool:
        for line in pool.map(work, [(n, i + 1) for n in names for i in range(len(PROJECTS[n][2]))]): print(line)
