# Silvereiden pottijako

Golfkilpailun (Silver Games, Lahden Golf) pottijako Golf GameBookin tuloksista. Omistaja kirjoittaa suomea; vastaa suomeksi.

- `index.html` – koko sovellus (HTML, CSS, JS samassa tiedostossa), asennettava PWA: `manifest.webmanifest`, `sw.js` (nosta `CACHE`-versiota muutosten jälkeen), kuvakkeet `icons/`. Julkaistaan GitHub Pagesilla haarasta `claude/eloquent-newton-w7z09z`. Säännöt README.md:ssä.
- Rajapinta: `https://tournament-api.golfgamebook.com/api/1/site/tournament/{id}/leaderboard` → `data.rounds[0].par`, `data.primary.players[].rounds[0]` (`strokes` = brutto, `score` = netto reikäkohtaisesti, `playingHcp` negatiivinen = tasoitus). Ei kirjautumista, CORS sallittu.
- Sivuun upotettu esimerkki SG Mestis 2026 (`SAMPLE`, reikätulokset heksoina). Oikea jako (SG Mestis 2026: 120/65/40/30/10 €, birkut 36 × 7 €) – pidä laskenta tämän ja sääntöjen Cooken esimerkin (48 osallistujaa → 110/60/35/25/10) mukaisena.
- Rinnakkainen claude.ai-artifakti https://claude.ai/artifact/JEPD3UpsfA3XzFARLG4PWT: päivitä sama sivu sinne, kun käyttöliittymä muuttuu.
- Summat ovat kolikoita: yksikkö `c` (`UNIT`, funktio `eur`), mutta yläosan vihreällä alueella kokonaan "coins" (funktio `coins`), ei euromerkkejä eikä sanaa "euro" käyttöliittymässä (sarakeotsikko "Jako").
- Pääsy: yhteinen salasana (vain SHA-256-tiiviste `PASS` index.html:ssä, muistetaan laitteella `sg-pass`). Väliaikainen ratkaisu; tuotantoon tulossa kirjautuminen (Firebase, nimetyt käyttäjät). Salasanaa ei kirjoiteta repoon selväkielisenä.
- Osoitekenttä ("Muu kilpailu") ja Säännöt ja asetukset ovat Kisat-välilehden alaosassa (`srccard`); Jako-välilehdellä "Päivitä tulokset" hakee kisan uudelleen.
- Kisat-välilehti: kisalista luetaan Golf GameBookin kiertueesta Silver Games 2026 (`TOUR` = 4386, `…/api/1/site/tour/4386` → `tournaments[]`; linkki Lahden Golfin Tourit ja rankingit -sivulla). `KISAT` index.html:ssä on varalista ja kiertueen ulkopuoliset SG-kisat (`extra: true`, nyt SG8 Cooke). Käyttäjän itse hakemat kisat muistetaan laitteella (`sg-own`). "Kauden potit" summaa listan kisojen voitot pelaajittain (nimi, kirjainkoko ei merkitse). Uutena kautena vaihda `TOUR`.
