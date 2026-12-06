# Maranza escape

Gioco di corsa infinita nel browser, ambientato su una via a grande scorrimento di
Milano: tre corsie d'asfalto, la sede del tram con le rotaie e la linea aerea da una
parte, la fila delle auto in sosta dall'altra, i platani sui marciapiedi. Lungo la
corsa si passa davanti al Duomo, alla Galleria, alla Torre Velasca e al Bosco
Verticale, e si corre sotto l'Arco della Pace. Un omino bianco scappa da un branco
di maranza col cappellino, il borsello a tracolla e il coltello in mano: si saltano
le buche, si schivano i monopattini cambiando corsia e ci si abbassa sotto i
lampioni caduti.
HTML5 Canvas e JavaScript vanilla, nessuna dipendenza da installare. La strada e'
disegnata nel canvas; punteggio, schermate e pulsanti sono HTML e CSS sopra di lei.

E' pensato per stare sulla schermata Home di un iPhone: manifest, icone,
funzionamento senza rete e schermo che non si spegne mentre giochi.

## Come si gioca

Il telefono si tiene **in verticale**. Si comanda scorrendo il dito:

| Passata | Cosa fa | Ostacoli che serve a passare |
| --- | --- | --- |
| a lato | cambia corsia | il maranza sul monopattino, che ti arriva **contromano**, e **l'Arco della Pace**, che si passa solo dal fornice centrale: i due piloni chiudono le corsie laterali |
| in alto | salta | la buca (una, due o tre corsie) e l'**aiuola del sindaco**, cassone di cemento con l'erba alta che non taglia nessuno (una o due corsie) |
| in basso | ti abbassi | il **ponticello** di ghisa che scavalca la strada |

Quel che non copre tutte e tre le corsie si puo' sempre anche scansare di lato. Il
gesto proprio dell'ostacolo e' quello che funziona **sempre**, anche quando
l'ostacolo prende tutta la strada.

Il **pulsante di pausa** sta in alto a destra: ferma tutto, orologio compreso, e i
secondi che restano ai bonus non scorrono. Si riprende con **Riprendi**, o toccando
lo schermo. Il gioco si mette in pausa **da solo** quando l'app finisce in
secondo piano: chi risponde a una chiamata non deve tornare e trovarsi morto.

Dalla schermata iniziale si apre **come si gioca**, che spiega i gesti, gli ostacoli
e i poteri con le icone vere del gioco. Dalla pausa e dalla schermata di sconfitta si
puo' **tornare alla home**.

Da tastiera, per provarlo sul computer: frecce o `WASD`, spazio per saltare,
`Invio` per cominciare, `P` o `Esc` per la pausa, `H` per le istruzioni e per tornare
alla home, `F` per il contatore di fotogrammi.

Il monopattino e' alto, saltargli sopra non funziona; abbassarsi dentro una buca non
serve a niente. Due ostacoli non capitano mai nello stesso punto, e fra uno e l'altro
c'e' sempre lo spazio per rimettersi in piedi.

### Tre errori e ti prendono

Non ci sono tre vite con tre cuoricini: c'e' un numero solo, il **distacco** in metri
fra te e i maranza, e quel numero ha tre tacche. Si vede nella barra in alto a destra
e, soprattutto, si vede in fondo allo schermo — piu' si avvicinano, piu' diventano
grandi.

- si parte con 16 metri di vantaggio;
- ogni errore ne costa un terzo esatto, e ti fa barcollare;
- **il terreno perso non si riprende**, se non con uno spritz.

Quindi al terzo errore sei a zero e ti prendono, e non c'e' corsa pulita che tenga.
(Prima il distacco si riguadagnava correndo bene, e capitava di sbagliare cinque
volte senza perdere: era troppo comodo, e il conto non tornava mai con quello che il
giocatore aveva in testa.)

### Monete e bonus

Le monete valgono 25 punti l'una, i metri uno. Stanno nella corsia che l'ostacolo
lascia libera, o in arco sopra le buche: prenderle tutte vuol dire aver saltato al
momento giusto.

