"""Who gets what: the colours, the rows of letters and the pieces of every project on the page.

Colours are ink, a ramp from dark to light, a second ramp, light and its shade, and two that pop. A piece is a construction
from motifs.py or abstract.py, and what makes this one different. Every piece starts from what the project is or what its
name means, reads at a glance, and no construction is used twice.
"""

def colours(ink, a, b, w, p, q):
    return dict(ink=ink, a=a.split(), b=b.split(), w=w[0], ws=w[1], p=p, q=q)

PROJECTS = {
    'shakespeare': (colours('#14081c', '#5a0f1e #9c1c2e #d8303f #f2656a #ffc9b8', '#2a0d33 #4a1a5c #8440a0', ('#fff3dc', '#dcc49a'), '#ffc53d', '#8440a0'), 'SHAKE SPEARE',
        [('textura', dict(rows='S')), ('quill', dict())]),
    'storona': (colours('#12141a', '#5c3b00 #a86f00 #f2b200 #ffd23f #fff0a8', '#1c2028 #39414d #687384', ('#fffbe8', '#cfc9ae'), '#ff5a36', '#39c2d7'), 'STO RONA',
        [('road', dict()), ('stripes', dict())]),
    'civ6ranked': (colours('#1a0710', '#4d0b1d #8a1432 #c22547 #ea5c70 #ffc6bd', '#6b4300 #b97a0a #f0b429', ('#fff1cf', '#dcbf86'), '#f0b429', '#2b8fb3'), 'CIV6 RANKED',
        [('hexes', dict()), ('insignia', dict())]),
    'omut': (colours('#04161c', '#03313a #056070 #0a96a0 #3fd0c9 #c3fbee', '#3a1405 #8a2f0c #d9541e', ('#f0fffb', '#a8d8d0'), '#ff7a2e', '#7be04f'), 'OM UT',
        [('spiral', dict()), ('sink', dict())]),
    'profile-card': (colours('#10102e', '#1f1f6e #3a3ec2 #5865f2 #8b95ff #d7dbff', '#5a1450 #b02a80 #eb459e', ('#ffffff', '#c3c8ef'), '#57f287', '#fee75c'), 'PROFILE CARD',
        [('cards', dict()), ('bust', dict())]),
    'keyboard': (colours('#141a22', '#6a6a3c #a8a860 #dede90 #f6f7bd #ffffe6', '#1f2a38 #37475c #5f7898', ('#ffffff', '#cfd0b0'), '#ff6b4a', '#49c6a2'), 'KEY BOARD',
        [('keys', dict()), ('cap', dict())]),
    'tetris': (colours('#0a1020', '#003a5c #0077b3 #00a8e8 #4fd0ff #c8f2ff', '#4a0e78 #8a1fd1 #b858f5', ('#ffffff', '#b9cfe0'), '#ffd500', '#ff3b3b'), 'TET RIS',
        [('stacked', dict()), ('drop', dict())]),
    'blog': (colours('#141a33', '#6e1530 #b82a4c #f0506e #ff8a96 #ffd5d3', '#18213f #2f3f75 #5a72c0', ('#fffdf7', '#d6cfc4'), '#ffcb47', '#3bbfa0'), 'BL OG',
        [('pencils', dict()), ('columns', dict())]),
    'brc-portfolio': (colours('#0f120c', '#7a2600 #d0480a #f5801a #ffb12e #ffe59a', '#16301c #2f6b3a #5cae52', ('#fff8dc', '#d8cf9c'), '#e6df2c', '#2bb3a3'), 'BRC FOLIO',
        [('deck', dict()), ('paint', dict())]),
    'krosh': (colours('#10160a', '#1c3300 #3f6b00 #74a80a #b4dd2f #ecffa6', '#20242b #3a414c #6b7686', ('#fbffe8', '#c7d19b'), '#ff4f8b', '#41b8ff'), 'KRO SH',
        [('lcd', dict()), ('prompt', dict())]),
    'korob': (colours('#1c1008', '#4a2a0e #8a5425 #c2843f #e5b36d #ffe4b8', '#0e3c5a #1a6a9c #3fa0d8', ('#fff6e4', '#d9c09a'), '#e5402f', '#3fa0d8'), 'KO ROB',
        [('net', dict()), ('nested', dict())]),
    'todo-tracker': (colours('#081a14', '#0a4a2c #118a4e #1fc26b #6be79c #d2ffe0', '#3b1a6e #6a35c2 #9a6bf0', ('#fbfffc', '#b8dcc6'), '#ffd34d', '#9a6bf0'), 'TODO TRACKER',
        [('checks', dict()), ('todo_list', dict())]),
    'gym-backend': (colours('#120c0c', '#3a0d0d #8c1a14 #dd3322 #ff6b4d #ffcdb8', '#20262e #444f5c #8595a5', ('#f7f9fb', '#b9c4cf'), '#ffc400', '#2fb5ff'), 'GYM BACK END',
        [('kettle', dict()), ('barbell', dict())]),
    'cuta': (colours('#240a24', '#7a1050 #c7267f #ff5cab #ff9bcb #ffdcec', '#2a1a66 #4e37b8 #8a74f2', ('#fff6fb', '#e0bcd2'), '#ffd84d', '#5ee0d0'), 'CU TA',
        [('windows', dict()), ('scan', dict())]),
    'cvet': (colours('#170a2e', '#4a1fa0 #7a35e0 #a866ff #cfa0ff #eedcff', '#b3124f #ff2e63 #ff7d9c', ('#ffffff', '#cfc6e6'), '#ffd000', '#00c2a8'), 'CV ET',
        [('petals', dict()), ('swatches', dict())]),
    'slova': (colours('#07162b', '#0b2f5e #1257a8 #1e86e5 #62b6ff #cfe9ff', '#7a3b00 #d06a00 #ff9d2e', ('#f8fcff', '#b9cfe4'), '#ff9d2e', '#ff5d5d'), 'SLO VA',
        [('waveform', dict()), ('speech', dict())]),
    'portfolio': (colours('#17091a', '#4a0a4f #8a1590 #cc2fcb #f070e8 #ffd2fb', '#1c1c22 #3a3a46 #6e6e80', ('#ffffff', '#d6c4d8'), '#c6ff3d', '#3dd6ff'), 'PORT FOLIO',
        [('planes', dict()), ('briefcase', dict())]),
    'cv': (colours('#0d0d0f', '#2a2a2e #5a5a62 #94949e #cfcfd6 #f4f4f7', '#8a0f0f #d41f1f #ff6a5c', ('#ffffff', '#c4c4cc'), '#ff3b2f', '#ffd23f'), 'CV',
        [('lines', dict()), ('origami', dict())]),
    'nikita-2016': (colours('#1c0d10', '#5c1a1a #a33a2a #e07a50 #ffb48a #ffe2cf', '#123a5c #1f6aa5 #5ab0ee', ('#fffaf4', '#dcc6b6'), '#e3343f', '#8ee04f'), 'NIKI TA 2016',
        [('plaster', dict()), ('flaps', dict())]),
    'ikota': (colours('#0c1218', '#08364a #0d6a8a #18a8d0 #61dafb #d6f7ff', '#20232a #3a3f4a #69727f', ('#f6fdff', '#b4d2dc'), '#ff5fa2', '#ffe14a'), 'IKO TA',
        [('atom', dict()), ('bounce', dict())]),
    'knrtu-kai-docx': (colours('#0a1226', '#0c2a66 #1a4fb3 #2b7cf0 #79b0ff #d8e8ff', '#7a1420 #c4283a #f0596a', ('#ffffff', '#bccbe4'), '#ffd84a', '#41c98a'), 'KNRTU KAI DOCX',
        [('tangram', dict(shapes=[([(800, 0), (0, 300), (330, 420)], 'a'), ([(800, 0), (330, 420), (372, 620)], 'r'), ([(800, 0), (372, 620), (440, 530)], 'b'), ([(800, 0), (440, 530), (650, 790)], 'l'), ([(70, 520), (190, 450), (260, 570), (140, 640)], 'p'), ([(20, 700), (170, 700), (20, 830)], 'w'), ([(250, 700), (400, 660), (340, 800), (190, 840)], 'a')])), ('jet', dict())]),
}
