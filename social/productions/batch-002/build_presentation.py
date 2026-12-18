"""Builds presentation.html (PDF source) and copy.md for batch 002.

Usage: python3 social/productions/batch-002/build_presentation.py
Then:  node social/tools/render-pdf.js social/productions/batch-002/presentation.html social/productions/batch-002/Flli_Pozzi-batch-002.pdf
"""
from pathlib import Path
from html import escape

HERE = Path(__file__).parent
PHONE = "+39 0363 350380"

POSTS = [
    dict(n="01", kind="single", folder="01-acciaio", title="Acciaio — Reggiatura: il nostro mestiere",
         copy=[
             dict(en="Strapping: our trade. Steel strap from 13 to 32 mm, polished, galvanised, blued or painted, and the seals that close it. Since 1947, from Caravaggio (BG).",
                  it="Reggiatura: il nostro mestiere. Reggia in acciaio da 13 a 32 mm, lucida, zincata, bluata o verniciata, e i sigilli che la chiudono. Dal 1947, da Caravaggio (BG).",
                  tags="#reggiatura #reggiainacciaio #steelstrapping #strapping #imballaggio #packaging #FratelliPozzi"),
             dict(en="Strap, seal, tension: three words we have been working with for almost eighty years. Steel strap from 13 to 32 mm in four finishes: polished, galvanised, blued and painted. Ask us which one fits your load.",
                  it="Reggia, sigillo, tensione: tre parole con cui lavoriamo da quasi ottant’anni. Reggia in acciaio da 13 a 32 mm in quattro finiture: lucida, zincata, bluata e verniciata. Chiedici quella giusta per il tuo carico.",
                  tags="#reggiatura #acciaio #steelstrap #sigilli #strapping #packaging #FratelliPozzi"),
         ]),
    dict(n="02", kind="carousel", folder="02-glossario", slides=6, title="Glossario: 07 termini della reggiatura",
         copy=[
             dict(en="Strap, seal, overlap, tensioner: 7 strapping terms explained in one carousel. Swipe through and save it for when you need it.",
                  it="Reggia, sigillo, overlap, tendireggia: 7 termini della reggiatura spiegati in un carosello. Scorri e salvalo per quando ti serve.",
                  tags="#reggiatura #glossario #strapping #imballaggio #packaging #logistica #FratelliPozzi"),
             dict(en="Ribbon-wound or oscillated-wound? How does vibration welding close a strap without a seal? Our strapping glossary, in 7 terms. Missing one? Ask us in the comments.",
                  it="Monospira o matassata? Come fa la saldatura a vibrazione a chiudere la reggia senza sigillo? Il nostro glossario della reggiatura in 7 termini. Ne manca uno? Chiedicelo nei commenti.",
                  tags="#reggiatura #glossario #tendireggia #saldaturaavibrazione #strapping #packaging #FratelliPozzi"),
         ]),
    dict(n="03", kind="carousel", folder="04-settori", slides=5, title="Dove lavorano i nostri tendireggia",
         copy=[
             dict(en=f"Where our strapping tools work: fruit & vegetables and industry, steel & metals, logistics & warehousing. Different loads, one goal: getting there well closed. Your sector is not on the list? Let’s talk: {PHONE}.",
                  it=f"Dove lavorano i nostri tendireggia: ortofrutta e industria, siderurgia e metalli, logistica e magazzino. Carichi diversi, un solo obiettivo: arrivare a destinazione ben chiusi. Il tuo settore non c’è? Parliamone: {PHONE}.",
                  tags="#tendireggia #reggiatura #ortofrutta #siderurgia #logistica #packaging #FratelliPozzi"),
             dict(en="Crates of fruit, steel coils, pallets ready to ship. Strap, seals and strapping tools are at work in all of these places. Swipe to see the sectors we serve.",
                  it="Cassette di frutta, coils d’acciaio, bancali in partenza. Reggia, sigilli e tendireggia lavorano in tutti questi posti. Scorri per vedere i settori che serviamo.",
                  tags="#reggiatura #tendireggia #magazzino #industria #strapping #imballaggio #FratelliPozzi"),
         ]),
    dict(n="04", kind="single", folder="05-domanda", title="Ci chiedete: che reggia con un nostro tendireggia manuale?",
         copy=[
             dict(en=f"You ask, we answer. Which strap goes with our manual tensioners? PP strap, 13 to 16 mm, with embossed seals, polished or galvanised. Got a question? Write it in the comments or call us: {PHONE}.",
                  it=f"Ci chiedete, rispondiamo. Che reggia si usa con un nostro tendireggia manuale? Reggia in PP, da 13 a 16 mm, con sigilli bulinati lucidi o zincati. Hai una domanda? Scrivila nei commenti o chiamaci: {PHONE}.",
                  tags="#cichiedete #tendireggia #reggiaPP #sigilli #reggiatura #strapping #FratelliPozzi"),
             dict(en="Strap and tensioner have to match. For our manual tensioners: PP strap from 13 to 16 mm, closed with polished or galvanised embossed seals. Not sure? Ask us.",
                  it="Reggia e tendireggia devono andare d’accordo. Per i nostri tendireggia manuali: reggia in PP da 13 a 16 mm, chiusa con sigilli bulinati lucidi o zincati. Hai un dubbio? Chiedi a noi.",
                  tags="#tendireggia #reggiaPP #sigillibulinati #reggiatura #packaging #FratelliPozzi"),
         ]),
    dict(n="05", kind="carousel", folder="06-fiere", slides=5, title="In fiera — Strapping tools everywhere",
         copy=[
             dict(en="Strapping tools everywhere. From Ipack-Ima in Milan to trade fairs in China and Saudi Arabia: here are some of the fairs where you have met us. And a story eighty years long, 1947–2027.",
                  it="Strapping tools everywhere. Da Ipack-Ima a Milano alle fiere in Cina e in Arabia Saudita: ecco alcune delle fiere dove ci avete incontrato. E una storia lunga ottant’anni, 1947–2027.",
                  tags="#IpackIma #fiere #tradeshow #reggiatura #strapping #packaging #FratelliPozzi"),
             dict(en="Ipack-Ima 2025, Milan: our stand with tensioners, strapping tools and dispensers, live. In 2022 we were there in our 75th year. Swipe to see some of the fairs we have attended since 2012.",
                  it="Ipack-Ima 2025, Milano: il nostro stand con tendireggia, reggiatrici e carrelli, dal vivo. Nel 2022 c’eravamo nell’anno dei nostri 75 anni. Scorri per vedere alcune delle fiere a cui abbiamo partecipato dal 2012.",
                  tags="#IpackIma #Milano #fiere #tendireggia #reggiatrici #packaging #FratelliPozzi"),
         ]),
    dict(n="06", kind="single", folder="07-best", title="BEST — Tendireggia manuale",
         copy=[
             dict(en="BEST, our manual tensioner. For PP strap from 13 to 16 mm, tensioning from top to bottom, closed with series A seals. Designed and assembled in Caravaggio, Italy.",
                  it="BEST, il nostro tendireggia manuale. Per reggia in PP da 13 a 16 mm, tensionamento dall’alto verso il basso, chiusura con sigilli serie A. Progettato e assemblato a Caravaggio.",
                  tags="#BEST #tendireggia #MadeInItaly #reggiatura #strapping #packaging #FratelliPozzi"),
             dict(en=f"Made in Italy, made in Caravaggio. BEST is the manual tensioner we design and assemble ourselves, for 13–16 mm PP strap. Want to know more? Call us: {PHONE}.",
                  it=f"Made in Italy, fatto a Caravaggio. BEST è il tendireggia manuale che progettiamo e assembliamo noi, per reggia in PP da 13 a 16 mm. Vuoi saperne di più? Chiamaci: {PHONE}.",
                  tags="#BEST #tendireggiamanuale #MadeInItaly #Caravaggio #reggiatura #FratelliPozzi"),
         ]),
    dict(n="07", kind="carousel", folder="08-carrelli", slides=6, title="Carrelli porta reggia",
         copy=[
             dict(en="Strap dispensers for PP, PET and steel. FP 15, FP 92, FP 93, GM 15, plus FP 13 and FP 15S: the coil moves with you and unwinds where you work. Swipe to find the right one.",
                  it="Carrelli porta reggia per PP, PET e acciaio. FP 15, FP 92, FP 93, GM 15, e poi FP 13 e FP 15S: la bobina si sposta con te e si svolge dove lavori. Scorri e trova quello giusto.",
                  tags="#carrelloportareggia #reggiatura #strapping #imballaggio #magazzino #packaging #FratelliPozzi"),
             dict(en="Every coil has its dispenser. FP 15 and GM 15 for polypropylene, FP 92 for ribbon-wound steel, FP 93 for polyester. Tell us your coil’s core size and we will suggest the right model.",
                  it="Ogni bobina ha il suo carrello. FP 15 e GM 15 per il polipropilene, FP 92 per l’acciaio monospira, FP 93 per il poliestere. Dicci il diametro interno della tua bobina e ti consigliamo il modello giusto.",
                  tags="#carrelliportareggia #reggiaPP #reggiaPET #reggiainacciaio #strapping #FratelliPozzi"),
         ]),
]