| Bonus | Cosa fa | Come si vede |
| --- | --- | --- |
| scudo | si mangia un errore, poi si consuma | ti affianca un poliziotto, e sparisce quando lo scudo si consuma |
| scatto | qualche secondo a tutta velocita', passando attraverso gli ostacoli | sali su una fuoriserie rossa scoperta, due fanali tondi per lato, e compare la scritta **car sharing** |
| calamita | per qualche secondo le monete vengono a te anche dalle altre corsie | e' una carta di pagamento vera, col chip e il contactless, che gira e mostra fronte e retro; compare la scritta **oggi si fattura** |
| **spritz** | ti ridà una vita: cancella un errore e ti restituisce il terreno perso | un bicchiere pieno, con la fetta d'arancia |
| **Madonnina** | dieci secondi al triplo della velocita' — il doppio della fuoriserie — e non ti tocca niente | in strada e' la statua d'oro, e d'oro resta anche nel pannello e nelle istruzioni; il gioco si ferma due secondi, lei appare in mezzo ai raggi, poi si riparte con l'aureola |

La Madonnina e' rarissima: la prima non prima di milleduecento metri, e poi una ogni
due chilometri e mezzo. E' la statua in cima alla guglia maggiore del Duomo, e per
quei dieci secondi non ti prende nessuno.

Lo **spritz** sta esattamente a meta' strada fra una Madonnina e la successiva (e il
primo a meta' strada verso la prima): e' il rifornimento di meta' viaggio, ed e'
l'unica cosa al mondo che restituisce terreno gia' perso. Preso senza errori da
recuperare non regala niente — salute e via.

### E si stringe

Piu' si va avanti, piu' il gioco stringe, e su due fronti insieme:

| dopo | velocita' | secondi fra un ostacolo e l'altro |
| --- | --- | --- |
| 200 m | 13,6 m/s | 3,9 |
| 1 km | 21 m/s | 2,2 |
| 2 km | 27,6 m/s | 1,4 |
| 3 km e oltre | 30 m/s | 1,2 |

La velocita' cresce per due minuti buoni prima di toccare il tetto, e la distanza fra
gli ostacoli si accorcia fino ai trenta metri di `SPAZIO_MINIMO`. Sotto non si
scende, ed e' una soglia con una ragione precisa: un salto alla velocita' massima
copre diciannove metri, e con meno spazio si atterrerebbe dentro l'ostacolo dopo.

Il record e' salvato nel browser di questo telefono e non va da nessun'altra parte.

## L'aspetto

La versione 5 ha cambiato faccia, non regole. Tutto quello che non e' strada segue
un segno solo, l'**adesivo**: bordo nero spesso, ombra netta spostata in basso a
destra, niente sfumature, e qualche pezzo appena storto, come attaccato di fretta. Lo
hanno il titolo, i pulsanti, il punteggio, i poteri in corsa, l'avviso che compare
quando ne prendi uno e l'icona dell'app.

| Ruolo | Colore | Dove |
| --- | --- | --- |
| inchiostro | `#121212` | bordi, ombre, fondi delle schermate, sfondo dell'app |
| carta | `#FFFFFF` | testo, adesivi neutri |
| verde acido | `#C8FF2E` | l'azione: il pulsante che si preme, il titolo, le monete raccolte |
| rosso | `#FF3B3B` | il pericolo: "Preso", l'ultima tacca del distacco |
| scudo, scatto, calamita, spritz, Madonnina | `#5CB8FF`, `#FF8A3D`, `#C3A8FF`, `#FF6B4A`, `#FFE14D` | ogni potere ha il suo colore, uguale in strada, nel pannello e nell'avviso |

Il nero domina, il verde acido e' l'unico colore d'azione, gli altri servono a
riconoscere qualcosa e non a decorare. Due poteri fanno eccezione al segno, e di
proposito: la carta di credito e la Madonnina non sono icone ma oggetti, in strada e
in miniatura nell'interfaccia. La carta e' una carta di pagamento vera (banca e
circuito inventati, "Maranza" e "Fattura"), la Madonnina e' sempre d'oro, statua in
strada e medaglia nel pannello. Il carattere e' **Bricolage Grotesque**,
variabile, salvato in `stile/caratteri/` (licenza OFL accanto): in corsa si legge
stretto e pesante, nelle spiegazioni largo e normale. Niente si scarica da fuori,
quindi il gioco resta uguale anche senza rete.

Le misure sono scritte in pixel di un iPhone largo 393 e moltiplicate per `--u`, che
cresce sugli schermi grandi con la stessa formula della versione precedente: le
proporzioni restano quelle disegnate. Ogni cosa che tocca un bordo legge i margini
di sicurezza, cosi' nulla finisce sotto l'isola dinamica o la barra di casa.

