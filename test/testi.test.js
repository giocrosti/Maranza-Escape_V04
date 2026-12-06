import { test, assert, assertUguale } from './mini-test.js';
import { numero, metri, monete, spiegazione, avvisoPer, tacchePiene, SPIEGAZIONI } from '../src/testi.js';
import { GRIDO_SCATTO, GRIDO_CALAMITA, GRIDO_SPRITZ } from '../src/mondo.js';
import { ERRORI_PER_PERDERE } from '../src/inseguitori.js';

test('i numeri hanno il punto delle migliaia, anche sotto le cinque cifre', () => {
  assertUguale(numero(0), '0');
  assertUguale(numero(999), '999');
  assertUguale(numero(1284), '1.284', 'quattro cifre: il punteggio non deve cambiare forma a 10.000');
  assertUguale(numero(12475), '12.475');
  assertUguale(numero(1234567), '1.234.567');
});

test('i numeri non mostrano mai decimali ne segni', () => {
  assertUguale(numero(359.87), '359', 'la distanza e in metri interi, arrotondata per difetto');
  assertUguale(numero(-3), '0');
  assertUguale(numero(undefined), '0');
});

test('metri e monete si scrivono come si dicono', () => {
  assertUguale(metri(3480.4), '3.480 m');
  assertUguale(monete(0), '0 monete');
  assertUguale(monete(1), '1 moneta');
  assertUguale(monete(1279), '1.279 monete');
});

test('ogni modo di perdere ha la sua spiegazione, e uno sconosciuto non lascia il vuoto', () => {
  for (const causa of ['buca', 'aiuola', 'monopattino', 'ponticello', 'arco', 'raggiunto']) {
    assert(SPIEGAZIONI[causa], `manca la spiegazione per ${causa}`);
  }
  assertUguale(spiegazione('qualcosa di nuovo'), 'Ti hanno preso');
  assertUguale(spiegazione(null), 'Ti hanno preso');
});

test('ogni grido del gioco ha il suo avviso, col colore del potere', () => {
  assertUguale(avvisoPer('scudo').tipo, 'scudo');
  assertUguale(avvisoPer(GRIDO_SCATTO).tipo, 'scatto');
  assertUguale(avvisoPer(GRIDO_CALAMITA).tipo, 'calamita');
  assertUguale(avvisoPer(GRIDO_SPRITZ).tipo, 'spritz');
  assertUguale(avvisoPer('salute').tipo, 'spritz');
  assertUguale(avvisoPer('scudo consumato').tipo, 'neutro');
  for (const grido of ['scudo', 'scudo consumato', GRIDO_SCATTO, GRIDO_CALAMITA, GRIDO_SPRITZ, 'salute']) {
    assert(avvisoPer(grido).titolo, `avviso senza titolo per "${grido}"`);
  }
});

test('un grido che l interfaccia non conosce si mostra lo stesso', () => {
  const avviso = avvisoPer('grido nuovo');
  assertUguale(avviso.titolo, 'grido nuovo');
  assertUguale(avviso.tipo, 'neutro');
  assertUguale(avvisoPer(null), null);
});

test('le tacche del distacco sono gli errori che ti puoi ancora permettere', () => {
  assertUguale(tacchePiene(0), ERRORI_PER_PERDERE);
  assertUguale(tacchePiene(1), ERRORI_PER_PERDERE - 1);
  assertUguale(tacchePiene(ERRORI_PER_PERDERE), 0);
  assertUguale(tacchePiene(ERRORI_PER_PERDERE + 2), 0, 'mai sotto zero');
});
