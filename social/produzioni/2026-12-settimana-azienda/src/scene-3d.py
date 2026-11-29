"""Scene 3D della produzione "settimana azienda" → scene-3d.json.

    python3 scene-3d.py && node ../../../sistema/render-3d.cjs scene-3d.json ../render-3d
"""
import json, math

S = {}

# Camera a 10°: i sigilli prendono luce; 'reggiaSatinata' evita che la reggia si schiarisca.
# ---------- Post A · singolo "Chi siamo, in tre sigilli" (fondo acciaio) ----------
A = dict(w=96)
A['regge'] = [
    dict(y=590, tinta='rossa', sx=330, testo=['1947'], capo='destra'),
    dict(y=830, tinta='verde', sx=560, testo=['ISO', '9001'], capo='sinistra'),
    dict(y=1070, tinta='acciaio', sx=770, testo=['MADE IN', 'ITALY'], capo='destra'),
]
A['len'] = A['w'] * 2.7
S['pa-tre-sigilli'] = {
    'W': 1080, 'H': 1350, 'camera': {'tilt': 10}, 'reggiaSatinata': True, 'luce': {'ombra': 0.28}, 'risoluzioneSigillo': 2048,
    'riquadro': {'x0': 0, 'x1': 1080, 'y0': 440, 'y1': 1200},
    'regge': [{'x0': -40, 'x1': 1120, 'y': r['y'], 'w': A['w'], 'tinta': r['tinta']} for r in A['regge']],
    'sigilli': [{'x': r['sx'], 'y': r['y'], 'w': A['w'], 'len': A['len'], 'tinta': r['tinta'], 'testo': r['testo'],
                 'capo': r['capo'], 'capoLen': 70, 'seed': 3 + i} for i, r in enumerate(A['regge'])],
}

# ---------- Post B · carosello "Il prezzo d'acquisto è solo una parte del costo" (5 slide, grafite) ----------
B = dict(n=5, y=1150, w=50)
B['sx'] = 4 * 1080 + 860
b_len = B['w'] * 2.3
baseB = {
    'W': 1080 * B['n'], 'H': 1350, 'camera': {'tilt': 0}, 'luce': {'ombra': 0.5},
    'regge': [{'x0': -40, 'x1': B['sx'] + b_len * 0.3, 'y': B['y'], 'w': B['w'], 'tinta': 'rossa'}],
    'sigilli': [{'x': B['sx'], 'y': B['y'], 'w': B['w'], 'len': b_len, 'tinta': 'rossa', 'marchio': False, 'capo': 'destra', 'capoLen': 64}],
}
for i in range(B['n']):
    S[f'pb-reggia-{i+1:02d}'] = {**baseB, 'riquadro': {'x0': i * 1080, 'x1': (i + 1) * 1080, 'y0': B['y'] - 90, 'y1': B['y'] + 90}}

# campione di reggia personalizzata (slide 4): colore e marchio del cliente, chiusa dal suo sigillo
C = dict(cx=540, cy=600, len=1000, w=110, ang=-8)
a = math.radians(C['ang'])
S['pb-campione'] = {
    'W': 1080, 'H': 1350, 'camera': {'tilt': 10}, 'reggiaSatinata': True, 'luce': {'ombra': 0.55, 'morbidezza': 18}, 'risoluzioneSigillo': 2048,
    'riquadro': {'x0': 0, 'x1': 1080, 'y0': 380, 'y1': 820},
    'regge': [{'x0': C['cx'] - C['len'] / 2, 'x1': C['cx'] + C['len'] / 2, 'y': C['cy'], 'w': C['w'], 'tinta': 'blu',
               'stampa': 'IL VOSTRO MARCHIO ·', 'passo': 560, 'angolo': C['ang']}],
    'sigilli': [{'x': C['cx'] + math.cos(a) * 250, 'y': C['cy'] + math.sin(a) * 250, 'w': C['w'], 'len': C['w'] * 2.6, 'tinta': 'blu',
                 'testo': ['IL VOSTRO', 'MARCHIO'], 'capo': 'destra', 'capoLen': 80, 'angolo': C['ang'], 'seed': 12}],
}

json.dump(S, open('scene-3d.json', 'w'), indent=1)
json.dump({'A': A, 'B': B, 'C': C}, open('misure.json', 'w'), indent=1)
print(len(S), 'scene')