Quale schermata si vede lo decide il foglio di stile, non il codice: `interfaccia.js`
copia lo stato della partita nell'attributo `data-stato` e il CSS accende la
schermata giusta. I pulsanti chiamano le stesse funzioni dei tasti, quindi un
pulsante non puo' fare niente che da tastiera non si potrebbe fare.

## Installarla sull'iPhone

Il gioco e' fatto di file statici, non serve nessuna build: si pubblica la radice
del progetto e la si aggiunge alla Home.

1. Crea un repository **pubblico** su GitHub (Pages e' gratuito solo sui pubblici).
2. `git remote add origin <url>` e `git push -u origin main`.
3. Su GitHub: **Settings -> Pages**, sorgente **GitHub Actions**. Da li' in poi ogni
   push su `main` passa da `.github/workflows/pubblica.yml`: esegue i test in un
   browser vero e, se passano, pubblica. Dopo un paio di minuti il gioco e' online.
4. Sul telefono, apri l'indirizzo in **Safari** (non in Chrome: solo Safari puo'
   aggiungere alla schermata Home su iOS).
5. Tocca **Condividi** e poi **Aggiungi a Home**.

Da installata si apre a schermo intero, senza barre del browser, e da li' in poi
funziona anche **senza rete**. Lo schermo non si spegne mentre giochi, il gioco
riprende senza scatti se arriva una chiamata, e i margini di tacca e isola dinamica
sono rispettati.

Tutti i percorsi del progetto sono relativi (`./src/...`, `start_url: "./"`), quindi
funziona anche quando il sito non sta nella radice del dominio, come succede appunto
su GitHub Pages.

> **`VERSIONE` in `sw.js` e' cio' che manda in pensione la cache precedente**: senza
> cambiarla, chi ha gia' aperto il gioco continuerebbe a vedere la versione vecchia.
> La pubblicazione automatica ci attacca da sola il commit, quindi ogni pubblicazione
> ne ha una nuova. Chi pubblica a mano, da un ramo, la deve cambiare lui.

## Come si avvia sul computer

Doppio clic su **`avvia_maranza.bat`**: accende il server e apre il browser da solo.
Per spegnere, si chiude quella finestra. Per usare un'altra porta:
`avvia_maranza.bat 8790`.

A mano, lo stesso risultato:

```bash
python dev-server.py
```

Poi apri <http://localhost:8775/>. Serve un server perche' i moduli ES non si caricano
da `file://`: aprendo `index.html` con un doppio clic si vede solo lo sfondo. Il
server e' `http.server` con le intestazioni di cache disattivate, cosi' dopo una
modifica il browser non serve la versione precedente.

### Il server di sviluppo non e' raggiungibile dalla rete

Scelta voluta: `dev-server.py` ascolta **solo** su `127.0.0.1`. Non ha alcuna
autenticazione e servirebbe tutti i file della cartella a chiunque sia collegato alla
stessa Wi-Fi. Per giocare dal telefono si usa la versione pubblicata, non il server
di sviluppo.

## Come si testa

Apri <http://localhost:8775/tests.html>: la pagina esegue i test della logica pura e
stampa l'esito (il titolo della scheda diventa `TEST OK (n)` o `TEST FALLITI (n)`).

I test non hanno bisogno di Node ne' di alcun framework: `test/mini-test.js` sono una
sessantina di righe. Ogni nuovo file di test va aggiunto all'elenco di import in
`tests.html`.

Chi ha Node puo' farli girare senza aprire niente, in un browser senza finestra: e'
quello che fa la pubblicazione prima di mandare il gioco online.

```bash
npm install        # una volta sola: scarica Playwright
npx playwright install chromium
npm test
```

Aperta dal telefono, la stessa `tests.html` prova la logica dentro Safari vero.

## Guardare le schermate

```bash
npm run vetrina                      # tutte, in schermate/
node strumenti/vetrina.js --densita 1
node strumenti/vetrina.js --densita 6   # 2358x5112, per guardare i dettagli
npm run studio                       # gli oggetti da soli, a 2560x1440
```

