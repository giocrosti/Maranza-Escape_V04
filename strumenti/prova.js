// Esegue i test della logica in un browser senza finestra e ne riporta
// l'esito, per chi non vuole aprire tests.html a mano e per la pubblicazione,
// che non deve mandare sul telefono di nessuno un gioco coi test rossi.
//
//   node strumenti/prova.js        (oppure npm test)
//
// I test restano quelli di tests.html, che girano anche aprendo la pagina:
// questo file non ne aggiunge, li fa solo partire e legge il titolo della
// scheda, che diventa "TEST OK (n)" o "TEST FALLITI (n)".

const { chromium } = require('playwright');
const { servi, RADICE } = require('./servi.js');

(async () => {
  const server = await servi(RADICE);
  const browser = await chromium.launch();
  let esito = 1;
  try {
    const pagina = await browser.newPage();
    const errori = [];
    pagina.on('pageerror', (e) => errori.push(e.message));
    await pagina.goto(server.indirizzo + 'tests.html');
    await pagina.waitForFunction(() => /TEST (OK|FALLITI)/.test(document.title), null, { timeout: 60000 });
    const titolo = await pagina.title();
    console.log(titolo);
    if (/TEST OK/.test(titolo) && errori.length === 0) {
      esito = 0;
    } else {
      const testo = await pagina.evaluate(() => document.body.innerText);
      console.log(testo);
      for (const e of errori) console.log('errore nella pagina:', e);
    }
  } finally {
    await browser.close();
    await server.chiudi();
  }
  process.exit(esito);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
