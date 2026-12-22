// Conteúdo do manual do professor.
const F = require('./figuras.js');
const fig = (svg, leg) => `<figure>${svg}<figcaption>${leg}</figcaption></figure>`;
const foto = (n, leg, alt) => `<figure><img src="../../img-so/${n}.jpg" alt="${alt || leg}"><figcaption>${leg}</figcaption></figure>`;
const ol = a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

const AULAS = [
 { t: 'Visão geral de Sistemas Operacionais', obj: 'Explicar por que os programas pedem serviços ao SO e não acessam o hardware diretamente.',
  d3: { t: 'Torre de camadas com trava', tempo: '10 min',
   figs: '<div class="duas">' + foto('a1-pecas', 'Peças: quatro blocos, a TRAVA e a ficha PEDIDO.') + foto('a1-montada', 'Torre montada, com a trava no bloco do sistema operacional.') + '</div>' + fig(F.corte(), 'Vista em corte: o que acontece dentro da torre.'),
   passos: ['Monte a torre de baixo para cima: hardware, sistema operacional, utilitários, aplicativos. A cada bloco, mostre o nome e espere a sinalização.', 'Coloque a trava na abertura lateral do bloco do SO.', 'Mostre a ficha PEDIDO e diga: "o editor quer ler um arquivo". Solte a ficha no furo. Ela para no SO.', 'Pergunte: "Por que o pedido parou?" Espere a resposta.', 'Puxe a trava. A ficha desce até o hardware. Diga: "o SO conferiu e autorizou".'],
   perg: 'O que aconteceria se todo programa pudesse chegar direto ao hardware?' },
  ds: { t: 'Formulário de pedido', mat: '3 folhas A4, 1 formulário de papel e 1 caneta colorida (ou carimbo).', fig: fig(F.formulario(), 'O formulário passa pelo SO, recebe a autorização e só então chega ao hardware.'),
   passos: ['Três pessoas ficam com uma folha cada: aplicativo, SO e hardware.', 'O aplicativo preenche o pedido e entrega ao SO.', 'O SO confere e escreve AUTORIZADO ou NEGADO.', 'Se autorizado, o hardware escreve a resposta e devolve ao SO, que entrega ao aplicativo.', 'Repita com um pedido proibido, por exemplo ler o arquivo de senhas.'] },
  cuid: 'A torre sugere que utilitários ficam sempre entre o aplicativo e o SO. Avise: um aplicativo pode pedir serviços direto ao SO.' },
 { t: 'Histórico e classificação', obj: 'Comparar monotarefa, multiprogramação e tempo compartilhado pelo uso da CPU.',
  d3: { t: 'Trilho de tempo da CPU', tempo: '15 min',
   figs: foto('a2-uso', 'Trilho com quantum de 2 (exercício 2.3). Os blocos têm forma e relevo diferentes: A liso, B com ranhuras, C com cantos cortados.'),
   passos: ['Explique a regra: cada posição é 1 instante. Só cabe um bloco, porque há uma só CPU.', 'Monotarefa: monte o exercício 2.2 no trilho, na ordem A, vazio, vazio, A, B, B, vazio, B. Conte as posições vazias: 3.', 'Multiprogramação: monte o exercício 2.1, na ordem A, B, B, A, B. Não há posição vazia.', 'Compare os dois resultados: 8 instantes contra 5.', 'Tempo compartilhado: monte o exercício 2.3 com quantum de 2.'],
   perg: 'O que a CPU faz enquanto um programa espera o disco?' },
  ds: { t: 'Fita crepe e notas adesivas', mat: 'Fita crepe, caneta e notas adesivas de 3 cores.', fig: fig(F.fita(), 'A mesma linha do tempo do trilho, na mesa. As notas restantes mostram o que falta de cada processo.'),
   passos: ['Cole a fita na mesa e marque 10 divisões iguais.', 'Separe as notas: 5 de A, 3 de B e 2 de C.', 'A pessoa estudante cola as notas na ordem de uso da CPU.', 'Depois de cada turno, confira na pilha quanto ainda falta.'] },
  cuid: 'O modelo ignora o tempo de troca de contexto. Em um sistema real, trocar de processo também custa tempo.' },
 { t: 'Elementos de hardware e software (parte I)', obj: 'Relacionar velocidade e capacidade das memórias e seguir um programa do código-fonte até a execução.',
  d3: { t: 'Hierarquia da memória', tempo: '10 min',
   figs: foto('a3-montada', 'Do maior e mais lento (disco) ao menor e mais rápido (registradores).'),
   passos: ['Entregue os quatro blocos fora de ordem. Peça a montagem do maior para o menor.', 'Escreva cartões com ordens de grandeza: registrador, menos de 1 ns; cache, alguns ns; RAM, cerca de 100 ns; SSD, cerca de 100 µs; HD, cerca de 10 ms.', 'Peça para colocar cada cartão ao lado do bloco correto. O bloco DISCO recebe os cartões de SSD e HD.', 'Siga um dado com o dedo: disco, RAM, cache, registrador.'],
   perg: 'Se a cache é tão rápida, por que não fazemos toda a memória com ela?' },
  ds: { t: 'Pipeline no quadro e envelopes de memória', mat: 'Notas adesivas de 3 cores, 8 envelopes numerados e cartões com valores.', fig: fig(F.pipeline(), 'À esquerda, pipeline com uma cor por instrução. À direita, a memória: o número é o endereço, e o cartão dentro é o conteúdo.'),
   passos: ['Pipeline: desenhe a tabela no quadro. Cole B, D, E e G da instrução 1. A instrução 2 começa um ciclo depois.', 'A pessoa estudante completa até a instrução 5 e conta os ciclos: 8.', 'Memória: coloque um cartão em cada envelope.', 'Mostre o pedido escrito "ler o endereço 6". A pessoa abre o envelope 6 e mostra o conteúdo.', 'Faça também "escrever 25 no endereço 2". O conteúdo muda, o endereço não.'] },
  cuid: 'A largura dos blocos não está em escala. Um disco pode ser milhões de vezes maior que os registradores.' },
 { t: 'Elementos de hardware e software (parte II)', obj: 'Explicar o que a CPU faz quando chega uma interrupção e comparar as técnicas de E/S.',
  d3: { t: 'Caixa de sinalização e cartão de estado', tempo: '15 min',
   figs: foto('a4-uso', 'LED verde: tarefa normal. LED vermelho: interrupção. O cartão guarda o ponto de parada.'),
   passos: ['A pessoa estudante é a CPU. Ela resolve uma sequência de somas, uma por linha.', 'Aperte o botão. O LED vermelho acende.', 'Ela termina a linha atual e anota no cartão ESTADO SALVO o número da linha e o último resultado.', 'Ela atende o pedido: por exemplo, ler e assinar um recado.', 'Ela lê o cartão e continua da linha seguinte.', 'Repita sem o cartão. Mostre como é difícil voltar ao ponto certo.'],
   perg: 'Por que a CPU salva o estado antes de atender, e não depois?' },
  extra: `<h2 class="nova">Montagem elétrica da caixa</h2><p>A caixa aceita dois LEDs de 5 mm. Se não houver Arduino, use uma pilha, um LED e um interruptor, ou a lanterna do celular.</p><div>${fig(F.circuito(), 'Botão com o resistor interno do Arduino (INPUT_PULLUP). O lado comprido do LED fica para o lado do resistor.')}<pre>const byte BOTAO = 2, VERDE = 12, VERMELHO = 13;
volatile bool aviso = false;

void aoApertar() { aviso = true; }

void setup() {
  pinMode(BOTAO, INPUT_PULLUP);
  pinMode(VERDE, OUTPUT);
  pinMode(VERMELHO, OUTPUT);
  attachInterrupt(digitalPinToInterrupt(BOTAO),
                  aoApertar, FALLING);
  digitalWrite(VERDE, HIGH);
}

void loop() {
  if (aviso) {
    digitalWrite(VERDE, LOW);
    digitalWrite(VERMELHO, HIGH);
    delay(5000);   // tempo de atendimento
    digitalWrite(VERMELHO, LOW);
    digitalWrite(VERDE, HIGH);
    aviso = false;
  }
}</pre></div>`,
  ds: { t: 'Lanterna do celular e nota adesiva', mat: '1 celular com lanterna, 1 bloco de notas adesivas e uma lista de contas.', fig: fig(F.lanterna(), 'As quatro etapas da interrupção.'),
   passos: ['Interrupção: a lanterna acende uma vez. Siga as quatro etapas da figura.', 'E/S programada: a pessoa para as contas e só olha para o celular até a luz acender. Conte as contas feitas: zero.', 'Polling: a pessoa olha para o celular depois de cada conta.', 'DMA: outra pessoa copia uma lista inteira e acende a luz só no fim.', 'Monte uma tabela no quadro com o número de contas feitas em cada técnica.'] },
  cuid: 'Use sempre um aviso visual ou de vibração. Não use campainha, palma ou chamada pela voz. Evite luz piscando rápido: pode causar crise em pessoas com epilepsia fotossensível.' },
 { t: 'Arquitetura do Sistema Operacional', obj: 'Diferenciar modo usuário e modo kernel e explicar o caminho de uma system call.',
  d3: { t: 'Fronteira entre modo usuário e modo kernel', tempo: '10 min',
   figs: foto('a5-uso', 'O cartão SYSCALL passa pela abertura. O bloco ACESSO DIRETO é maior que a abertura.'),
   passos: ['Mostre os dois lados da base: USUÁRIO e KERNEL.', 'Peça para passar o bloco ACESSO DIRETO pela abertura. Ele não passa: é o erro de proteção.', 'Entregue o cartão SYSCALL. Ele passa.', 'Do lado do kernel, diga cada etapa: confere, executa, devolve.', 'Empurre o cartão de volta: a CPU voltou ao modo usuário.'],
   perg: 'Quem decide se o pedido será executado: o programa ou o kernel?' },
  ds: { t: 'Mesa dividida e envelope', mat: 'Fita crepe, 1 envelope aberto nas duas pontas e formulários de papel.', fig: fig(F.mesa(), 'A fita separa os modos. Só o que passa pelo envelope chega ao kernel.'),
   passos: ['Divida a mesa com a fita. Prenda o envelope sobre ela.', 'De um lado fica o programa. Do outro, o kernel, com uma lista de permissões.', 'O programa preenche: nome da chamada e arquivo. Passa o papel pelo envelope.', 'O kernel confere a lista, executa ou nega, e devolve a resposta.', 'Use as quatro chamadas do exercício 5.2: openat, read, write e close.'] },
  cuid: 'O programa e o kernel usam a mesma CPU, que muda de modo. A mesa pode dar a ideia de duas CPUs. Corrija isso.' },
 { t: 'Gerência de processos, memória e arquivos', obj: 'Reconhecer um deadlock, explicar sua causa e propor uma forma de evitar.',
  d3: { t: 'Processos e recursos exclusivos', tempo: '10 min',
   figs: '<div class="menor">' + foto('a6-impasse', 'Impasse: P1 tem R1 e espera R2. P2 tem R2 e espera R1.') + foto('a6-solucao', 'Com ordem fixa (primeiro R1, depois R2), P1 completa a base, executa e devolve as peças.') + '</div>',
   passos: ['Entregue uma base para cada pessoa. Regra: o processo executa quando os dois encaixes estão cheios. Ninguém solta uma peça antes de executar.', 'P1 pega R1. Ao mesmo tempo, P2 pega R2.', 'Pergunte: "Quem consegue executar?" Ninguém.', 'Desenhe no quadro as setas de espera. Elas formam um ciclo.', 'Nova regra: todos pegam R1 primeiro. P1 pega R1. P2 precisa esperar sem segurar nada. P1 pega R2, executa e devolve. Depois é a vez de P2.'],
   perg: 'Que outra regra também acabaria com o impasse?' },
  ds: { t: 'Duas folhas, um pendrive e um cabo', mat: '2 folhas A4, 1 pendrive e 1 cabo de rede (ou outros dois objetos do laboratório).', fig: fig(F.folhas(), 'Cada folha precisa dos dois objetos para o processo executar.'),
   passos: ['Desenhe em cada folha o lugar dos dois objetos.', 'P1 pega o pendrive e P2 pega o cabo, ao mesmo tempo.', 'Espere a turma perceber o impasse.', 'Repita com a regra da ordem fixa: primeiro o pendrive, depois o cabo.'] },
  cuid: 'Lentidão não é deadlock. No deadlock, a espera não termina sem uma ação de fora.' }
];