Fotografa home, istruzioni, corsa, distacco critico, pausa, apparizione e fine su un
iPhone 15 Pro, coi margini di sicurezza veri. Lo stato lo prepara a mano con le
funzioni del gioco: il percorso e' casuale, e aspettare correndo che esca uno scudo
non e' riproducibile. E' Chromium e non Safari: va bene per impaginazione, colori e
testi, non per fotogrammi e comportamento dell'app installata, che si guardano sul
telefono.

`studio` disegna da soli e in grande la fuoriserie, la carta di credito davanti e
dietro, la Madonnina e le loro miniature nel pannello (`strumenti/studio.html`). In
strada sono piccoli e passano in fretta, e una schermata ingrandita mostra i pixel,
non il disegno: qui il disegno e' fatto alla misura finale e resta netto.

## Rigenerare icone e schermate di avvio

```bash
npm run immagini
```

L'icona sta in `strumenti/icona.html`, che si apre anche a mano nel browser: l'omino
che scappa, ritagliato come un adesivo sul verde acido. Le schermate di avvio sono
fotografie della home vera col solo titolo, una per ogni misura di iPhone, cosi' il
titolo sta esattamente dove lo ritrovi un attimo dopo, quando la strada gli compare
dietro.

## Com'e' fatto

Tutta la logica sta in moduli puri, senza alcun riferimento al DOM: si possono
eseguire e testare da soli. Solo `main.js`, `input.js` e `render.js` sanno che esiste
un browser.

| File | Responsabilita' |
| --- | --- |
| `src/costanti.js` | le misure del mondo: corsie, gravita', velocita', altezze |
| `src/proiezione.js` | da metri a pixel: e' qui che la strada diventa prospettica |
| `src/corridore.js` | l'omino bianco: corsia, salto, scivolata, altezza della testa |
| `src/ostacoli.js` | i tre ostacoli e la regola che dice quando ti prendono |
| `src/percorso.js` | genera la strada davanti: ostacoli, monete, bonus |
| `src/inseguitori.js` | il distacco dai maranza: penalita', recupero, cattura |
| `src/citta.js` | la sezione della via e dove stanno palazzi, monumenti, alberi, auto e tram |
| `src/pennello.js` | le cinque forme prospettiche con cui e' disegnato tutto il mondo |
| `src/figure.js` | persone e monopattini, di spalle e di fronte; il branco della home |
| `src/monumenti.js` | le facciate dei monumenti, disegnate per essere riconosciute |
| `src/mondo.js` | stato della partita e sua evoluzione: urti, raccolte, fine |
| `src/record.js` | record personale in localStorage |
| `src/render.js` | tutto il disegno sul canvas: la strada e cio' che ci sta sopra |
| `src/interfaccia.js` | punteggio, schermate e pulsanti in HTML: legge il mondo, non lo cambia |
| `src/testi.js` | come si scrivono numeri, metri e avvisi; logica pura, coi suoi test |
| `stile/interfaccia.css` | l'aspetto dell'interfaccia: adesivi, colori, misure, animazioni |
| `src/input.js` | dito e tastiera tradotti in comandi |
| `src/main.js` | canvas, ciclo di gioco, schermo sempre acceso, service worker |
| `src/rng.js` | generatore deterministico, usato dalla citta' e dai test |
| `sw.js` | cache dei file: e' cio' che fa funzionare il gioco senza rete |
| `manifest.json` | nome, icone e `display: standalone` dell'app installata |
| `strumenti/` | test senza finestra, fotografie delle schermate, icone e schermate di avvio |
| `.github/workflows/pubblica.yml` | test e pubblicazione su GitHub Pages a ogni push su `main` |

Qualche scelta che vale la pena conoscere prima di mettere le mani al codice:

- **Il mondo e' in metri, non in pixel.** Una corsia e' larga 2 metri, l'omino e' alto
  1,75, il salto ne fa 1,3. Cosi' le regole del gioco non cambiano al cambiare dello
  schermo: la conversione la fa solo `proiezione.js`, in un punto solo.
- **La telecamera guarda dritta davanti a se',** quindi la proiezione e' una sola
  divisione. La distanza focale la decide la larghezza della finestra (la strada deve
  starci dentro), con un tetto dettato dall'altezza (l'omino deve restare in campo):
  e' cosi' che il gioco regge sia in verticale sul telefono sia in una finestra larga.
- **Si disegna dal lontano al vicino.** Non c'e' nessun controllo di profondita':
  l'ordine di disegno *e'* la profondita'. Ogni elenco viene ordinato per z
  decrescente prima di passare al pennello.
