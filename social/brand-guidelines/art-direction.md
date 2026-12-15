# Fratelli Pozzi — Direzione artistica Instagram ("Officina")

Progetto interno. I contenuti non hanno numerazione ufficiale.

## Principio
La reggia è il segno grafico ricorrente: nastri in PP, PET e acciaio, sigilli, linee rosse continue.
Il feed parla di un'officina meccanica italiana dal 1947: diretto, tecnico, concreto.

## Colori
- Rosso Fratelli Pozzi `#E30613`: accento, titoli chiave, o fondo pieno solo per i post forti (uno ogni tanto)
- Grafite `#22262B` / inchiostro `#1B1E22`: fondi scuri e testi
- Acciaio `#EDEFF2`: fondo chiaro per i contenuti tecnici ed educativi
- Carta `#F2F0EC`: fondo chiaro caldo per storia e heritage
- Verde PET `#17845A` e grigio acciaio `#7F8891`: solo per rappresentare i materiali

## Tipografia (OFL, file locali in `social/assets/fonts`)
- Barlow Condensed 700–800, maiuscolo: titoli
- Barlow 600: testo italiano
- IBM Plex Mono 400–500: riga inglese, etichette tecniche, numeri di slide

## Lingua
Italiano in primo piano, inglese sotto in Plex Mono, più piccolo e grigio.

## Regole di impaginazione
- 1080 × 1350 px, margini laterali 96 px (sicuri per il ritaglio 3:4 della griglia)
- Logo: `fp-logo-white-text.png` sui fondi scuri o rossi, `fp-logo-dark-text.png` sui fondi chiari
- Corona 80 anni: `corona-80-dark.png` (fondi chiari), `corona-80-light.png` (fondi scuri)
- Copertina dei caroselli senza numero di slide (in griglia lo coprirebbe l'icona del carosello)
- Caroselli costruiti come un'unica tela panoramica (N × 1080) e tagliati da `tools/render.js`
- Nel feed alternare fondi chiari, scuri e rossi

## Produzione
- Le grafiche sono HTML/CSS: `node social/tools/render.js <file.html>`
- Anteprima del feed: `node social/tools/render-feed.js social/productions/<batch>/feed-preview.html`

## Evoluzione dal batch 002: "Materia"
Ispirata ai feed di riferimento (impresa di ristrutturazioni in B/N con accento arancione; caffetteria con testate e numeri condensati), adattata a Fratelli Pozzi:
- Foto sempre in bianco e nero (`grayscale` + contrasto); il rosso `#E30613` è l'unico accento. I prodotti scontornati restano a colori.
- Fondi: bianco caldo `#F4F3F1`, acciaio `#EDEFF2`, grafite; rosso pieno solo per i post "Ci chiedete".
- Testata: "FLLI POZZI" in Plex Mono + linea sottile + etichetta a destra. Sulle copertine dei caroselli nessuna etichetta a destra (c'è l'icona del carosello).
- Etichette tra parentesi quadre in rosso: `[ 01 ]`, `[ acciaio ]`.
- Titoli in Barlow Condensed 500–600 (meno pesanti del batch 001), numeri molto alti (08, 1500, BEST, FP 15).
- Elementi continui nei caroselli: linea di testata, banda di foto, linea di pavimento.
- Stili condivisi in `social/assets/b2.css`.
