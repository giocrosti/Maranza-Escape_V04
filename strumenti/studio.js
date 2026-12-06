// Fotografa studio.html: gli oggetti del gioco disegnati da soli e in grande.
//
//   node strumenti/studio.js                  schermate/studio.png, 2560x1440
//   node strumenti/studio.js --densita 2      5120x2880
//   node strumenti/studio.js --out foto.png
//
// La tavola e' larga 2560 punti: a densita' 1 la foto e' gia' in 2K, e il
// disegno e' fatto a quella misura, non ingrandito dopo.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { servi, RADICE } = require('./servi.js');

function opzione(nome, predefinito) {
  const i = process.argv.indexOf(nome);
  return i > 0 ? process.argv[i + 1] : predefinito;
}

const USCITA = path.resolve(opzione('--out', path.join(RADICE, 'schermate', 'studio.png')));
const DENSITA = Number(opzione('--densita', '1'));

(async () => {
  fs.mkdirSync(path.dirname(USCITA), { recursive: true });
  const server = await servi(RADICE);
  const browser = await chromium.launch();
  try {
    const pagina = await browser.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: DENSITA });
    pagina.on('pageerror', (e) => console.log('errore nella pagina:', e.message));
    await pagina.goto(server.indirizzo + 'strumenti/studio.html');
    await pagina.waitForFunction(() => document.title === 'PRONTO', null, { timeout: 30000 });
    await pagina.screenshot({ path: USCITA });
    console.log(path.relative(RADICE, USCITA));
  } finally {
    await browser.close();
    await server.chiudi();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
