// Punto di ingresso: collega canvas, ciclo di gioco e disegno.

import {
  creaMondo,
  avanzaMondo,
  ridimensionaMondo,
  avviaPartita,
  puoRiavviare,
  comando,
  alternaPausa,
  mettiInPausa,
  inPausa,
  tornaAllaHome,
  apriIstruzioni,
  chiudiIstruzioni,
} from './mondo.js';
import { disegnaMondo } from './render.js';
import { collegaInput, azioneDaTasto } from './input.js';
import { leggiRecord, aggiornaRecord } from './record.js';
import { creaInterfaccia } from './interfaccia.js';

// Il canvas e il suo contesto li crea preparaCanvas, gia' della misura giusta:
// quello scritto nella pagina fa solo da segnaposto finche' non si sa quanto e'
// grande lo schermo.
let canvas = document.getElementById('gioco');
let ctx = null;
let scollegaInput = () => {};
const radiceInterfaccia = document.getElementById('interfaccia');
const sicurezza = document.getElementById('sicurezza');

/** Quattro modi di mettere il canvas in pagina, da provare sul telefono vero.
 *  Su iPhone il disegno arriva a schermo sgranato anche con tutti i pixel nel
 *  buffer: e' Safari che lo compone a densita' 1, e da Chromium non si vede.
 *  Si cambiano dalla pausa, toccando la riga delle misure, e quello che regge
 *  diventa l'unico. */
const PROVE = [
  { nome: 'fisso, livello proprio', posizione: 'fixed', livello: true, densitaMassima: 3 },
  { nome: 'fisso', posizione: 'fixed', livello: false, densitaMassima: 3 },
  { nome: 'nella pagina', posizione: 'absolute', livello: false, densitaMassima: 3 },
  { nome: 'nella pagina, densit\u00e0 2', posizione: 'absolute', livello: false, densitaMassima: 2 },
];
let prova = 0;

const mondo = creaMondo(window.innerWidth, window.innerHeight);
// le misure vere le prende adattaCanvas, al primo fotogramma e a ogni cambio

const interfaccia = {
  fps: 0,
  record: leggiRecord(),
  mostraFps: false,
  // le misure di schermo e disegno, che la pausa mostra in piccolo
  diagnostica: '',
  // zone coperte da tacca, isola dinamica e barra di casa
  margini: { alto: 0, destro: 0, basso: 0, sinistro: 0 },
};

/** Legge i margini di sicurezza dal riquadro nascosto in pagina.
 *  Su computer sono tutti zero; su iPhone valgono decine di pixel, e senza
 *  tenerne conto il punteggio finisce sotto l'isola dinamica. */
function leggiMarginiSicurezza() {
  if (!sicurezza) return;
  const stile = getComputedStyle(sicurezza);
  interfaccia.margini = {
    alto: parseFloat(stile.paddingTop) || 0,
    destro: parseFloat(stile.paddingRight) || 0,
    basso: parseFloat(stile.paddingBottom) || 0,
    sinistro: parseFloat(stile.paddingLeft) || 0,
  };
}

/** Quanti pixel veri ci sono in un punto. Lo si chiede due volte, a
 *  JavaScript e al CSS, e vale la risposta piu' alta: se una delle due sbaglia
 *  per difetto, il disegno viene fatto a densita' 1 e ingrandito, ed e' sgranato. */
function densitaSchermo() {
  const dichiarata = window.devicePixelRatio || 1;
  let dalCss = 1;
  for (const d of [3, 2]) {
    if (
      window.matchMedia(`(min-resolution: ${d}dppx)`).matches ||
      window.matchMedia(`(-webkit-min-device-pixel-ratio: ${d})`).matches
    ) {
      dalCss = d;
      break;
    }
  }
  return Math.max(dichiarata, dalCss);
}

/** Quanto e' grande la finestra, in punti.
 *
 *  Aperta dalla Home, l'app occupa tutto lo schermo e ci disegna anche sotto la
 *  barra di stato. Ma Safari, con la barra trasparente, a volte dichiara una
 *  finestra alta quanto lo schermo meno la barra di stato: il canvas si ferma
 *  li', e in fondo resta una fascia nera alta quanto l'isola dinamica. Da
 *  installata, quindi, vale lo schermo; nel browser vale la finestra. */
