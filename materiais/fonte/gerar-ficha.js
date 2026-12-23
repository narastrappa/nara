// Gera a ficha de avaliação de TA em PDF. Uso: node gerar-ficha.js (precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const path = require('path'), { pathToFileURL } = require('url');

(async () => {
 const b = await chromium.launch(), p = await b.newPage();
 await p.goto(pathToFileURL(path.join(__dirname, 'ficha-avaliacao-ta.html')).href);
 await p.evaluate(() => document.fonts.ready);
 await p.pdf({ path: path.join(__dirname, '..', 'ficha-avaliacao-tecnologia-assistiva.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });
 await b.close();
})();
