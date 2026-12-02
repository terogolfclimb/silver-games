# SilverGameBook

Laskee Silver Games -kilpailun pottijaon suoraan Golf GameBookin kilpailusivulta.

Käyttö: avaa sivu, liitä kilpailusivun osoite (esim. `https://tournament-site.golfgamebook.com/tournament/83870`) ja paina **Laske jako**.
Suora linkki tiettyyn kilpailuun: `…/silver-games/?k=83870`. Muut kisat -välilehdellä lasketaan epävirallinen SG (toisen kilpailun yhteydessä): rastitaan osallistuneet, jaon voi jakaa linkillä. Kisat-välilehdellä on kauden kilpailut ja kauden pottien yhteenveto; uusi kisa lisätään `KISAT`-listaan index.html:ssä.

## Säännöt

- Pelimaksu 20 € menee kokonaan pottiin ja jaetaan neljään lohkoon: etuysi, takaysi, 18 reikää (netto) ja birkut (5 € kukin).
- Jakajat osallistujamäärän mukaan:

| Osallistujia | Jakajia | Jako |
|---|---|---|
| 2–9 | 1 | 100 % |
| 10–19 | 2 | 65 / 35 % |
| 20–29 | 3 | 50 / 30 / 20 % |
| 30–39 | 4 | 45 / 30 / 15 / 10 % |
| 40– | 5 | 45 / 25 / 15 / 10 / 5 % |

- Summat lasketaan 1 coinsin tarkkuudella, desimaalit aina alaspäin (2,9 → 2). Esim. 53 osallistujaa, lohko 265 → 119 / 66 / 39 / 26 / 13; jäännös silveripossuun.
- Tasatuloksissa jaettujen sijojen palkinnot lasketaan yhteen ja jaetaan tasan alas täyteen euroon.
- Birkku = reiän lyöntitulos yksi alle parin (brutto). Birkun arvo = birkkupotti / birkkujen määrä alas täyteen euroon. Eagle kahtena birkkuna (vaihdettavissa).
- Jäännös menee silveripossuun.
- Tulokset (netto) tulevat Golf GameBookista sellaisenaan. Poikkeus Cooke: tasoituslyönnit jaetaan Silvereiden omilla reikien HCP-numeroilla (4,8,2,18,16,10,12,6,14 | 3,5,11,13,7,15,9,17,1), pelitasoitus kisapäivän indeksistä Yellow-tiiltä.

## Tekniikka

Yksi tiedosto `index.html`, ei käännösvaihetta. Tulokset haetaan selaimessa Golf GameBookin julkisesta rajapinnasta
`https://tournament-api.golfgamebook.com/api/1/site/tournament/{id}/leaderboard`. Julkaistaan Firebase Hostingiin (https://silvergamebook.web.app); possun saldoa muokkaa admin.
Sama sivu on myös claude.ai-artifaktina (https://claude.ai/artifact/JEPD3UpsfA3XzFARLG4PWT), jossa haku ei ole sallittu, joten siellä tulokset liitetään käsin.