- **Saltando si e' in aria dal primo istante,** anche coi piedi ancora a due dita
  dall'asfalto. In discesa invece la quota conta davvero. Senza questa asimmetria,
  chi salta un attimo prima del bordo della buca ci cadeva dentro lo stesso, e non si
  capiva perche'.
- **L'ombra del lampione caduto e' tenue di proposito**, e i rattoppi dell'asfalto
  sono grigi e mai neri. Qualunque macchia scura sulla strada, vista da vicino, si
  legge come una buca: in un gioco dove le buche si saltano sarebbe un inganno.
- **Le buche non sono rettangoli.** Ognuna ha un contorno frastagliato suo, generato
  una volta sola dalla sua posizione, quindi sempre uguale a se stesso. Non e'
  un'ellisse ma un rettangolo smussato: l'urto usa il riquadro pieno, e un contorno
  tondo lascerebbe scoperte le due punte laterali, dove si cadrebbe in una buca che
  li' non si vede. C'e' un test che lo verifica corsia per corsia.
- **La corsa e' disegnata per come si vede da dietro**, che non e' come si vede di
  profilo. Le gambe non si aprono avanti e indietro sullo schermo, perche' quel
  movimento va nella direzione in cui si guarda: quello che si vede e' il tallone
  che si alza dietro con la pianta della scarpa che lampeggia, il busto che
  sobbalza due volte per falcata e il braccio che esce di lato quando va indietro.
  Le braccia si disegnano **prima** del busto apposta, cosi' quella che va avanti
  gli finisce dietro.
- **La pausa ferma l'orologio del mondo, non solo la strada.** I secondi che restano
  a scatto e calamita sono contati su quell'orologio: fermarlo li ferma con se',
  senza doverli salvare e rimettere a posto.
- **Un ostacolo per volta.** Il generatore non mette mai due ostacoli sovrapposti, e
  la distanza minima fra uno e l'altro cresce con la velocita': serve il tempo di
  vederlo arrivare. Un test lo verifica su quattro chilometri di strada e cinque semi
  diversi.
- **I maranza si disegnano in coordinate schermo, non nel mondo.** Stanno *dietro* la
  telecamera, quindi una z da proiettare non ce l'hanno: crescono dal fondo dello
  schermo man mano che si avvicinano. E' una bugia prospettica, ed e' l'unico modo di
  vedere in faccia il pericolo che ti sta alle spalle.