CSS = """
@page { size: 1920px 1080px; margin: 0; }
html, body { background: #8E949A; }
.page { position: relative; width: 1920px; height: 1080px; background: #8E949A; overflow: hidden; break-after: page; }
.hd { position: absolute; left: 80px; right: 80px; top: 34px; display: flex; align-items: baseline; gap: 22px; color: #1B1E22; }
.hd .no { font-family: 'Barlow Condensed'; font-weight: 700; font-size: 46px; color: #fff; }
.hd .ty { font-family: 'Barlow Condensed'; font-weight: 700; font-size: 46px; text-transform: uppercase; letter-spacing: .01em; color: #fff; }
.hd .meta { font-family: 'Plex Mono'; font-size: 20px; color: #1B1E22; }
.hd .tt { font-family: 'Plex Mono'; font-size: 20px; font-weight: 500; color: #1B1E22; margin-left: auto; }
.row { position: absolute; left: 0; right: 0; top: 112px; bottom: 30px; display: flex; justify-content: center; align-items: flex-start; gap: 56px; }
figure { display: flex; flex-direction: column; align-items: center; }
figure img { height: 880px; width: auto; display: block; }
figcaption { margin-top: 10px; font-family: 'Plex Mono'; font-size: 18px; color: #1B1E22; }
.cp { position: absolute; left: 80px; right: 80px; top: 112px; bottom: 30px; display: flex; gap: 64px; }
.cp figure img { height: 860px; }
.props { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; padding-top: 4px; }
.pr h3 { font-family: 'Barlow Condensed'; font-weight: 700; font-size: 40px; text-transform: uppercase; color: #fff; border-bottom: 2px solid #1B1E22; padding-bottom: 10px; }
.pr .lg { margin-top: 14px; font-family: 'Plex Mono'; font-size: 16px; font-weight: 500; letter-spacing: .02em; color: #fff; }
.pr .cap { margin-top: 22px; border-left: 3px solid #1B1E22; padding-left: 22px; }
.pr p { font-family: 'Barlow'; font-size: 23px; line-height: 1.42; color: #111; }
.pr p + p { margin-top: 1.42em; }
.pr .tg { margin-top: 22px; font-family: 'Plex Mono'; font-size: 16px; line-height: 1.6; color: #22262B; }
.note { position: absolute; left: 80px; bottom: 28px; font-family: 'Plex Mono'; font-size: 16px; color: #22262B; }
.feed { align-items: flex-start; }
.feed .clip { width: 760px; overflow: hidden; position: relative; }
.feed .clip img { position: absolute; left: 0; width: 760px; }
.feed .top { height: 851px; } .feed .top img { top: 0; }
.feed .bot { height: 674px; margin-top: 177px; } .feed .bot img { top: -854px; }
.cover .logo { position: absolute; left: 120px; top: 120px; height: 190px; }
.cover .ct { position: absolute; left: 120px; top: 400px; }
.cover .k { font-size: 24px; color: #fff; text-transform: uppercase; }
.cover h1 { margin-top: 18px; font-weight: 800; font-size: 150px; line-height: .9; text-transform: uppercase; color: #1B1E22; }
.cover h1 span { color: #fff; }
.cover .d { margin-top: 28px; font-size: 40px; font-weight: 600; color: #1B1E22; }
.cover .dd { margin-top: 18px; font-size: 22px; line-height: 1.6; color: #22262B; }
.cover .strap { position: absolute; left: 0; right: 0; top: 1000px; height: 14px; background: #E30613; }
"""


