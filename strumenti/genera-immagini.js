// Rigenera le icone e le schermate di avvio dell'app installata.
//
//   node strumenti/genera-immagini.js       (oppure npm run immagini)
//
// Le icone sono fotografie di icona.html, che si apre anche a mano per vederla
// mentre la si cambia. Le schermate di avvio sono fotografie del gioco vero:
// la home, senza la strada e senza quel che arriva dopo, cioe' il solo titolo
// sul nero. Cosi' il titolo sta esattamente dove lo ritrovi un attimo dopo,
// quando la strada gli compare dietro, e se cambia la home basta rilanciare.

const path = require('path');
const { chromium } = require('playwright');
const { servi, RADICE } = require('./servi.js');

const ICONE = path.join(RADICE, 'icone');

const ICONE_DA_FARE = [
  // iOS non legge le icone dal manifest: la 180 e' quella di apple-touch-icon
  { file: 'icona-180.png', lato: 180 },
  { file: 'icona-192.png', lato: 192 },
  { file: 'icona-512.png', lato: 512 },
  { file: 'icona-maschera-512.png', lato: 512, maschera: true },
];

// Una schermata per ogni misura di iPhone in verticale. `alto` e `basso` sono
// i margini di sicurezza veri di quel telefono: l'isola dinamica, la tacca o
// la barra di stato, e la barra di casa. Il gioco li legge con
// env(safe-area-inset-*), che in un browser senza finestra valgono zero.
const AVVII = [
  { larghezza: 393, altezza: 852, densita: 3, alto: 59, basso: 34 }, // 15, 15 Pro, 16
  { larghezza: 430, altezza: 932, densita: 3, alto: 59, basso: 34 }, // 15 Plus, 15 Pro Max, 16 Plus
  { larghezza: 402, altezza: 874, densita: 3, alto: 62, basso: 34 }, // 16 Pro
  { larghezza: 440, altezza: 956, densita: 3, alto: 62, basso: 34 }, // 16 Pro Max
  { larghezza: 390, altezza: 844, densita: 3, alto: 47, basso: 34 }, // 12, 13, 14, 16e
  { larghezza: 428, altezza: 926, densita: 3, alto: 47, basso: 34 }, // 12 e 13 Pro Max, 14 Plus
  { larghezza: 375, altezza: 812, densita: 3, alto: 44, basso: 34 }, // X, XS, 11 Pro, mini
  { larghezza: 375, altezza: 667, densita: 2, alto: 20, basso: 0 }, // 8, SE
];

function nomeAvvio({ larghezza, altezza, densita }) {
  return `avvio-${larghezza * densita}x${altezza * densita}.png`;
}

async function fotografaIcone(browser, indirizzo) {
  for (const { file, lato, maschera } of ICONE_DA_FARE) {
    const pagina = await browser.newPage({ viewport: { width: lato, height: lato } });
    await pagina.goto(indirizzo + 'strumenti/icona.html' + (maschera ? '?maschera' : ''));
    await pagina.screenshot({ path: path.join(ICONE, file) });
    await pagina.close();
    console.log('icone/' + file);
  }
}

async function fotografaAvvii(browser, indirizzo) {
  for (const avvio of AVVII) {
    const contesto = await browser.newContext({
      viewport: { width: avvio.larghezza, height: avvio.altezza },
      deviceScaleFactor: avvio.densita,
      reducedMotion: 'reduce',
    });
    const pagina = await contesto.newPage();
    // il record a zero: il bollino non c'e', e comunque lo si nasconde sotto
    await pagina.goto(indirizzo + 'index.html');
    await pagina.addStyleTag({
      content: `
        #gioco { visibility: hidden !important; }
        #interfaccia .home .sottotitolo,
        #interfaccia .home .bollino-record,
        #interfaccia .home .pulsantiera { visibility: hidden !important; }
        #interfaccia, #interfaccia * { animation: none !important; transition: none !important; }
        #interfaccia {
          --alto: calc(${avvio.alto}px + 12 * var(--u)) !important;
          --fondo: calc(${avvio.basso}px + 24 * var(--u)) !important;
        }`,
    });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(200);
    const file = nomeAvvio(avvio);
    await pagina.screenshot({ path: path.join(ICONE, file) });
    await contesto.close();
    console.log('icone/' + file);
  }
}

(async () => {
  const server = await servi(RADICE);
  const browser = await chromium.launch();
  try {
    await fotografaIcone(browser, server.indirizzo);
    await fotografaAvvii(browser, server.indirizzo);
  } finally {
    await browser.close();
    await server.chiudi();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

module.exports = { AVVII, nomeAvvio };
