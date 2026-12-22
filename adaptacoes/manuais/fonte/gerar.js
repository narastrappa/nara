// Gera os dois manuais em PDF. Uso: node gerar.js (precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');

global.window = {};
require('../../so-exercicios.js');
const EX = window.EXERCICIOS;
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const num = v => v.toLocaleString('pt-BR');
const RESP = {
 escolha: x => `<p><b>Resposta:</b> ${esc(x.ops[x.c][0])}. ${esc(x.ops[x.c][1])}</p>`,
 classificar: x => `<ul>${x.itens.map(i => `<li>${esc(i[0])}: <b>${esc(x.cats[i[1]])}</b>. ${esc(i[2])}</li>`).join('')}</ul>`,
 ordem: x => `<ol>${x.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol><p>${esc(x.porque)}</p>`,
 numero: x => `<p><b>Resposta:</b> ${num(x.resp)}${x.un === '%' ? '' : ' '}${esc(x.un)}. ${esc(x.porque)}</p>`,
 linha: x => `<p><b>Resposta:</b> ${x.resp.join(' · ')}. ${esc(x.porque)}</p>`,
 lab: x => `<p><b>Verifique:</b> ${esc(x.criterio)}</p>`,
 aberta: x => `<p><b>A resposta deve ter:</b> ${x.criterios.map(esc).join(' ')}</p><p><b>Exemplo:</b> ${esc(x.modelo)}</p>`
};
const gabarito = {
 total: Object.values(EX).flat().length,
 html: Object.entries(EX).map(([n, l]) => `<h2>Aula ${n}</h2>${l.map((x, i) => `<div class="g"><h4>${n}.${i + 1} ${esc(x.t)}</h4>${RESP[x.tipo](x)}</div>`).join('')}`).join('')
};

(async () => {
 const b = await chromium.launch(), p = await b.newPage();
 for (const [mod, saida] of [['professor', 'manual-do-professor'], ['interpretes', 'manual-interpretes-libras']]) {
  const { titulo, html } = require(`./${mod}.js`)({ gabarito });
  const tmp = path.join(__dirname, `_${mod}.html`);
  fs.writeFileSync(tmp, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${titulo}</title><link rel="stylesheet" href="estilo.css"></head><body>${html}</body></html>`);
  await p.goto(pathToFileURL(tmp).href);
  await p.pdf({ path: path.join(__dirname, '..', `${saida}.pdf`), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
   footerTemplate: `<div style="font:8px sans-serif;color:#46536b;width:100%;padding:0 17mm;display:flex;justify-content:space-between"><span>N.A.R.A. · ${titulo}</span><span class="pageNumber"></span></div>` });
  fs.unlinkSync(tmp);
 }
 await b.close();
})();