const PECAS = [
 ['1', 'a1-hardware, a1-sistema-operacional, a1-utilitarios, a1-aplicativos', '1 de cada', '110 × 60 × 16 (+5 dos pinos)'], ['1', 'a1-trava', '1', '94 × 28 × 3,4'], ['1', 'a1-ficha-pedido', '1', '24 de diâmetro × 5'],
 ['2', 'a2-trilho-cpu', '1 (ou 2, para comparar)', '188 × 34 × 9'], ['2', 'a2-bloco-a / b / c', '5 / 3 / 2', '16,5 × 16,5 × 15'],
 ['3', 'a3-disco, a3-ram, a3-cache, a3-registradores', '1 de cada', 'larguras 148, 120, 92 e 64; 40 × 16'], ['4', 'a4-caixa-sinal', '1', '80 × 46 × 30'], ['4', 'a4-cartao-estado', '1', '110 × 44 × 2,6'],
 ['5', 'a5-fronteira', '1', '130 × 90 × 50'], ['5', 'a5-cartao-syscall, a5-acesso-direto', '1 de cada', '40 × 62 × 3,4 e 50 × 30 × 18'], ['6', 'a6-processo-p1, a6-processo-p2', '1 de cada', '110 × 60 × 12'], ['6', 'a6-recurso-r1, a6-recurso-r2', '1 de cada', '28 de diâmetro e 22 × 22; altura 20']];

