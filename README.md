# Silvereiden pottijako

Laskee Silver Games -kilpailun pottijaon suoraan Golf GameBookin kilpailusivulta.

Käyttö: avaa sivu, liitä kilpailusivun osoite (esim. `https://tournament-site.golfgamebook.com/tournament/83870`) ja paina **Laske jako**.
Suora linkki tiettyyn kilpailuun: `…/silver-games/?k=83870`. Kisat-välilehdellä on kauden kilpailut ja kauden pottien yhteenveto; uusi kisa lisätään `KISAT`-listaan index.html:ssä.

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

- Summat pyöristetään 5 euroon niin, että lohkon potti jaetaan kokonaan: ensin alas viiteen, jäljelle jäävät vitoset sijoille, joilta pyöristys vei eniten (viimeinen sija viimeisenä). Esim. 48 osallistujaa → 110 / 60 / 35 / 25 / 10 €.
- Tasatuloksissa jaettujen sijojen palkinnot lasketaan yhteen ja jaetaan tasan alas täyteen euroon.
- Birkku = reiän lyöntitulos yksi alle parin (brutto). Birkun arvo = birkkupotti / birkkujen määrä alas täyteen euroon. Eagle kahtena birkkuna (vaihdettavissa).
- Jäännös menee silveripossuun.
- Tasoitus: netto lasketaan pelitasoituksella, joka jaetaan reikien HCP-numeroiden mukaan. Kun Golf GameBookin kisassa ei ole tasoituksia (Cooke-kisat), sovellus laskee pelitasoituksen itse Yellow-tiiltä: indeksi × slope / 113 + (CR − par).

## Tekniikka

Yksi tiedosto `index.html`, ei käännösvaihetta. Tulokset haetaan selaimessa Golf GameBookin julkisesta rajapinnasta
`https://tournament-api.golfgamebook.com/api/1/site/tournament/{id}/leaderboard`. Julkaistaan GitHub Pagesilla.
Sama sivu on myös claude.ai-artifaktina (https://claude.ai/artifact/JEPD3UpsfA3XzFARLG4PWT), jossa haku ei ole sallittu, joten siellä tulokset liitetään käsin.
