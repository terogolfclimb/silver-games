# Silvereiden pottijako

Golfkilpailun (Silver Games, Lahden Golf) pottijako Golf GameBookin tuloksista. Omistaja kirjoittaa suomea; vastaa suomeksi.

- `index.html` – koko sovellus (HTML, CSS, JS samassa tiedostossa), asennettava PWA: `manifest.webmanifest`, `sw.js` (nosta `CACHE`-versiota muutosten jälkeen), kuvakkeet `icons/`. Julkaistaan GitHub Pagesilla haarasta `claude/eloquent-newton-w7z09z`. Säännöt README.md:ssä.
- Rajapinta: `https://tournament-api.golfgamebook.com/api/1/site/tournament/{id}/leaderboard` → `data.rounds[0].par`, `data.primary.players[].rounds[0]` (`strokes` = brutto, `score` = netto reikäkohtaisesti, `playingHcp` negatiivinen = tasoitus). Ei kirjautumista, CORS sallittu.
- Sivuun upotettu esimerkki SG Mestis 2026 (`SAMPLE`, reikätulokset heksoina). Oikea jako (SG Mestis 2026: 120/65/40/30/10 €, birkut 36 × 7 €) – pidä laskenta tämän ja sääntöjen Cooken esimerkin (48 osallistujaa → 110/60/35/25/10) mukaisena.
- Rinnakkainen claude.ai-artifakti https://claude.ai/artifact/JEPD3UpsfA3XzFARLG4PWT: päivitä sama sivu sinne, kun käyttöliittymä muuttuu.
- Tulokset otetaan Golf GameBookista sellaisenaan (netto = `score`): sovellus ei laske tasoituksia eikä muuta tuloksia (myöskään Cooke-kisoissa, joissa Golf GameBookin netto = brutto).
- Yläosan kuva: `img/hero-800.webp` ja `hero-1536.webp` (omistajan Silver Game -maalaus).
- Summat ovat kolikoita: yksikkö `c` (`UNIT`, funktio `eur`), mutta yläosan vihreällä alueella kokonaan "coins" (funktio `coins`), ei euromerkkejä eikä sanaa "euro" käyttöliittymässä (sarakeotsikko "Jako").
- Pääsy: yhteinen salasana (vain SHA-256-tiiviste `PASS` index.html:ssä, muistetaan laitteella `sg-pass`). Väliaikainen ratkaisu; tuotantoon tulossa kirjautuminen (Firebase, nimetyt käyttäjät). Salasanaa ei kirjoiteta repoon selväkielisenä.
- Osoitekenttä ("Muu kilpailu") ja Säännöt ja asetukset ovat Kisat-välilehden alaosassa (`srccard`); Jako-välilehdellä "Päivitä tulokset" hakee kisan uudelleen.
- Kaudet: `KAUDET` index.html:ssä (uusin ensin), kullakin `year`, `tour` (Golf GameBookin Silver Games -kiertue, `…/api/1/site/tour/{tour}` → `tournaments[]`; löytyy Lahden Golfin Tourit ja rankingit -sivulta) ja `kisat` = varalista + kiertueen ulkopuoliset SG-kisat (`extra: true`, 2026: SG8 Cooke). Kausivalinta näkyy Kisat-välilehdellä, kun kausia on useampi; valinta muistetaan (`sg-kausi`). Jokaisella kaudella oma kisalista, kauden potti (yläosassa) ja kauden potit pelaajittain. Uusi kausi: lisää `KAUDET`-listan alkuun. Puuttuvat SG-kisat löytyvät Lahden Golfin kalenterista: `https://lahdengolf.fi/?controller=ajax&events=1&eventStarts=-1&categoryId=8` (kenttä `link` = Golf GameBook -osoite; ei CORSia, joten vain tätä kautta, ei sovelluksesta). Käyttäjän itse hakemat kisat muistetaan laitteella (`sg-own`).