function misuraFinestra() {
  if (navigator.standalone && window.screen) {
    const corto = Math.min(screen.width, screen.height);
    const lungo = Math.max(screen.width, screen.height);
    const verticale = window.innerHeight >= window.innerWidth;
    return verticale ? { larghezza: corto, altezza: lungo } : { larghezza: lungo, altezza: corto };
  }
  return { larghezza: window.innerWidth, altezza: window.innerHeight };
}

/** Adatta il canvas alla finestra, ma solo se qualcosa e' cambiato davvero.
 *
 *  Quando cambia, il canvas non si ridimensiona: se ne fa uno nuovo, gia' della
 *  misura giusta, e il contesto si chiede dopo. Ridimensionare un canvas che ha
 *  gia' un contesto e' il caso in cui Safari puo' continuare a mostrarlo alla
 *  densita' di prima (WebKit 256260). Succede al primo fotogramma e quando si
 *  ruota il telefono, non durante la corsa. */
function adattaCanvas() {
  const scelta = PROVE[prova];
  const dpr = Math.min(densitaSchermo(), scelta.densitaMassima);
  const { larghezza, altezza } = misuraFinestra();
  if (larghezza === 0 || altezza === 0) return;
  const larghezzaBuffer = Math.round(larghezza * dpr);
  const altezzaBuffer = Math.round(altezza * dpr);
  if (
    ctx &&
    canvas.width === larghezzaBuffer &&
    canvas.height === altezzaBuffer &&
    canvas.dataset.prova === String(prova)
  ) {
    return;
  }

  const nuovo = document.createElement('canvas');
  nuovo.id = 'gioco';
  nuovo.dataset.prova = String(prova);
  nuovo.width = larghezzaBuffer;
  nuovo.height = altezzaBuffer;
  nuovo.style.width = larghezza + 'px';
  nuovo.style.height = altezza + 'px';
  nuovo.style.position = scelta.posizione;
  nuovo.style.transform = scelta.livello ? 'translateZ(0)' : 'none';
  canvas.replaceWith(nuovo);
  canvas = nuovo;
  ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  scollegaInput();
  scollegaInput = collegaInput(canvas, comandiDelDito);

  // L'interfaccia sta in pagina allo stesso modo del canvas, e la pagina e'
  // alta quanto lui: da installata Safari puo' fermare la pagina 59 punti
  // prima del fondo dello schermo, e cio' che ci sta sotto non si vede.
  radiceInterfaccia.style.position = scelta.posizione;
  document.documentElement.style.setProperty('--altezza-schermo', altezza + 'px');
  ridimensionaMondo(mondo, larghezza, altezza);
  // i margini cambiano ruotando il telefono, quindi si rileggono qui
  leggiMarginiSicurezza();
  misure = { larghezza, altezza, dpr, larghezzaBuffer, altezzaBuffer };
}

let misure = null;

/** Le misure che la pausa mostra in piccolo: e' il modo di sapere, dal telefono
 *  vero, quanti pixel usa il disegno e quanto e' alta davvero la pagina. */
function testoDiagnostica() {
  if (!misure) return '';
  const radice = document.documentElement;
  const vista = window.visualViewport;
  const m = interfaccia.margini;
  return (
    `prova ${prova + 1} di ${PROVE.length}: ${PROVE[prova].nome} \u00b7 tocca qui per la prossima\n` +
    `schermo ${misure.larghezza}\u00d7${misure.altezza} \u00b7 densit\u00e0 ${misure.dpr} ` +
    `(dichiarata ${window.devicePixelRatio || 1}) \u00b7 disegno ${misure.larghezzaBuffer}\u00d7${misure.altezzaBuffer}\n` +
    `finestra ${window.innerWidth}\u00d7${window.innerHeight} \u00b7 pagina ${radice.clientWidth}\u00d7${radice.clientHeight} \u00b7 ` +
    `vista ${vista ? Math.round(vista.height) : '-'} \u00b7 margini ${Math.round(m.alto)}/${Math.round(m.basso)}`
  );
}

