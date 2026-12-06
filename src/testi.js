// Le parole e i numeri che l'interfaccia mette a schermo.
//
// Sta fuori da interfaccia.js perche' e' logica pura: come si scrive 12475,
// cosa dire quando prendi lo scudo, quante tacche restano dopo due errori. Cosi'
// si prova senza una pagina, e interfaccia.js resta quello che deve essere:
// chi copia questi valori nel DOM.

import { ERRORI_PER_PERDERE } from './inseguitori.js';

/** Un intero all'italiana, col punto delle migliaia: 12475 diventa 12.475.
 *  Non si usa Intl: con l'italiano alcuni motori non raggruppano sotto le
 *  cinque cifre, e il punteggio cambierebbe forma passando da 9.999 a 10.000. */
export function numero(n) {
  const intero = Math.max(0, Math.floor(Number(n) || 0));
  return String(intero).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function metri(n) {
  return `${numero(n)} m`;
}

export function monete(n) {
  const quante = Math.max(0, Math.floor(Number(n) || 0));
  return quante === 1 ? '1 moneta' : `${numero(quante)} monete`;
}

/** Perche' e' finita, detto in una riga sotto "Preso". */
export const SPIEGAZIONI = {
  buca: 'Sei finito in una buca',
  aiuola: "Sei finito in un'aiuola del sindaco",
  monopattino: 'Ti ha travolto un monopattino',
  ponticello: 'Hai preso in pieno il ponticello',
  arco: "Sei andato addosso a un pilone dell'arco",
  raggiunto: 'Ti hanno raggiunto',
};

export function spiegazione(causa) {
  return SPIEGAZIONI[causa] || 'Ti hanno preso';
}

/** L'adesivo che compare quando succede qualcosa in corsa. `tipo` sceglie il
 *  colore (e' lo stesso del potere, cosi' l'avviso e l'icona nel pannello si
 *  riconoscono come la stessa cosa); `sotto` spiega in quattro parole cosa
 *  cambia, perche' a trenta all'ora non si va a rileggere le istruzioni. */
const AVVISI = {
  scudo: { tipo: 'scudo', titolo: 'Scudo', sotto: 'il prossimo errore non conta' },
  'scudo consumato': { tipo: 'neutro', titolo: 'Scudo consumato', sotto: 'adesso conta tutto' },
  'car sharing': { tipo: 'scatto', titolo: 'Car sharing', sotto: 'passi attraverso tutto' },
  'oggi si fattura': { tipo: 'calamita', titolo: 'Oggi si fattura', sotto: 'le monete vengono da te' },
  'spritz e si riparte': { tipo: 'spritz', titolo: 'Spritz', sotto: 'e si riparte: un errore in meno' },
  salute: { tipo: 'spritz', titolo: 'Salute', sotto: 'non avevi niente da recuperare' },
};

export function avvisoPer(testo) {
  if (!testo) return null;
  return AVVISI[testo] || { tipo: 'neutro', titolo: testo, sotto: '' };
}

/** Quante delle tre tacche del distacco sono ancora piene. Una tacca e' un
 *  errore che ti puoi ancora permettere: il conto e' quello degli errori, non
 *  dei metri, perche' e' quello che il giocatore ha in testa. */
export function tacchePiene(errori) {
  const fatti = Math.max(0, Math.floor(Number(errori) || 0));
  return Math.max(0, ERRORI_PER_PERDERE - fatti);
}