module.exports = ({ gabarito }) => ({
 titulo: 'Manual do professor: Sistemas Operacionais acessível para estudantes surdos',
 html: `
<section class="capa"><div class="org">N.A.R.A. · Núcleo de Aprendizagem em Robótica e Acessibilidade<br>IF Baiano, campus Alagoinhas</div><h1>Manual do professor</h1><div class="sub">Sistemas Operacionais com estudantes surdos: demonstrações, roteiros e gabarito comentado</div><img src="../../img-so/a1-montada.jpg" alt="Torre de camadas impressa em 3D"><div class="fim">Curso técnico em Informática · Acompanha a revisão visual em narastrappa.github.io/nara</div></section>

<section><h1>Conteúdo</h1><ul class="toc"><li><a href="#ler">1. Antes de começar</a></li><li><a href="#sala">2. Organização da sala e comunicação</a></li><li><a href="#ex">3. Exercícios para jovens e adultos</a></li>${AULAS.map((a, i) => `<li><a href="#aula${i + 1}">Aula ${i + 1}. ${a.t}</a></li>`).join('')}<li><a href="#imp">Como imprimir as peças 3D</a></li><li><a href="#aval">Avaliação</a></li><li><a href="#gab">Gabarito comentado</a></li><li><a href="#ref">Referências</a></li></ul></section>

<section id="ler"><h1>1. Antes de começar</h1><p>Este manual acompanha a revisão visual das 6 aulas de Sistemas Operacionais. Cada aula tem duas demonstrações do mesmo conceito: uma com peças impressas em 3D e outra com materiais simples. <b>Escolha uma.</b> As duas levam ao mesmo resultado.</p>
<h2>Roteiro sugerido para cada aula</h2><table><thead><tr><th>Etapa</th><th>O que fazer</th><th>Tempo</th></tr></thead><tbody><tr><td>1. Imagem</td><td>Mostre a animação da página. Primeiro a imagem, depois a explicação.</td><td>10 min</td></tr><tr><td>2. Demonstração</td><td>Faça a demonstração 3D ou a de materiais simples.</td><td>10 a 15 min</td></tr><tr><td>3. Exercícios</td><td>Dois ou três exercícios da página, em dupla ou individual.</td><td>20 min</td></tr><tr><td>4. Fechamento</td><td>A pessoa estudante explica o conceito com as peças, em Libras.</td><td>5 min</td></tr></tbody></table><p>Os tempos são uma sugestão. Ajuste à duração da sua aula. Os laboratórios pedem um encontro próprio.</p>
<h2>Uma semana antes</h2>${ul(['Envie aos intérpretes o manual próprio, os slides e a lista de exercícios.', 'Combinem os termos novos da aula. Usem sempre o mesmo sinal para o mesmo termo.', 'Teste a demonstração e confira se ela é visível da primeira fila.', 'Coloque legenda em português em todos os vídeos.'])}
<div class="cx at"><p><b>Este material não substitui Libras.</b> Imagens e peças apoiam a explicação. O acesso ao conteúdo acontece pela interpretação em Libras e pelo português escrito.</p></div></section>

<section id="sala"><h1>2. Organização da sala e comunicação</h1>${fig(F.sala(), 'A pessoa surda precisa ver, sem virar a cadeira, a projeção, o intérprete e o docente.')}
<h2>Durante a aula</h2><table><thead><tr><th>Faça</th><th>Evite</th></tr></thead><tbody>
<tr><td>Olhe para a pessoa estudante e fale com ela.</td><td>Dizer ao intérprete "pergunte a ela" ou "explique para ela".</td></tr><tr><td>Mostre a imagem, espere e só depois explique.</td><td>Falar enquanto todos leem o slide. Quem vê não consegue olhar para dois lugares.</td></tr><tr><td>Pare de falar quando manusear uma peça ou digitar no terminal.</td><td>Digitar comandos e explicar ao mesmo tempo.</td></tr><tr><td>Aponte a linha exata na tela.</td><td>Dizer "aqui", "isso" ou "ali" sem apontar.</td></tr><tr><td>Escreva os termos técnicos e comandos no quadro.</td><td>Citar um comando só pela voz.</td></tr><tr><td>Espere alguns segundos depois de cada pergunta. A interpretação chega depois da fala.</td><td>Aceitar a primeira resposta oral e seguir em frente.</td></tr><tr><td>Em debates, uma pessoa fala por vez e levanta a mão.</td><td>Várias pessoas falando juntas.</td></tr></tbody></table>
<h2>Português escrito</h2><p>Para muitas pessoas surdas, Libras é a primeira língua e o português escrito é a segunda. Use frases curtas, ordem direta e o mesmo termo do começo ao fim. <b>Simplifique a frase, não o conteúdo.</b></p></section>

<section id="ex"><h1>3. Exercícios para jovens e adultos</h1><p>Os jogos de ligar pares e de tocar na ordem saíram da página. No lugar, há ${gabarito.total} exercícios com situações do trabalho em informática. O texto continua simples, e o nível técnico é o do curso.</p>
<table><thead><tr><th>Critério</th><th>Como aparece nos exercícios</th></tr></thead><tbody><tr><td>Situação real</td><td>Chamado de suporte, servidor lento, fila de impressão, laudo para cliente.</td></tr><tr><td>Documento autêntico</td><td>Saída de terminal, mensagens de erro, tabelas de processos.</td></tr><tr><td>Raciocínio técnico</td><td>Calcular, diagnosticar, comparar, justificar.</td></tr><tr><td>Correção que ensina</td><td>A página explica por que a resposta está certa ou errada, sem comemoração nem personagem.</td></tr><tr><td>Escolha da forma de resposta</td><td>Nas questões abertas: Libras em vídeo, português escrito ou esquema.</td></tr></tbody></table>
<h2>Como escrever novos exercícios</h2>${ol(['Escolha uma tarefa que um técnico faria de verdade.', 'Use os mesmos exercícios com toda a turma. A adaptação muda a forma, não a exigência.', 'Escreva uma ideia por frase. Separe os dados da pergunta.', 'Coloque dados numéricos em tabela.', 'Evite duplo sentido, ironia e negação dupla, como "não é incorreto".', 'Evite diminutivos, mascotes, prêmios e elogios exagerados.'])}
<div class="cx"><p><b>Exemplo de reescrita</b></p><p><b>Antes:</b> "Ligue os pares: garçom, cozinha, cliente."</p><p><b>Depois:</b> "Um usuário tentou ler /etc/shadow e recebeu <i>Permissão negada</i>. Quem impediu a leitura? Justifique."</p></div></section>

${AULAS.map((a, i) => `<section id="aula${i + 1}"><h1>Aula ${i + 1}. ${a.t}</h1><p><b>Objetivo:</b> ${a.obj}</p>
<h2>Demonstração com impressora 3D: ${a.d3.t}</h2><p><b>Duração:</b> cerca de ${a.d3.tempo}. <b>Arquivos:</b> os que começam com <b>a${i + 1}-</b> em peças 3D.</p>${a.d3.figs}<h3>Passo a passo</h3>${ol(a.d3.passos)}<div class="cx"><p><b>Pergunta para a turma:</b> ${a.d3.perg}</p></div>${a.extra || ''}
<h2 class="nova">Demonstração sem impressora: ${a.ds.t}</h2><p><b>Materiais:</b> ${a.ds.mat}</p>${a.ds.fig}<h3>Passo a passo</h3>${ol(a.ds.passos)}<div class="cx at"><p><b>Atenção:</b> ${a.cuid}</p></div></section>`).join('')}

<section id="imp"><h1>Como imprimir as peças 3D</h1><p>Os arquivos STL estão no pacote <b>pecas-3d.zip</b>, na página da revisão. Eles já estão na posição de impressão e foram desenhados para não precisar de suporte.</p>
<table><thead><tr><th>Aula</th><th>Arquivo</th><th>Quantidade</th><th>Medidas (mm)</th></tr></thead><tbody>${PECAS.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
<h2>Configuração inicial sugerida</h2><table><tbody><tr><th>Material</th><td>PLA</td><th>Bico</th><td>0,4 mm</td></tr><tr><th>Altura de camada</th><td>0,2 mm</td><th>Preenchimento</th><td>10% a 15%</td></tr><tr><th>Paredes</th><td>3</td><th>Suporte</th><td>Desligado</td></tr><tr><th>Mesa mínima</th><td>200 × 200 mm</td><th>Aderência</th><td>Borda (brim) se a peça soltar</td></tr></tbody></table>
<div class="cx at"><p><b>Imprima primeiro um teste.</b> As peças foram conferidas no computador, mas ainda não foram impressas. Comece por a6-recurso-r1 e a6-processo-p1. A folga dos encaixes é de 0,5 mm. Se ficar apertado, lixe a peça ou aumente o valor FOLGA no arquivo gerar_pecas.py, que está no pacote. O fatiador mostra o tempo e a quantidade de filamento da sua impressora.</p></div>
<h2>Contraste e leitura</h2>${ul(['Troque a cor do filamento na altura das letras quando o texto fica no topo da peça. Isso serve para os blocos, os recursos e o trilho.', 'Nas letras da frente, pinte o relevo com caneta permanente ou tinta acrílica.', 'Use uma cor por conceito e repita essa cor no slide e no quadro.', 'Não use só a cor para diferenciar. Todas as peças têm nome escrito.'])}</section>

<section id="aval"><h1>Avaliação</h1><p>O Decreto 5.626/2005, no art. 14, trata da avaliação de estudantes surdos nas instituições federais de ensino. Ele prevê:</p>${ul(['correção de provas escritas coerente com o aprendizado de segunda língua, com valor para o <b>sentido</b> do texto (§ 1º, inciso VI);', 'formas alternativas de avaliar conhecimentos <b>expressos em Libras</b>, registrados em vídeo ou outro meio eletrônico (§ 1º, inciso VII).'])}
<h2>Critérios para as respostas abertas</h2><table><thead><tr><th>Critério</th><th>Completo</th><th>Parcial</th><th>Ainda não</th></tr></thead><tbody><tr><td>Conceito</td><td>Explica corretamente e usa o termo técnico ou o sinal combinado.</td><td>A ideia está certa, mas falta uma parte.</td><td>Confunde com outro conceito.</td></tr><tr><td>Uso dos dados</td><td>Cita números ou linhas do caso.</td><td>Cita os dados sem relacionar com a conclusão.</td><td>Não usa os dados.</td></tr><tr><td>Solução</td><td>É viável e está justificada.</td><td>É viável, sem justificativa.</td><td>Não resolve o problema.</td></tr></tbody></table><p>Erros de concordância, preposição ou artigo não diminuem a nota de conteúdo. Se uma resposta escrita não ficou clara, peça a explicação em Libras antes de dar a nota.</p>
<h2>Durante a prova</h2>${ul(['Entregue o enunciado também em Libras, por intérprete ou em vídeo.', 'Combine antes com os intérpretes o que pode ser explicado. O manual deles traz essa orientação.', 'Combine com a pessoa estudante e com o setor de apoio da instituição se é necessário tempo adicional.'])}</section>

<section id="gab"><h1>Gabarito comentado</h1><p>Os números são os mesmos da página.</p>${gabarito.html}</section>

<section id="ref"><h1>Referências</h1>${ul(['BRASIL. <b>Decreto nº 5.626, de 22 de dezembro de 2005</b>. <a href="https://planalto.gov.br/ccivil_03/_Ato2004-2006/2005/Decreto/D5626.htm">planalto.gov.br</a>', 'BRASIL. <b>Lei nº 12.319, de 1º de setembro de 2010</b>, alterada pela Lei nº 14.704, de 25 de outubro de 2023. <a href="https://www.planalto.gov.br/ccivil_03/_Ato2007-2010/2010/Lei/L12319.htm">planalto.gov.br</a>', 'CAST. <b>Universal Design for Learning Guidelines</b>. <a href="https://udlguidelines.cast.org">udlguidelines.cast.org</a>', 'CONCEIÇÃO, B. M.; SÁNCHEZ GARCÍA, L.; FELIPE, T. A. <b>Reflexões em prol do acesso pleno e da permanência de estudantes surdos em cursos de Computação</b>. EduComp, 2026. <a href="https://sol.sbc.org.br/index.php/educomp/article/download/42684/42451/">sol.sbc.org.br</a>', 'COUTINHO, B. C. <b>Sistemas Operacionais</b>. Instituto Federal do Espírito Santo, rede e-Tec Brasil, 2010.'])}<p>As peças, as demonstrações e os exercícios são recursos didáticos próprios. Não há estudo que comprove o efeito deles com estudantes surdos.</p></section>` });
