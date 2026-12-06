// L'interfaccia: punteggio, schermate e pulsanti, in HTML sopra il canvas.
//
// Legge lo stato del mondo e lo mostra; non lo cambia mai da sola. I pulsanti
// chiamano le funzioni che le passa main.js, le stesse che chiama la tastiera:
// cosi' un pulsante non puo' fare niente che da tasto non si potrebbe fare.
//
// Quale schermata si vede non lo decide un `if`: questo modulo copia
// `mondo.stato` nell'attributo `data-stato` della radice, e il foglio di stile
// accende la schermata giusta. Uno stato nuovo non puo' lasciare in scena i
// resti del precedente.

import {
  scattoAttivo,
  calamitaAttiva,
  madonninaAttiva,
  rimastoScatto,
  rimastoCalamita,
  rimastoMadonnina,
  puoRiavviare,
  DURATA_SCATTO,
  DURATA_CALAMITA,
  DURATA_MADONNINA,
  GRIDO_SCONFITTA,
} from './mondo.js';
import { numero, metri, monete, spiegazione, avvisoPer, tacchePiene } from './testi.js';

/** Riavvia un'animazione CSS: togliere e rimettere la classe non basta, il
 *  motore se ne accorge solo se in mezzo c'e' un ricalcolo dell'impaginazione. */
function rilancia(elemento, classe) {
  elemento.classList.remove(classe);
  void elemento.offsetWidth;
  elemento.classList.add(classe);
}

/** Collega l'interfaccia. `azioni` mappa il `data-azione` di ogni pulsante
 *  sulla funzione da chiamare. Ritorna `aggiorna(mondo, info)`, da chiamare a
 *  ogni fotogramma. */
export function creaInterfaccia(radice, azioni) {
  const campi = {};
  for (const elemento of radice.querySelectorAll('[data-campo]')) {
    campi[elemento.dataset.campo] = elemento;
  }
  const poteri = {};
  for (const elemento of radice.querySelectorAll('[data-potere]')) {
    poteri[elemento.dataset.potere] = elemento;
  }
  const tacche = [...campi.distacco.querySelectorAll('.tacca')];

  radice.addEventListener('click', (evento) => {
    const pulsante = evento.target.closest('[data-azione]');
    if (!pulsante || !radice.contains(pulsante)) return;
    evento.preventDefault();
    const azione = azioni[pulsante.dataset.azione];
    if (azione) azione();
    // Senza, dopo un clic col mouse il pulsante resta col fuoco, e il primo
    // Invio da tastiera lo ripremerebbe invece di fare quel che fa Invio.
    pulsante.blur();
  });

  // Il DOM si tocca solo quando qualcosa cambia davvero: a sessanta
  // fotogrammi al secondo, riscrivere lo stesso testo costa lo stesso.
  const scritti = new Map();
  function scrivi(nome, testo) {
    if (scritti.get(nome) === testo) return;
    scritti.set(nome, testo);
    campi[nome].textContent = testo;
  }
  function segna(elemento, attributo, acceso) {
    if (acceso) {
      if (!elemento.hasAttribute(attributo)) elemento.setAttribute(attributo, '');
    } else if (elemento.hasAttribute(attributo)) {
      elemento.removeAttribute(attributo);
    }
  }
  const quote = new Map();
  function quota(elemento, parte) {
    // un centesimo basta: la barra che si svuota e' alta una quarantina di pixel
    const arrotondata = Math.round(Math.max(0, Math.min(1, parte)) * 100) / 100;
    if (quote.get(elemento) === arrotondata) return;
    quote.set(elemento, arrotondata);
    elemento.style.setProperty('--rimasto', String(arrotondata));
  }

  let monetePrima = 0;
  let erroriPrima = 0;
  let avvisoPrima = null;

  function aggiornaCorsa(mondo) {
    scrivi('punti', numero(mondo.punteggio));
    scrivi('monete', numero(mondo.monete));
    scrivi('metri', metri(mondo.distanza));

    if (mondo.monete > monetePrima) rilancia(campi['scatola-monete'], 'scatta');
    monetePrima = mondo.monete;

    const piene = tacchePiene(mondo.errori);
    tacche.forEach((tacca, i) => segna(tacca, 'data-vuota', i >= piene));
    segna(campi.distacco, 'data-critico', piene === 1);
    if (mondo.errori > erroriPrima) rilancia(campi.distacco, 'urto');
    erroriPrima = mondo.errori;

    segna(poteri.scudo, 'data-attivo', mondo.scudo);
    quota(poteri.scudo, 1);
    segna(poteri.scatto, 'data-attivo', scattoAttivo(mondo));
    quota(poteri.scatto, rimastoScatto(mondo) / DURATA_SCATTO);
    segna(poteri.calamita, 'data-attivo', calamitaAttiva(mondo));
    quota(poteri.calamita, rimastoCalamita(mondo) / DURATA_CALAMITA);
    segna(poteri.madonnina, 'data-attivo', madonninaAttiva(mondo));
    quota(poteri.madonnina, rimastoMadonnina(mondo) / DURATA_MADONNINA);

    const avviso = mondo.avviso;
    if (avviso && avviso !== avvisoPrima) {
      const contenuto = avvisoPer(avviso.testo);
      campi.avviso.dataset.tipo = contenuto.tipo;
      scrivi('avviso-titolo', contenuto.titolo);
      scrivi('avviso-sotto', contenuto.sotto);
      segna(campi['avviso-sotto'], 'hidden', !contenuto.sotto);
      rilancia(campi.avviso, 'mostra');
    }
    avvisoPrima = avviso;
  }

  return function aggiorna(mondo, info = {}) {
    if (radice.dataset.stato !== mondo.stato) radice.dataset.stato = mondo.stato;
    // I pulsanti della fine compaiono solo quando un tocco puo' davvero
    // ripartire: e' la pausa che protegge dal dito che stava ancora scorrendo.
    segna(radice, 'data-pronto', mondo.stato === 'finita' && puoRiavviare(mondo));
    const record = info.record || 0;

    if (mondo.stato === 'in-gioco' || mondo.stato === 'apparizione') {
      aggiornaCorsa(mondo);
      return;
    }
    // Fuori dalla corsa si riparte da zero: la prossima moneta non deve far
    // scattare il contatore per la partita precedente.
    monetePrima = mondo.monete;
    erroriPrima = mondo.errori;

    if (mondo.stato === 'attesa') {
      scrivi('record', numero(record));
      segna(campi['bollino-record'], 'hidden', record <= 0);
      return;
    }
    if (mondo.stato === 'pausa') {
      scrivi('punti-pausa', numero(mondo.punteggio));
      scrivi('metri-pausa', metri(mondo.distanza));
      scrivi('monete-pausa', monete(mondo.monete));
      scrivi('diagnostica', info.diagnostica || '');
      return;
    }
    if (mondo.stato === 'finita') {
      scrivi('grido', GRIDO_SCONFITTA);
      scrivi('causa', spiegazione(mondo.causaFine));
      scrivi('punti-fine', numero(mondo.punteggio));
      scrivi('metri-fine', metri(mondo.distanza));
      scrivi('monete-fine', monete(mondo.monete));
      // Il record e' gia' stato aggiornato quando la partita si e' chiusa:
      // pari al punteggio vuol dire che l'hai appena fatto tu.
      const nuovo = record > 0 && mondo.punteggio >= record;
      campi.esito.dataset.nuovo = nuovo ? 'si' : 'no';
      scrivi('esito', nuovo ? 'Nuovo record' : `Record ${numero(record)}`);
    }
  };
}
