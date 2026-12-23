// Gera as fichas de TA em PDF. Uso: node gerar-ficha.js [avaliacao|testes|checklist] (sem argumento, gera todas; precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const path = require('path'), { pathToFileURL } = require('url');

const FICHAS = {
 avaliacao: ['ficha-avaliacao-ta.html', 'ficha-avaliacao-tecnologia-assistiva.pdf'],
 testes: ['ficha-testes-ta.html', 'ficha-testes-tecnologia-assistiva.pdf'],
 checklist: ['checklist-testes-ta.html', 'checklist-testes-tecnologia-assistiva.pdf']
};

(async () => {
 const quais = process.argv[2] ? [process.argv[2]] : Object.keys(FICHAS);
 const b = await chromium.launch(), p = await b.newPage();
 for (const q of quais) {
  const [fonte, saida] = FICHAS[q];
  await p.goto(pathToFileURL(path.join(__dirname, fonte)).href);
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, '..', saida), preferCSSPageSize: true, printBackground: true, tagged: true });
 }
 await b.close();
})();