- **La citta' e' lunga 760 metri e si ripete.** Nessuno se ne accorge (fra un
  passaggio e l'altro corrono minuti) e in cambio la scena si genera una volta sola,
  con un seme fisso: la strada dev'essere sempre la stessa strada, non un posto
  diverso a ogni partita. I monumenti — Galleria, Duomo, Torre Velasca, Bosco
  Verticale, Arco della Pace — stanno in punti stabiliti, non a caso.
- **L'Arco della Pace e' un ostacolo, non piu' un monumento da guardare.** Il varco e'
  il fornice centrale, e il fornice centrale e' **esattamente la corsia di mezzo**: i
  due fornici laterali cadono sulla sede del tram e sulla fascia di sosta, fuori dalla
  carreggiata, cosi' non promettono un passaggio che non c'e'. E' l'unico ostacolo con
  le corsie non attaccate — chiude la prima e la terza — e per lui `corsieOstacolo`
  legge un elenco esplicito invece di contare da `corsiaInizio`.
- **L'apparizione della Madonnina ferma il mondo, non il programma.** Durante i due
  secondi l'orologio del gioco sta fermo e a scorrere e' solo il cronometro
  dell'apparizione: per questo i dieci secondi di potere partono quando l'apparizione
  finisce, e non se ne perdono due per strada.
- **Una buca ha dentro il suo vuoto.** La profondita' si ottiene ritagliando
  l'imboccatura e mettendoci dentro il fondo, che e' la stessa forma settanta
  centimetri piu' in basso e quindi proiettata piu' in giu'. Quel che avanza fra
  le due — la striscia in alto — e' la **parete di fondo**, l'unica che da questa
  telecamera si vede: quella vicina guarda dall'altra parte. Senza il ritaglio il
  fondo sborderebbe sull'asfalto *davanti* alla buca e sembrerebbe un'ombra
  sbavata.
- **La citta' si disegna in due passate**, prima i palazzi e poi gli arredi.
  L'ordine di disegno fa da profondita', e un palazzo e' lungo venti metri:
  ordinando tutto insieme per la sola z d'attacco, un palazzo che comincia poco
  piu' avanti finisce sopra il cartello della metro che gli sta davanti di lato.
  Due passate tolgono il problema alla radice, perche' gli arredi stanno sempre
  piu' vicini alla strada dei muri.
- **I cartelli della metro sono piu' grandi del vero.** Uno a misura di realta'
  sarebbe illeggibile gia' a venti metri, e un cartello che non si legge non e'
  un cartello. Il pannello sta su un piano a z costante, dove la proiezione e'
  affine: per questo il nome della fermata si puo' scrivere dritto e resta
  dritto.
- **Di un monumento si guarda la facciata, non il fianco.** Percio' i monumenti
  sono disegnati sul piano di testa — quello che ci guarda mentre ci si corre
  incontro — e stanno sul filo della strada invece che arretrati come i palazzi:
  una facciata che comincia otto metri di lato esce dallo schermo prima di farsi
  riconoscere. Ognuno ha davanti una **piazza** di settanta metri senza edifici,
  senza la quale il Duomo resterebbe dietro l'ultimo palazzo della fila. Di ognuno
  e' disegnato solo quel poco che lo rende inconfondibile: del Duomo le guglie, i
  cinque portali e la Madonnina; della Velasca il cappello sui puntoni; della
  Galleria l'arcone col timpano e la volta di vetro; del Bosco le due torri
  sfalsate con gli alberi sui balconi.
- **L'Arco della Pace ha tre buchi veri.** I fornici non sono dipinti scuri: sono
  ritagliati riempiendo contorno esterno e archi in un percorso solo con la regola
  pari-dispari, quindi attraverso si vede la strada. Un velo scuro al posto del
  buco lo farebbe sembrare tappato.
- **Il cappellino dei maranza si distingue da un casco per le proporzioni**: la
  calotta e' alta e tonda, la visiera e' piu' stretta della calotta ed e' piu'
  scura, perche' sporgendo si mette in ombra da sola. Senza quello stacco viene
  fuori un elmetto da cantiere.
- **I monopattini arrivano contromano**, e questo si mangia il tempo di reazione:
  la velocita' con cui ti si avvicina un ostacolo fermo e' la tua, con loro e' la
  somma delle due. Il generatore lo compensa facendoli nascere piu' avanti, di
  quel tanto che si mangeranno (`spintaPerAvvicinamento`), e facendo partire da
  li' il conto della distanza per l'ostacolo successivo. Cosi' li si incontra con
  lo stesso preavviso di una buca, e la distanza minima garantita fra un ostacolo
  e l'altro resta vera. Cominciano a muoversi solo da cinquanta metri, che e'
  quello che rende il conto possibile.
- **Il monopattino di faccia e quello di lato sono due disegni diversi**, non lo
  stesso girato. Di faccia si vede una ruota sola di taglio, il manubrio largo e
  il faro acceso — ed e' il faro a dire da lontano che quello ti viene incontro
  invece di scappare come te. Di lato si vedono le due ruote, la pedana e il
  piantone inclinato: e' quello parcheggiato sulla schermata iniziale, ed e' di
  lato che si capisce cosa sia.
- **I due lati della via sono diversi apposta**: a sinistra la sede tranviaria con le
  rotaie, i pali e ogni tanto un tram fermo, a destra la fila delle auto in sosta con
  la riga blu. Una via simmetrica sembra un rendering; una via col tram da una parte
  e le macchine dall'altra sembra un posto. La sezione completa — carreggiata, fascia
  laterale, marciapiede, filo dei palazzi — sta scritta in cima a `citta.js`.
- **Niente arredi a ridosso dell'obiettivo.** Lampioni, alberi e ruote delle auto
  smettono di disegnarsi quando la telecamera li ha quasi addosso: a mezzo metro
  diventano sbarre e dischi neri grandi come lo schermo. La soglia e' scelta perche'
  cadano fuori dai bordi, non perche' spariscano mentre li stai ancora superando.
- **La scivolata e' una posa a se',** non la figura in piedi schiacciata: schiacciata
  verrebbe una testa ovale e le braccia spalancate, e da dietro non si capirebbe cosa
  sta succedendo.
