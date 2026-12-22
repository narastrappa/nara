// Ilustrações em SVG dos manuais. Cada função devolve o SVG completo com texto alternativo.
const C = { tinta: '#14213d', azul: '#2f5bea', laranja: '#d9601a', verde: '#1b7f4d', roxo: '#6b3fc4', amarelo: '#ffd84d', papel: '#ffffff', mesa: '#eef4fb', cinza: '#59657a', linha: '#c3cfe0' };
const svg = (alt, w, h, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}"><defs><marker id="s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.tinta}"/></marker></defs><rect width="${w}" height="${h}" rx="10" fill="${C.mesa}"/>${dentro}</svg>`;
const T = (x, y, t, o = {}) => t.split('|').map((l, i) => `<text x="${x}" y="${y + i * (o.lh || (o.s || 13) * 1.3)}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 13}" font-weight="${o.b ? 700 : 400}" fill="${o.c || C.tinta}">${l}</text>`).join('');
const R = (x, y, w, h, f = C.papel, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 4}" fill="${f}" stroke="${o.st || C.tinta}" stroke-width="${o.sw ?? 1.6}" ${o.d ? `stroke-dasharray="${o.d}"` : ''}/>`;
const S = (x1, y1, x2, y2, o = {}) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${o.c || C.tinta}" stroke-width="${o.w || 2}" fill="none" ${o.d ? `stroke-dasharray="${o.d}"` : ''} ${o.p ? '' : 'marker-end="url(#s)"'}/>`;
const N = (x, y, n) => `<circle cx="${x}" cy="${y}" r="12" fill="${C.tinta}"/>${T(x, y + 5, String(n), { c: '#fff', b: 1 })}`;
const nota = (x, y, t, f, tam = 40) => `<rect x="${x}" y="${y}" width="${tam}" height="${tam}" fill="${f}"/>${T(x + tam / 2, y + tam / 2 + 6, t, { b: 1, s: 17, c: '#fff' })}`;
const pessoa = (x, y, cor, rot, dy = 32) => `<circle cx="${x}" cy="${y}" r="15" fill="${cor}" stroke="${C.tinta}" stroke-width="1.6"/>${T(x, y + dy, rot, { b: 1 })}`;

exports.sala = () => svg('Planta da sala: intérprete ao lado da projeção, professor do outro lado e estudante na primeira fila com linha de visão livre para os três.', 680, 300,
  R(230, 16, 220, 22, C.tinta) + T(340, 32, 'projeção / quadro', { c: '#fff', b: 1 }) +
  pessoa(180, 62, C.laranja, '') + T(156, 67, 'intérprete', { b: 1, a: 'end' }) + pessoa(500, 62, C.azul, '') + T(524, 67, 'docente', { b: 1, a: 'start' }) + pessoa(340, 200, C.verde, 'estudante') +
  S(328, 186, 196, 78, { d: '6 5' }) + S(340, 182, 340, 44, { d: '6 5' }) + S(352, 186, 486, 78, { d: '6 5' }) +
  [90, 180, 460, 550].map(x => R(x, 190, 60, 26, C.papel)).join('') + [120, 210, 310, 410, 500].map(x => R(x, 254, 60, 26, C.papel)).join('') +
  pessoa(70, 118, '#f4b183', 'intérprete|de apoio') + T(600, 130, 'luz acesa sobre|quem sinaliza', { s: 12 }));

exports.corte = () => {
  const cam = [['APLICATIVOS', C.azul], ['UTILITÁRIOS', C.roxo], ['SISTEMA OPERACIONAL', C.laranja], ['HARDWARE', C.verde]];
  const torre = (x, trava, yFicha) => cam.map(([n, c], i) => `<rect x="${x}" y="${54 + i * 42}" width="190" height="42" fill="${c}" stroke="#fff"/>` + `<text x="${x + 8}" y="${79 + i * 42}" font-size="9" font-weight="700" fill="#fff">${n === 'SISTEMA OPERACIONAL' ? 'SO' : n}</text>`).join('') +
    `<rect x="${x + 86}" y="54" width="46" height="148" fill="${C.mesa}"/>` + (trava ? `<rect x="${x + 82}" y="155" width="150" height="9" fill="${C.amarelo}" stroke="${C.tinta}"/>` : `<rect x="${x + 205}" y="155" width="110" height="9" fill="${C.amarelo}" stroke="${C.tinta}"/>`) +
    `<rect x="${x + 89}" y="${yFicha}" width="40" height="11" rx="2" fill="${C.tinta}"/>`;
  return svg('Corte da torre: com a trava, a ficha para no sistema operacional. Sem a trava, chega ao hardware.', 680, 236,
    T(135, 30, 'Com a trava: o pedido espera no SO', { b: 1 }) + torre(40, true, 143) + S(149, 62, 149, 138) +
    T(455, 30, 'Sem a trava: o SO autorizou', { b: 1 }) + torre(350, false, 190) + S(459, 62, 459, 185) + T(612, 146, 'trava', { s: 12 }) + T(262, 146, 'trava', { s: 12 }));
};

exports.formulario = () => {
  const f = [['APLICATIVO', C.azul], ['SISTEMA OPERACIONAL', C.laranja], ['HARDWARE', C.verde]];
  return svg('Três folhas sobre a mesa. O formulário de pedido sai do aplicativo, recebe o carimbo do SO e chega ao hardware.', 680, 220,
    f.map(([n, c], i) => R(20 + i * 225, 50, 190, 130) + `<rect x="${20 + i * 225}" y="50" width="190" height="26" fill="${c}"/>` + T(115 + i * 225, 68, n, { c: '#fff', b: 1, s: 12 }) + N(20 + i * 225, 50, i + 1)).join('') +
    R(45, 90, 140, 76, '#fff8dc') + T(115, 108, 'PEDIDO', { b: 1, s: 12 }) + T(115, 126, 'programa: editor|ler: relatorio.txt', { s: 11 }) +
    R(270, 90, 140, 76, '#fff8dc') + T(340, 108, 'PEDIDO', { b: 1, s: 12 }) + `<g transform="rotate(-9 340 138)">${R(282, 122, 116, 28, 'none', { st: C.laranja, sw: 3 })}${T(340, 141, 'AUTORIZADO', { b: 1, s: 14, c: C.laranja })}</g>` +
    R(495, 90, 140, 76, '#fff8dc') + T(565, 108, 'RESPOSTA', { b: 1, s: 12 }) + T(565, 126, 'conteúdo do|arquivo', { s: 11 }) +
    S(212, 120, 242, 120) + S(437, 120, 467, 120) + T(340, 206, 'A resposta volta pelo mesmo caminho. O aplicativo nunca toca na folha do hardware.', { s: 12 }) + T(340, 28, 'Três folhas A4 sobre a mesa', { b: 1 }));
};

exports.fita = () => {
  const cor = { A: C.azul, B: C.laranja, C: C.verde }, seq = 'AABBCCAABA';
  let d = T(20, 28, 'CPU: fita crepe na mesa, com 10 divisões iguais', { b: 1, a: 'start' }) + `<rect x="20" y="44" width="600" height="74" fill="#f1e3b8" stroke="${C.tinta}"/>`;
  for (let i = 0; i < 10; i++) d += (i ? S(20 + i * 60, 44, 20 + i * 60, 118, { p: 1, w: 1.4 }) : '') + (i < 7 ? nota(30 + i * 60, 54, seq[i], cor[seq[i]]) : '') + T(50 + i * 60, 112, String(i + 1), { s: 12, b: 1 });
  d += T(20, 150, 'Ainda falta:', { a: 'start', b: 1 });
  [['A', 2], ['B', 1], ['C', 0]].forEach(([l, n], i) => { d += T(120 + i * 180, 184, l, { b: 1, s: 16 }) + (n ? [...Array(n)].map((_, k) => nota(136 + i * 180 + k * 44, 160, l, cor[l], 36)).join('') : T(176 + i * 180, 184, 'terminou', { s: 12 })); });
  return svg('Fita crepe com 10 divisões e notas adesivas A, B e C nas sete primeiras. Abaixo, as notas que faltam de cada processo.', 640, 214, d);
};

exports.pipeline = () => {
  let d = T(20, 26, 'Quadro: uma nota por etapa', { b: 1, a: 'start' }); const L = 'BDEG', cor = [C.azul, C.laranja, C.verde];
  for (let c = 0; c < 6; c++) d += T(122 + c * 46, 50, String(c + 1), { b: 1, s: 12 });
  for (let i = 0; i < 3; i++) { d += T(20, 84 + i * 46, `instrução ${i + 1}`, { a: 'start', s: 12 }); for (let c = 0; c < 6; c++) d += R(100 + c * 46, 58 + i * 46, 44, 42, '#fff', { sw: .8, r: 0 }) + (c >= i && c < i + 4 ? nota(104 + c * 46, 61 + i * 46, L[c - i], cor[i], 36) : ''); }
  d += T(410, 26, 'Memória: 8 envelopes numerados', { b: 1, a: 'start' });
  ['12', 'A', '7', 'OK', '3', 'Z', '9', '4'].forEach((v, i) => { const x = 410 + (i % 4) * 66, y = 46 + (i >> 2) * 78; d += R(x, y, 58, 50, i === 6 ? C.amarelo : '#fff') + `<path d="M${x} ${y}l29 22l29-22" fill="none" stroke="${C.tinta}"/>` + T(x + 29, y + 43, String(i), { b: 1, s: 15 }); });
  d += T(540, 194, 'Pedido: "ler o endereço 6"', { s: 12 });
  return svg('À esquerda, tabela de pipeline com notas adesivas B, D, E e G deslocadas um ciclo por linha. À direita, oito envelopes numerados de 0 a 7.', 690, 210, d);
};

exports.lanterna = () => {
  const q = [['Trabalha', 'A pessoa é a CPU.|Resolve a conta|passo a passo.'], ['Chega o aviso', 'A luz do celular|acende na frente|dela.'], ['Salva o estado', 'Anota na nota|adesiva onde|parou.'], ['Atende e volta', 'Faz o pedido, lê a|nota e continua do|mesmo ponto.']];
  let d = q.map(([t, x], i) => R(14 + i * 166, 20, 154, 186) + N(28 + i * 166, 34, i + 1) + T(98 + i * 166, 40, t, { b: 1 }) + T(91 + i * 166, 156, x, { s: 12 })).join('');
  d += T(91, 88, '27 + 48 = 75|75 + 36 = 111|111 + 19 = …', { s: 13 });
  d += `<rect x="236" y="62" width="42" height="72" rx="7" fill="${C.tinta}"/><circle cx="257" cy="78" r="8" fill="${C.amarelo}"/>` + [[-30, -12], [-34, 6], [30, -12], [34, 6], [0, -28]].map(([a, b]) => S(257 + a * .45, 78 + b * .45, 257 + a, 78 + b, { p: 1, c: '#c99700', w: 3 })).join('');
  d += `<rect x="382" y="60" width="82" height="76" fill="${C.amarelo}"/>` + T(423, 82, 'parei em:|111 + 19', { b: 1, s: 13 });
  d += T(589, 82, '111 + 19 = 130|130 + 52 = 182', { s: 13 }) + S(540, 122, 636, 122);
  return svg('Quatro quadros: trabalha na conta, a luz acende, anota onde parou, atende e volta ao mesmo ponto.', 680, 220, d);
};

exports.circuito = () => {
  const res = (x, y) => R(x, y - 7, 44, 14, '#f1e3b8', { r: 2 }) + T(x + 22, y - 12, '220 Ω', { s: 11 });
  const led = (x, y, c) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="${C.tinta}" stroke-width="1.6"/>`;
  return svg('Circuito: botão entre o pino 2 e o GND. LED verde no pino 12 e LED vermelho no pino 13, cada um com resistor de 220 ohms até o GND.', 440, 220,
    R(20, 24, 120, 172, C.azul) + T(74, 108, 'Arduino|Uno', { c: '#fff', b: 1, s: 15 }) +
    [['13', 50], ['12', 92], ['2', 134], ['GND', 176]].map(([p, y]) => T(134, y + 4, p, { c: '#fff', b: 1, s: 12, a: 'end' })).join('') +
    S(140, 50, 190, 50, { p: 1 }) + res(190, 50) + S(234, 50, 289, 50, { p: 1 }) + led(300, 50, '#ff3b30') + S(311, 50, 400, 50, { p: 1 }) + T(300, 28, 'vermelho', { s: 11 }) +
    S(140, 92, 190, 92, { p: 1 }) + res(190, 92) + S(234, 92, 289, 92, { p: 1 }) + led(300, 92, '#34c759') + S(311, 92, 400, 92, { p: 1 }) + T(300, 117, 'verde', { s: 11 }) +
    S(140, 134, 250, 134, { p: 1 }) + `<circle cx="253" cy="134" r="3.5" fill="${C.tinta}"/><circle cx="291" cy="134" r="3.5" fill="${C.tinta}"/>` + S(250, 122, 294, 122, { p: 1, w: 3 }) + S(272, 122, 272, 110, { p: 1, w: 3 }) + S(294, 134, 400, 134, { p: 1 }) + T(215, 152, 'botão', { s: 11 }) +
    S(400, 50, 400, 176, { p: 1 }) + S(400, 176, 140, 176, { p: 1 }) + T(270, 196, 'GND comum', { s: 11 }));
};

exports.mesa = () => svg('Mesa dividida por fita crepe. De um lado o programa, do outro o kernel e o hardware. Um envelope sobre a fita é a única passagem.', 680, 230,
  `<rect x="20" y="40" width="300" height="170" fill="#dbe6ff"/><rect x="360" y="40" width="300" height="170" fill="#ffe6d3"/><rect x="320" y="24" width="40" height="196" fill="#f1e3b8" stroke="${C.tinta}"/>` +
  T(170, 30, 'MODO USUÁRIO', { b: 1 }) + T(510, 30, 'MODO KERNEL', { b: 1 }) +
  R(36, 60, 130, 84, '#fff8dc') + T(101, 80, 'SYSTEM CALL', { b: 1, s: 12 }) + T(101, 98, 'pedido: read|arquivo: notas.txt', { s: 11 }) + N(36, 60, 1) +
  R(286, 84, 108, 50, '#fff') + `<path d="M286 84l54 26l54-26" fill="none" stroke="${C.tinta}"/>` + T(340, 128, 'envelope', { s: 11 }) + N(286, 84, 2) + S(170, 105, 270, 105) + S(398, 105, 428, 105) +
  R(434, 60, 210, 84, '#fff') + T(539, 82, 'KERNEL', { b: 1 }) + T(539, 102, 'confere a permissão|executa o serviço', { s: 12 }) + N(434, 60, 3) +
  `<rect x="480" y="162" width="120" height="34" rx="4" fill="${C.verde}"/>` + T(540, 184, 'HARDWARE', { c: '#fff', b: 1 }) + S(540, 146, 540, 160) +
  S(476, 180, 176, 180, { d: '6 5' }) + T(236, 200, '4. a resposta volta', { s: 12 }));

exports.folhas = () => {
  const pen = (x, y) => `<rect x="${x}" y="${y}" width="44" height="20" rx="4" fill="${C.verde}"/><rect x="${x + 44}" y="${y + 4}" width="14" height="12" fill="#aab4c4" stroke="${C.tinta}"/>`;
  const cabo = (x, y) => `<path d="M${x} ${y + 12}c14-26 28 26 44 0" fill="none" stroke="${C.laranja}" stroke-width="6"/><rect x="${x - 10}" y="${y + 5}" width="14" height="14" fill="#fff" stroke="${C.tinta}"/><rect x="${x + 40}" y="${y + 5}" width="14" height="14" fill="#fff" stroke="${C.tinta}"/>`;
  const folha = (x, n, a, b) => R(x, 40, 290, 130) + T(x + 145, 62, `PROCESSO P${n}`, { b: 1, s: 15 }) + R(x + 22, 78, 110, 70, a ? '#fff' : C.mesa, { d: '6 5' }) + R(x + 158, 78, 110, 70, b ? '#fff' : C.mesa, { d: '6 5' }) + T(x + 77, 142, 'pendrive', { s: 11 }) + T(x + 213, 142, 'cabo de rede', { s: 11 }) + (a ? pen(x + 48, 98) : '') + (b ? cabo(x + 192, 94) : '');
  return svg('Duas folhas. P1 tem o pendrive e espera o cabo. P2 tem o cabo e espera o pendrive.', 680, 220,
    folha(24, 1, true, false) + folha(366, 2, false, true) + T(169, 196, 'tem o pendrive, espera o cabo', { s: 13 }) + T(511, 196, 'tem o cabo, espera o pendrive', { s: 13 }) + T(340, 26, 'Impasse: nenhuma folha fica completa', { b: 1 }));
};
