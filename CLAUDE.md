# Maranza escape, versione 5 - istruzioni per Claude Code

Corsa infinita a tre corsie per un viale di Milano, disegnata nel canvas 2D.
Bersaglio: Safari su iPhone, aggiunto alla schermata Home come PWA. Nessuna
build, nessuna dipendenza a runtime: i file si pubblicano cosi' come sono.

La versione 5 e' la 2D di `maranza-escape` con una faccia nuova: le regole
sono quelle, l'interfaccia no. Il README spiega il gioco e l'aspetto; qui c'e'
solo cio' che serve per non rompere niente.

## Chi fa cosa

| dove | cosa | cosa non deve mai esserci |
|---|---|---|
| `src/` tranne i quattro sotto | regole, stato, collisioni, punteggio | DOM, canvas, pixel |
| `src/render.js` | la strada e cio' che ci sta sopra, nel canvas | testi e pulsanti dell'interfaccia |
| `src/interfaccia.js` + `stile/interfaccia.css` | punteggio, schermate, pulsanti, in HTML sopra il canvas | regole di gioco, modifiche al mondo |
| `src/testi.js` | come si scrivono numeri, metri, avvisi (puro, testato) | DOM |
| `src/main.js` | il collante: ciclo, comandi, ridimensionamento | logica di gioco |

L'interfaccia legge lo stato e lo mostra, non lo cambia mai. Quale schermata si
vede lo decide il CSS da `data-stato`, non un `if`. I pulsanti hanno un
`data-azione` e chiamano le funzioni che passa `main.js`, le stesse dei tasti.
La radice e' `pointer-events: none`, perche' le passate devono arrivare al
canvas: solo pulsanti e foglio delle istruzioni riprendono i tocchi.

## L'aspetto: un segno solo

Tutto cio' che non e' strada e' un adesivo: bordo nero spesso, ombra netta in
basso a destra, niente sfumature. Un colore d'azione (verde acido `#C8FF2E`),
il rosso solo per il pericolo, i colori dei poteri solo per riconoscerli; sono
gli stessi in `interfaccia.css` e in `COLORI` dentro `render.js`, e vanno
cambiati in tutti e due. Le icone dei poteri sono gli stessi tracciati SVG
nell'HTML e nei `Path2D` di `render.js`.

Le misure sono pixel di un iPhone largo 393 moltiplicati per `--u`. Ogni cosa
che tocca un bordo usa `--alto`, `--fondo`, `--sinistra`, `--destra`, che
contengono i margini di sicurezza. Le schermate si accendono con opacita' e
`visibility`, non con `display`: senza `visibility: hidden` i pulsanti di una
schermata invisibile resterebbero cliccabili.

## Comandi

```bash
python dev-server.py          # http://localhost:8775, solo da questo computer
npm test                      # i test di tests.html in un browser senza finestra
npm run vetrina               # ogni schermata in schermate/, su un iPhone 15 Pro
npm run immagini              # icone e schermate di avvio in icone/
```

Non chiedere all'utente "controlla se si vede bene": `npm run vetrina` e poi
si leggono i PNG. E' Chromium, non Safari: fotogrammi e app installata si
verificano sul telefono.

## Regole che hanno gia' morso

- Ogni file che la pagina carica va nell'elenco `FILE` di `sw.js`, o offline
  il gioco non parte. I test lo controllano per moduli, foglio e carattere.
- Ogni file di test nuovo va importato in `tests.html`.
- `VERSIONE` in `sw.js` la allunga da sola la pubblicazione col commit; chi
  pubblica a mano la deve cambiare.
- La pubblicazione (`.github/workflows/pubblica.yml`) parte a ogni push su
  `main` ed esegue i test prima.

## Convenzioni

Italiano per codice, nomi e commenti. Niente accenti ne' apostrofi tipografici
nei sorgenti (`perche'`, `e'`); nel testo che va a schermo gli accenti veri ci
vanno. I commenti dicono perche', non cosa.
