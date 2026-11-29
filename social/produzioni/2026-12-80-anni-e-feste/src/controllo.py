"""Controllo tecnico della produzione: formati, slide = panoramica, raccordi della reggia tra le slide."""
import glob, json, numpy as np
from PIL import Image
m = json.load(open('src/misure.json'))
ok = True
for f in sorted(glob.glob('post-*/*.png')):
    im = Image.open(f)
    if im.size != (1080, 1350):
        ok = False
    print(f, im.size, im.mode)
for post, key, pano in [('post-1-carosello-tendireggia', 'P1', '_controllo/post-1-panoramica.jpg'), ('post-4-carosello-80-anni', 'P4', '_controllo/post-4-panoramica.jpg')]:
    P = np.array(Image.open(pano).convert('RGB')).astype(int)
    sl = sorted(glob.glob(post + '/slide-*.png'))
    y, w = m[key]['y'], m[key]['w']
    rows = slice(int(y - w / 2) + 3, int(y + w / 2) - 3)
    for i, f in enumerate(sl):
        S = np.array(Image.open(f).convert('RGB')).astype(int)
        same = np.abs(S - P[:, i * 1080:(i + 1) * 1080]).mean() < 2.5  # panoramica salvata in JPEG
        ok &= same
        if i + 1 < len(sl):
            N = np.array(Image.open(sl[i + 1]).convert('RGB')).astype(int)
            seam = np.abs(S[rows, -1] - N[rows, 0]).mean()           # salto sul bordo di raccordo
            # salti fra tutte le coppie di colonne vicine della reggia nella panoramica, lontano dai sigilli
            x0, x1 = i * 1080 + 40, i * 1080 + 1040
            band = P[rows, x0:x1]
            d = np.abs(np.diff(band, axis=1)).mean(axis=(0, 2))
            p99 = np.percentile(d, 99)
            verdict = seam <= p99
            print(f'{post} raccordo {i+1}->{i+2}: salto {seam:.2f} · coppie vicine nella reggia: mediana {np.median(d):.2f}, 99° percentile {p99:.2f}', 'OK' if verdict else 'DA VERIFICARE')
            ok &= verdict
        print(f, 'identica alla panoramica' if same else 'DIVERSA dalla panoramica')
print('ESITO', 'OK' if ok else 'PROBLEMI')