/** Passa al modo successivo di mettere il canvas in pagina. */
function prossimaProva() {
  prova = (prova + 1) % PROVE.length;
  adattaCanvas();
}

let ultimoTempo = performance.now();
let contatoreFotogrammi = 0;
let tempoContatore = 0;
let statoPrecedente = mondo.stato;

function ciclo(ora) {
  const dt = (ora - ultimoTempo) / 1000;
  ultimoTempo = ora;

  // Controllo a ogni fotogramma invece che sul solo evento `resize`: se la
  // pagina nasce in una scheda nascosta la finestra misura 0x0, e senza questo
  // il canvas resterebbe vuoto per sempre.
  adattaCanvas();

  avanzaMondo(mondo, dt);

  // Il record si aggiorna nell'istante in cui la partita si chiude.
  if (statoPrecedente !== 'finita' && mondo.stato === 'finita') {
    interfaccia.record = aggiornaRecord(mondo.punteggio);
    lasciaSpegnereLoSchermo();
  }
  statoPrecedente = mondo.stato;

  contatoreFotogrammi += 1;
  tempoContatore += dt;
  if (tempoContatore >= 0.5) {
    interfaccia.fps = Math.round(contatoreFotogrammi / tempoContatore);
    contatoreFotogrammi = 0;
    tempoContatore = 0;
  }

  if (inPausa(mondo)) interfaccia.diagnostica = testoDiagnostica();
  disegnaMondo(ctx, mondo, interfaccia);
  aggiornaInterfaccia(mondo, interfaccia);
  if (interfaccia.mostraFps) disegnaFps();
  requestAnimationFrame(ciclo);
}

function disegnaFps() {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '600 12px system-ui, sans-serif';
  ctx.fillText(
    `${interfaccia.fps} fps · ${mondo.velocita.toFixed(1)} m/s · distacco ${mondo.inseguitori.distacco.toFixed(1)}`,
    mondo.vista.larghezza / 2,
    mondo.vista.altezza - interfaccia.margini.basso - 4,
  );
}

function partenza() {
  if (mondo.stato === 'in-gioco' || !puoRiavviare(mondo)) return;
  avviaPartita(mondo);
  tieniAccesoLoSchermo();
}

/** Il pulsante di pausa, e il tocco che riprende da fermo. */
function commutaPausa() {
  if (!alternaPausa(mondo)) return;
  if (inPausa(mondo)) lasciaSpegnereLoSchermo();
  else tieniAccesoLoSchermo();
}

/** Torna alla schermata iniziale e lascia spegnere lo schermo. */
function vaiAllaHome() {
  if (!tornaAllaHome(mondo)) return false;
  lasciaSpegnereLoSchermo();
  return true;
}

// I pulsanti sono in HTML, sopra il canvas: il tocco su un pulsante arriva al
// pulsante e non al canvas, quindi non serve piu' chiedersi se un tocco sullo
// schermo era in realta' su un pulsante. Ognuno chiama una delle funzioni qui
// sopra, le stesse della tastiera.
const aggiornaInterfaccia = creaInterfaccia(document.getElementById('interfaccia'), {
  parti: partenza,
  riprova: partenza,
  istruzioni: () => apriIstruzioni(mondo),
  'chiudi-istruzioni': () => chiudiIstruzioni(mondo),
  pausa: () => {
    if (mondo.stato === 'in-gioco') commutaPausa();
  },
  riprendi: () => {
    if (inPausa(mondo)) commutaPausa();
  },
  home: vaiAllaHome,
  prova: prossimaProva,
});

