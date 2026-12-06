// Fotografa ogni schermata del gioco su un iPhone 15 Pro, coi margini di
// sicurezza veri: home, istruzioni, corsa, distacco critico, pausa,
// apparizione della Madonnina, fine.
//
//   node strumenti/vetrina.js                  in schermate/, a densita' 2
//   node strumenti/vetrina.js --densita 1      piu' leggere, per un controllo
//   node strumenti/vetrina.js --out cartella
//
// Serve perche' il percorso e' casuale: aspettare correndo che esca uno scudo
// non e' riproducibile, e la schermata finale con quattro metri e zero monete
// non dice se l'impaginazione regge coi numeri lunghi. Lo stato lo prepara con
// le funzioni vere del gioco, importate nella pagina.
//
// E' Chromium, non Safari: va benissimo per impaginazione, colori e testi,
// non per fotogrammi, memoria e comportamento dell'app installata.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { servi, RADICE } = require('./servi.js');

function opzione(nome, predefinito) {
  const i = process.argv.indexOf(nome);
  return i > 0 ? process.argv[i + 1] : predefinito;
}

const USCITA = path.resolve(opzione('--out', path.join(RADICE, 'schermate')));
const DENSITA = Number(opzione('--densita', '2'));

(async () => {
  fs.mkdirSync(USCITA, { recursive: true });
  const server = await servi(RADICE);
  const browser = await chromium.launch();
  try {
    const contesto = await browser.newContext({
      viewport: { width: 393, height: 852 },
      deviceScaleFactor: DENSITA,
      hasTouch: true,
    });
    const p = await contesto.newPage();
    p.on('pageerror', (e) => console.log('errore nella pagina:', e.message));
    // un record lungo: e' il caso in cui il bollino deve ancora reggere
    await p.addInitScript(() => localStorage.setItem('maranza-escape.record', '12475'));
    await p.goto(server.indirizzo + 'index.html');
    // i margini di un iPhone 15 Pro in verticale: isola dinamica e barra di casa
    await p.addStyleTag({
      content:
        '#interfaccia{--alto:calc(59px + 12 * var(--u)) !important;--fondo:calc(34px + 24 * var(--u)) !important}',
    });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1500);

    const scatta = async (nome, attesa = 900) => {
      await p.waitForTimeout(attesa);
      await p.screenshot({ path: path.join(USCITA, `${nome}.png`) });
      console.log(path.relative(RADICE, path.join(USCITA, `${nome}.png`)));
    };
    // `force`: i pulsanti respirano, e Playwright aspetterebbe che stiano fermi
    const premi = (azione) => p.click(`[data-azione="${azione}"]`, { force: true });

    await scatta('1-home', 200);
    await premi('istruzioni');
    await scatta('2-istruzioni');
    await premi('chiudi-istruzioni');
    await p.waitForTimeout(300);

    await premi('parti');
    await p.waitForTimeout(2500);
    // la strada sgombra davanti, e sopra tre poteri e una fila di monete
    await p.evaluate(async () => {
      const m = window.mondo;
      const { creaRaccolta } = await import('./src/percorso.js');
      m.scudo = true;
      m.scattoFinoA = m.tempo + 3;
      m.monete = 37;
      m.errori = 1;
      m.avviso = { testo: 'car sharing', tempo: m.tempo };
      m.percorso.ostacoli = m.percorso.ostacoli.filter((o) => o.z > m.distanza + 60);
      m.percorso.raccolte = m.percorso.raccolte.filter((r) => r.z > m.distanza + 60);
      m.percorso.raccolte.push(
        creaRaccolta('scudo', m.distanza + 9, 0, 1),
        creaRaccolta('calamita', m.distanza + 13, 2, 1),
        creaRaccolta('spritz', m.distanza + 18, 1, 1),
        creaRaccolta('madonnina', m.distanza + 11, 2, 1),
      );
      for (let i = 0; i < 5; i++) m.percorso.raccolte.push(creaRaccolta('moneta', m.distanza + 22 + i * 3, 1, 0.6));
    });
    await scatta('3-corsa', 120);

    // l'ultima tacca, e nel pannello la carta e la Madonnina al posto dello scatto
    await p.evaluate(() => {
      const m = window.mondo;
      m.errori = 2;
      m.scattoFinoA = 0;
      m.calamitaFinoA = m.tempo + 4;
      m.madonninaFinoA = m.tempo + 7;
      // la statua in strada la si e' gia' vista: presa, aprirebbe l'apparizione
      m.percorso.raccolte = m.percorso.raccolte.filter((r) => r.tipo !== 'madonnina');
    });
    await scatta('4-distacco-critico', 1600);

    await premi('pausa');
    await scatta('5-pausa');
    await premi('riprendi');
    await p.waitForTimeout(300);

    await p.evaluate(() => {
      const m = window.mondo;
      m.stato = 'apparizione';
      m.apparizione = 2;
      m.tempoApparizione = 0;
    });
    await scatta('6-apparizione');

    // numeri lunghi: l'impaginazione deve reggere a cinque cifre
    await p.evaluate(async () => {
      const m = window.mondo;
      const { terminaPartita } = await import('./src/mondo.js');
      m.stato = 'in-gioco';
      m.punteggio = 12475;
      m.distanza = 3480;
      m.monete = 279;
      terminaPartita(m, 'monopattino');
    });
    await scatta('7-fine-appena-preso', 300);
    await scatta('8-fine', 1200);
  } finally {
    await browser.close();
    await server.chiudi();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
