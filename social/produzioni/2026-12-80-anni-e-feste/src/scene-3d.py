"""Scene 3D della produzione (reggia, sigilli, pacco) → scene-3d.json.
Le regge dei caroselli sono una sola scena larga N × 1080 px, esportata a riquadri di 1080 px:
così goffratura, stampa e ombra combaciano esattamente tra una slide e l'altra.

    python3 scene-3d.py && node ../../../sistema/render-3d.cjs scene-3d.json ../render-3d
"""
import json, math

S = {}

# ---------- Post 1 · carosello tendireggia (5 slide, fondo acciaio) ----------
P1 = dict(n=5, y=1118, w=50)
P1['sx'] = 4 * 1080 + 880  # sigillo che chiude la reggia sull'ultima slide
p1_len = P1['w'] * 2.3
base1 = {
    'W': 1080 * P1['n'], 'H': 1350, 'camera': {'tilt': 0}, 'luce': {'ombra': 0.26},
    'regge': [{'x0': -40, 'x1': P1['sx'] + p1_len * 0.3, 'y': P1['y'], 'w': P1['w'], 'tinta': 'rossa'}],
    'sigilli': [{'x': P1['sx'], 'y': P1['y'], 'w': P1['w'], 'len': p1_len, 'tinta': 'rossa', 'marchio': False, 'capo': 'destra', 'capoLen': 64}],
}
for i in range(P1['n']):
    S[f'p1-reggia-{i+1:02d}'] = {**base1, 'riquadro': {'x0': i * 1080, 'x1': (i + 1) * 1080, 'y0': P1['y'] - 90, 'y1': P1['y'] + 90}}

# ---------- Post 4 · carosello 80 anni (6 slide, fondo grafite) ----------
P4 = dict(n=6, y=1046, w=56)
P4['sx'] = 5 * 1080 + 700
p4_len = P4['w'] * 2.3
stampa = 'FRATELLI POZZI · DAL 1947 ·'
base4 = {
    'W': 1080 * P4['n'], 'H': 1350, 'camera': {'tilt': 0}, 'luce': {'ombra': 0.5},
    'regge': [{'x0': 84, 'x1': P4['sx'] + p4_len * 0.3, 'y': P4['y'], 'w': P4['w'], 'tinta': 'rossa', 'stampa': stampa, 'passo': 380, 'stampaX0': 0}],
    'sigilli': [{'x': P4['sx'], 'y': P4['y'], 'w': P4['w'], 'len': p4_len, 'tinta': 'rossa', 'marchio': False, 'capo': 'destra', 'capoLen': 70}],
}
for i in range(P4['n']):
    S[f'p4-reggia-{i+1:02d}'] = {**base4, 'riquadro': {'x0': i * 1080, 'x1': (i + 1) * 1080, 'y0': P4['y'] - 100, 'y1': P4['y'] + 100}}

# ---------- Post 3 · Capodanno: macro di reggia in PET con il sigillo dell'80 ----------
P3 = dict(y=742, w=210)
S['p3-sigillo-80'] = {
    'W': 1080, 'H': 1350, 'camera': {'tilt': 10}, 'luce': {'ombra': 0.3, 'morbidezza': 20}, 'risoluzioneSigillo': 2048,
    'riquadro': {'x0': 0, 'x1': 1080, 'y0': P3['y'] - 230, 'y1': P3['y'] + 230},
    'regge': [{'x0': -60, 'x1': 1140, 'y': P3['y'], 'w': P3['w'], 'tinta': 'verde'}],
    'sigilli': [{'x': 540, 'y': P3['y'], 'w': P3['w'], 'len': P3['w'] * 2.3, 'tinta': 'verde', 'marchio': True, 'capo': 'destra', 'capoLen': 130}],
}

# ---------- Post 2 · Natale: pacco reggiato a croce, niente fiocco ----------
P2 = dict(cx=540, cy=840, lato=600, alt=200, ang=-6, w=48)
t = P2['w'] * 0.0763
z1 = t / 2 - 0.5 + 0.3
z2 = z1 + t * 1.05
a = math.radians(P2['ang'])
b = math.radians(P2['ang'] + 90)


def lungo(d, ang):
    return P2['cx'] + math.cos(ang) * d, P2['cy'] + math.sin(ang) * d


L = P2['lato'] + 1
sx1, sy1 = lungo(-168, a)   # sigillo della reggia orizzontale, a sinistra
sx2, sy2 = lungo(178, b)    # sigillo della reggia verticale, in basso
S['p2-pacco'] = {
    'W': 1080, 'H': 1350, 'camera': {'tilt': 24, 'fov': 26}, 'ruotaAmbiente': -1, 'pianoZ': -P2['alt'] - 0.5,
    'luce': {'ombra': 0.6, 'dir': [-0.55, -0.3, 1], 'morbidezza': 30, 'intensita': 2.0}, 'ambiente': 0.42,
    'pacco': {'x': P2['cx'], 'y': P2['cy'], 'lato': P2['lato'], 'altezza': P2['alt'], 'angolo': P2['ang'], 'reggia': {'w': P2['w']}},
    'regge': [
        {'x0': P2['cx'] - L / 2, 'x1': P2['cx'] + L / 2, 'y': P2['cy'], 'w': P2['w'], 'tinta': 'rossa', 'angolo': P2['ang'], 'z': z1},
        {'x0': P2['cx'] - L / 2, 'x1': P2['cx'] + L / 2, 'y': P2['cy'], 'w': P2['w'], 'tinta': 'rossa', 'angolo': P2['ang'] + 90, 'z': z2},
    ],
    'sigilli': [
        {'x': sx1, 'y': sy1, 'w': P2['w'], 'len': P2['w'] * 2.3, 'tinta': 'rossa', 'marchio': False, 'capo': 'destra', 'capoLen': 46, 'angolo': P2['ang'], 'z': z1, 'seed': 3},
        {'x': sx2, 'y': sy2, 'w': P2['w'], 'len': P2['w'] * 2.3, 'tinta': 'rossa', 'marchio': False, 'capo': 'sinistra', 'capoLen': 46, 'angolo': P2['ang'] + 90, 'z': z2, 'seed': 9},
    ],
}

json.dump(S, open('scene-3d.json', 'w'), indent=1)
json.dump({'P1': P1, 'P2': P2, 'P3': P3, 'P4': P4}, open('misure.json', 'w'), indent=1)
print(len(S), 'scene')