// Le passate e i tocchi sul canvas. Li collega adattaCanvas, che a ogni cambio
// di misura mette in pagina un canvas nuovo.
const comandiDelDito = {
  azione: (azione) => {
    // Sulle istruzioni qualunque gesto chiude la pagina: non si comanda niente.
    if (mondo.stato === 'istruzioni') chiudiIstruzioni(mondo);
    // In pausa una passata non comanda l'omino: fa solo riprendere.
    else if (inPausa(mondo)) commutaPausa();
    // Fuori dalla partita anche una passata fa partire: chi ha gia' il pollice
    // in movimento non deve scoprire che serviva un tocco secco.
    else if (mondo.stato !== 'in-gioco') partenza();
    else comando(mondo, azione);
  },
  tocco: () => {
    if (mondo.stato === 'istruzioni') chiudiIstruzioni(mondo);
    else if (inPausa(mondo)) commutaPausa();
    else partenza();
  },
};

window.addEventListener('keydown', (evento) => {
  if (evento.key === 'p' || evento.key === 'P' || evento.key === 'Escape') {
    evento.preventDefault();
    if (mondo.stato === 'istruzioni') chiudiIstruzioni(mondo);
    else commutaPausa();
    return;
  }
  if (evento.key === 'h' || evento.key === 'H') {
    evento.preventDefault();
    if (mondo.stato === 'attesa') apriIstruzioni(mondo);
    else vaiAllaHome();
    return;
  }
  const azione = azioneDaTasto(evento.key);
  if (azione) {
    evento.preventDefault();
    if (mondo.stato === 'istruzioni') chiudiIstruzioni(mondo);
    else if (inPausa(mondo)) commutaPausa();
    else if (mondo.stato !== 'in-gioco') partenza();
    else comando(mondo, azione);
    return;
  }
  if (evento.key === 'Enter') {
    evento.preventDefault();
    if (mondo.stato === 'istruzioni') chiudiIstruzioni(mondo);
    else if (inPausa(mondo)) commutaPausa();
    else partenza();
  }
  // diagnostica a richiesta: durante una partita il contatore distrae
  if (evento.key === 'f' || evento.key === 'F') interfaccia.mostraFps = !interfaccia.mostraFps;
  // lo stesso del tocco sulla riga delle misure, nella pausa
  if ((evento.key === 'n' || evento.key === 'N') && inPausa(mondo)) prossimaProva();
});

// --- comportamenti da app installata ---------------------------------------

/** Tenere acceso lo schermo mentre si gioca: senza, dopo qualche secondo senza
 *  tocchi il telefono si spegne in mezzo a una partita. Non e' disponibile
 *  ovunque, e se manca si gioca lo stesso. */
let blocco = null;

async function tieniAccesoLoSchermo() {
  if (!('wakeLock' in navigator) || blocco) return;
  try {
    blocco = await navigator.wakeLock.request('screen');
    blocco.addEventListener('release', () => {
      blocco = null;
    });
  } catch (errore) {
    blocco = null; // batteria bassa o permesso negato: pazienza
  }
}

function lasciaSpegnereLoSchermo() {
  if (!blocco) return;
  blocco.release().catch(() => {});
  blocco = null;
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Chi torna da una chiamata o da un'altra app non deve trovarsi morto:
    // uscire mette in pausa, e si riprende quando si vuole.
    mettiInPausa(mondo);
    lasciaSpegnereLoSchermo();
    return;
  }
  // Il tempo e' andato avanti mentre l'app era dietro, ma il gioco no: senza
  // questo, il primo fotogramma varrebbe un salto enorme.
  ultimoTempo = performance.now();
});

/** Il service worker fa funzionare il gioco senza rete, ma serve solo alla
 *  versione pubblicata: in locale terrebbe in cache i file mentre li si
 *  modifica, che e' esattamente il problema che il dev-server evita. */
function registraServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (['localhost', '127.0.0.1'].includes(location.hostname)) return;
  navigator.serviceWorker.register('./sw.js').catch(() => {
    /* senza service worker si gioca comunque, solo con la rete */
  });
}

adattaCanvas();
registraServiceWorker();
requestAnimationFrame(ciclo);

// utile per ispezionare lo stato dalla console durante lo sviluppo
window.mondo = mondo;
window.interfaccia = interfaccia;
