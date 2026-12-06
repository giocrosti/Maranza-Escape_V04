// Un server statico minimo per gli strumenti: i moduli ES non si caricano da
// file://, e gli strumenti non devono dipendere da Python per aprire il gioco.
//
// Ascolta solo su 127.0.0.1 e su una porta scelta dal sistema, per la stessa
// ragione di dev-server.py: non ha protezioni, e non deve rispondere a nessun
// altro. Si accende, serve una prova o una fotografia, si spegne.

const http = require('http');
const fs = require('fs');
const path = require('path');

const TIPI = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
};

/** Serve `radice` e ritorna `{ indirizzo, chiudi }`. */
function servi(radice) {
  const base = path.resolve(radice);
  const server = http.createServer((richiesta, risposta) => {
    const percorso = decodeURIComponent(new URL(richiesta.url, 'http://x').pathname);
    let file = path.join(base, percorso);
    // niente risalite fuori dalla cartella servita
    if (file !== base && !file.startsWith(base + path.sep)) {
      risposta.writeHead(403).end();
      return;
    }
    if (percorso.endsWith('/')) file = path.join(file, 'index.html');
    fs.readFile(file, (errore, dati) => {
      if (errore) {
        risposta.writeHead(404).end();
        return;
      }
      risposta.writeHead(200, {
        'Content-Type': TIPI[path.extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      risposta.end(dati);
    });
  });
  return new Promise((risolvi) => {
    server.listen(0, '127.0.0.1', () => {
      risolvi({
        indirizzo: `http://127.0.0.1:${server.address().port}/`,
        chiudi: () => new Promise((fatto) => server.close(fatto)),
      });
    });
  });
}

module.exports = { servi, RADICE: path.resolve(__dirname, '..') };
