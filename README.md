# Tally Counter REST API

## Kuvaus

Tässä projektissa on toteutettu yksinkertainen REST API -laskuri käyttäen:

- Node.js 18
- Express 4.18.2
- Winston 3.11.0

API ylläpitää muistissa kokonaislukuarvoa (counter) ja tarjoaa seuraavat toiminnot:

- Nykyisen arvon lukeminen
- Laskurin kasvattaminen yhdellä
- Laskurin nollaaminen

## Asennus

Asenna riippuvuudet:

```bash
npm install
```

## Palvelimen käynnistys

```bash
node src/main.js
```

Palvelin käynnistyy osoitteeseen:

```
http://localhost:3000
```

## Endpointit

### Kasvata laskuria
```
GET /counter-increase
```

### Lue laskurin arvo
```
GET /counter-read
```

### Nollaa laskuri
```
GET /counter-reset
```

## Lokitus

Lokitus on toteutettu Winstonilla.

Lokiviestien muodot:

Pääohjelma:
```
[MAIN] Starting
[MAIN] Stopping
```

Endpoint:
```
[ENDPOINT] GET '/counter-increase'
```

Laskuri:
```
[COUNTER] increase 1
[COUNTER] read 1
[COUNTER] zeroed 0
```

Lokit kirjoitetaan:
- Konsoliin
- `logs/error.log`
- `logs/combined.log`

## Testaus

API testattiin manuaalisesti:

- Selaimen avulla
- REST clientilla
- Tarkistamalla lokitiedostot

Testauksessa varmistettiin, että:
- Laskuri kasvaa oikein
- Laskurin arvo palautuu oikein
- Laskuri nollautuu oikein
- Kaikki vaaditut lokiviestit kirjoittuvat

## Projektirakenne

```
.
├── .gitignore
├── package.json
├── README.md
├── rest.http
└── src
    ├── logger.js
    ├── main.js
    ├── counter.js
    └── routes.js
```

## Huomioita

- Laskurin tila säilytetään muistissa (ei tietokantaa)
- `node_modules/` on ignoroitu
- `logs/`-kansio on ignoroitu
