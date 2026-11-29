# Social Fratelli Pozzi

Contenuti Instagram di Fratelli Pozzi, separati dal sito (`nextjs-site/`).

```
social/
  brand-guidelines/direzione-artistica.md   regole visive permanenti
  assets/                                   font, loghi, prodotti scontornati, foto reali
  sistema/                                  stile base, studio 3D (reggia e sigillo), script di esportazione
  produzioni/<anno-mese-tema>/
    post-*/                                 PNG da pubblicare (post.png oppure slide-01.png, slide-02.png…)
    copy.md                                 caption, hashtag, testi alternativi, date suggerite
    src/                                    pagine HTML delle grafiche e scene 3D
    render-3d/                              render 3D trasparenti usati dalle pagine
    _controllo/                             panoramiche dei caroselli per verificare i raccordi (non si pubblicano)
```

## Produzioni

| Cartella | Contenuti | Ordine nel feed |
|---|---|---|
| `produzioni/2026-12-settimana-azienda` | A · singolo "Chi siamo, in tre sigilli" · B · carosello "Perché un produttore italiano" (5 slide) | prima settimana di dicembre 2026 |
| `produzioni/2026-12-80-anni-e-feste` | tendireggia (carosello) · Natale · Capodanno · 80 anni (carosello) | da metà dicembre 2026 a gennaio 2027 |

## Rigenerare una produzione

Servono Node con Playwright (Chromium) e Python 3 con Pillow e NumPy.

```bash
cd social/produzioni/2026-12-80-anni-e-feste/src
```

```bash
python3 scene-3d.py && node ../../../sistema/render-3d.cjs scene-3d.json ../render-3d
```

```bash
node ../../../sistema/render.cjs post-1-tendireggia.html 5 ../post-1-carosello-tendireggia ../_controllo/post-1-panoramica.jpg
```

```bash
node ../../../sistema/render.cjs post-2-natale.html 1 ../post-2-singolo-natale
```

```bash
node ../../../sistema/render.cjs post-3-capodanno.html 1 ../post-3-singolo-capodanno-2027
```

```bash
node ../../../sistema/render.cjs post-4-ottanta-anni.html 6 ../post-4-carosello-80-anni ../_controllo/post-4-panoramica.jpg
```

```bash
cd .. && python3 src/controllo.py
```

`controllo.py` verifica tre cose:

- i formati delle immagini;
- che ogni slide coincida con la panoramica di controllo;
- che la reggia non abbia salti sui bordi tra una slide e l'altra.

## Provenienza delle immagini

- **Fotografie**: materiale del cliente, già pubblicato sul sito. Sono l'archivio storico del 1949, le foto d'archivio incorniciate, lo stabilimento di Caravaggio, lo stand a IPACK-IMA 2025 e i tendireggia del catalogo.
- **Reggia, sigilli e pacco**: render 3D generati via codice (Three.js) con gli stessi materiali procedurali dell'apertura del sito. Sono illustrazioni: non sono fotografie di prodotti o di spedizioni reali.
- **Font**: Barlow, Barlow Condensed e IBM Plex Mono, con licenza SIL Open Font License.
- **Three.js**: licenza MIT (`sistema/vendor/three/LICENSE`).
