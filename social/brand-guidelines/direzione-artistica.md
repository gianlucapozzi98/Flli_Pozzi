# Fratelli Pozzi — Direzione artistica Instagram

Questo documento vale per tutte le produzioni social di Fratelli Pozzi. Si aggiorna quando cambia qualcosa, non si riscrive da zero.

## Idea guida: "chiuso bene"

Fratelli Pozzi fa una cosa precisa: tiene insieme i carichi. La comunicazione usa lo stesso gesto: **una reggia che attraversa i contenuti e un sigillo che li chiude**. È lo stesso elemento dell'apertura del sito (reggia chiusa da un sigillo bulinato con l'80 marcato al laser), quindi sito e profilo si riconoscono a vista.

L'emozione da trasmettere è la **fiducia**: un'azienda solida, con ottant'anni di storia e prodotti fatti in Italia, che parla in modo diretto e con un po' di ironia da officina.

## Palette

| Token | Hex | Uso |
|---|---|---|
| Rosso FP | `#E30613` | parole chiave dei titoli, frecce, dettagli. Mai come fondo pieno di un post intero |
| Grafite | `#22262B` | fondo dei contenuti "racconto" (storia, auguri) |
| Acciaio | `#EDEFF2` | fondo dei contenuti "prodotto" (tendireggia, catalogo), con una spazzolatura leggera |
| Inchiostro | `#1B1E22` | testi su fondo chiaro |
| Grigio testo | `#596169` | testi secondari, didascalie |
| Linea | `#C2C8CF` | filetti e separatori |

Nel feed si alternano fondi chiari e scuri. Il verde del logo resta nel logo, e nel verde petrolio della reggia in PET quando serve.

## Tipografia

Sono gli stessi font del sito, salvati in `social/assets/fonts` (licenza OFL).

- **Barlow Condensed 800, maiuscolo**: titoli forti e numeri (1947, CP2000). Interlinea stretta (0,88), si spezzano su 2–3 righe.
- **Barlow Condensed 700**: sottotitoli e titoli secondari, in tondo.
- **Barlow 500**: testi descrittivi, da 27 a 34 px su 1080.
- **IBM Plex Mono 500**: dati tecnici, didascalie, numeri delle slide, piccole note. Al massimo una riga per blocco: non si usa come etichetta sopra ogni titolo.

Su 1080 px nessun testo va sotto i 21 px, tranne i dettagli decorativi (per esempio l'etichetta di spedizione del post di Natale), che non portano informazioni essenziali.

## Elementi firma

1. **La reggia**: render 3D di reggia vera, con goffratura a rombi.
   - PP rossa: è il colore personalizzabile del catalogo.
   - PET verde petrolio: come sul sito.
   - Stampata "FRATELLI POZZI · DAL 1947": richiama la reggia personalizzata con il marchio del cliente.
   - Nei caroselli corre da una slide all'altra.
2. **Il sigillo**: zincato e bulinato, con fiori di zincatura. Nei momenti dell'anniversario porta l'80 con la corona d'alloro marcato al laser. Chiude la reggia sull'ultima slide dei caroselli.
3. **Sigilli incisi con testo** ("1947", "ISO 9001", "Made in Italy", "Il vostro marchio"): presentano l'azienda senza mettere al centro un prodotto. Sono elementi grafici, non articoli di catalogo.
4. **Reggia in acciaio**: grigia, con rigatura di laminazione. Insieme a PP rossa e PET verde racconta tutta la gamma e richiama il tricolore del logo.
5. **Le foto vere**: archivio storico, stabilimento di Caravaggio, stand in fiera e prodotti scontornati del catalogo. Si usano senza alterarne il contenuto.

## Composizione

- Margine di sicurezza: 84 px su ogni lato.
- Griglia a sinistra, con titoli allineati a sinistra. I prodotti si alternano a destra e a sinistra nei caroselli.
- Nome del prodotto in grande dietro allo strumento, che lo sovrappone in parte: il nome resta leggibile.
- Reggia sempre orizzontale, sotto i due terzi della slide. Sotto la reggia: numerazione delle slide, tappe, sito.
- Logo con il marchio degli 80 anni: per tutto il 2027 nella versione con corona.
  - Fondo scuro: `logo-80-per-fondo-scuro.png`.
  - Fondo chiaro: `logo-80-per-fondo-chiaro.png`, con la scritta in grafite.

## Cosa evitare

- Mockup di smartphone, gradienti casuali, card tutte uguali, emoji nelle grafiche.
- Foto stock generiche di magazzini o di persone che non lavorano in azienda.
- Le immagini di ambientazione del sito in formato 1536 × 1024 (bancali, reggia su tubi, bobine sul bancale): sembrano generate. Se mai si usano, sono atmosfera, mai "il nostro magazzino".
- Claim non verificati: numeri, primati, certificazioni o novità non scritte dal cliente.
- Un sigillo con l'80 presentato come prodotto in vendita: è un elemento grafico dell'anniversario.

## Note tecniche

- Formato: 1080 × 1350 px, PNG.
- Render 3D: con la camera a 0° i sigilli escono scuri; con la camera a 10° prendono luce. Se la camera è inclinata, usare `reggiaSatinata: true` perché la reggia non si schiarisca.
- Caroselli: progettati come una sola tavola larga N × 1080 e tagliati in slide separate. La reggia è un'unica scena 3D esportata a riquadri, quindi i raccordi sono esatti.
- Sorgenti e strumenti: `social/sistema/` (stile base, studio di render 3D, script di esportazione).
