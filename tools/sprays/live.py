"""Writes src/features/jobs/sprays/shapes.json: what the site needs to move the three pieces in Jobs.

    python live.py          run it after changing slab, blocks or echo in styles.py
"""
import json, pathlib
from styles import *

def at(art, g, rough=.8): return path(mv(g.simplify(rough), -art.origin[0], -art.origin[1]))

out = {}
a = slab('gratio'); _, w, h = a.svg(); out['gratio'] = dict(size=[w, h], letters=at(a, a.live['letters']), shine=at(a, a.live['shine']))
a = blocks('school21'); _, w, h = a.svg(); L = a.live; out['school21'] = dict(size=[w, h], origin=[round(v, 1) for v in a.origin], cell=L['size'], wide=L['wide'], ink=L['ink'], tones=L['tones'], cells=L['cells'])
a = echo('danbot'); _, w, h = a.svg(); L = a.live; out['danbot'] = dict(size=[w, h], base=at(a, L['base']), letters=at(a, L['letters']), centre=[round(L['centre'][i] - a.origin[i], 1) for i in (0, 1)], pitch=L['pitch'], colours=L['colours'])
s = json.dumps(out, separators=(',', ':')) + '\n'
(pathlib.Path(__file__).parents[2] / 'src/features/jobs/sprays/shapes.json').write_text(s, newline='\n'); print(len(s) // 1024, 'KB', {k: v['size'] for k, v in out.items()})