def header(p, extra=""):
    if p["kind"] == "single":
        ty, meta = "Post singolo", "1 immagine"
    else:
        ty, meta = "Carosello", f"{p['slides']} slide · si scorre da sinistra a destra"
    return (f'<div class="hd"><span class="no">{p["n"]}</span><span class="ty">{ty}{extra}</span>'
            f'<span class="meta">{meta}</span><span class="tt">{escape(p["title"])}</span></div>')


def copy_block(p):
    cols = []
    for i, c in enumerate(p["copy"]):
        cols.append(f'<div class="pr"><h3>Proposta {"AB"[i]}</h3>'
                    f'<div class="lg">Didascalia unica: inglese, poi italiano</div>'
                    f'<div class="cap"><p>{escape(c["en"])}</p><p>{escape(c["it"])}</p>'
                    f'<div class="tg">{escape(c["tags"])}</div></div></div>')
    return f'<div class="props">{"".join(cols)}</div>'


def pages():
    out = ['''<section class="page cover">
  <img class="logo" src="../../assets/images/fp-logo-dark-text.png" alt="">
  <div class="ct"><p class="mono k">Instagram · @flli.pozzi.srl</p>
    <h1 class="cond">Fratelli Pozzi<br><span>Contenuti Instagram</span></h1>
    <p class="d">Batch 002 · dicembre 2026</p>
    <p class="mono dd">3 post singoli · 4 caroselli (22 slide) · grafiche italiano + inglese<br>Per ogni contenuto: la grafica, poi 2 proposte di copy. Ogni copy è un’unica didascalia: prima inglese, poi italiano, poi gli hashtag.</p></div>
  <div class="strap"></div></section>''']
    for p in POSTS:
        f = p["folder"]
        if p["kind"] == "single":
            out.append(f'<section class="page">{header(p, " · grafica e copy")}<div class="cp">'
                       f'<figure><img src="{f}/post.png"><figcaption>Post singolo</figcaption></figure>'
                       f'{copy_block(p)}</div></section>')
            continue
        n = p["slides"]
        for start in range(1, n + 1, 2):
            figs = "".join(
                f'<figure><img src="{f}/slide-{k:02d}.png"><figcaption>Slide {k}/{n}{" · copertina (visibile nella griglia)" if k == 1 else ""}</figcaption></figure>'
                for k in range(start, min(start + 1, n) + 1))
            out.append(f'<section class="page">{header(p, " · grafica")}<div class="row">{figs}</div></section>')
        out.append(f'<section class="page">{header(p, " · copy")}<div class="cp">'
                   f'<figure><img src="{f}/slide-01.png"><figcaption>Copertina del carosello</figcaption></figure>'
                   f'{copy_block(p)}</div></section>')
    out.append('<section class="page"><div class="hd"><span class="ty">Anteprima del feed</span>'
               '<span class="meta">ritaglio 3:4 · batch 002 in evidenza, batch 001 attenuato sotto</span></div>'
               '<div class="row feed"><div class="clip top"><img src="feed-preview.png"></div>'
               '<div class="clip bot"><img src="feed-preview.png"></div></div></section>')
    return out


def build_html():
    return ('<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Fratelli Pozzi — Instagram batch 002</title>\n'
            '<link rel="stylesheet" href="../../assets/base.css">\n<style>' + CSS + '</style></head><body>'
            + "\n".join(pages()) + '</body></html>\n')


def build_md():
    lines = ["# Batch 002 — Proposte di copy", "",
             "Due proposte per ogni contenuto. Ogni proposta è un’unica didascalia da incollare così com’è: prima l’inglese, poi l’italiano, poi gli hashtag.",
             "Stato: in attesa di approvazione.", ""]
    for p in POSTS:
        kind = "Post singolo" if p["kind"] == "single" else f"Carosello, {p['slides']} slide"
        lines += [f"## {p['n']} · {kind} — {p['title']}", f"Cartella: `{p['folder']}/`", ""]
        for i, c in enumerate(p["copy"]):
            lines += [f"### Proposta {'AB'[i]}", "", c["en"], "", c["it"], "", c["tags"], ""]
    return "\n".join(lines)


if __name__ == "__main__":
    (HERE / "presentation.html").write_text(build_html(), encoding="utf-8")
    (HERE / "copy.md").write_text(build_md(), encoding="utf-8")
    print("ok presentation.html, copy.md")
