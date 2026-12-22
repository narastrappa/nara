/* Recursos de acessibilidade do site N.A.R.A.
   Barra no padrão eMAG: atalhos, contraste, tamanho da fonte, leitura em voz alta e VLibras. */
{
  const raiz = document.documentElement;
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // Preferências salvas
  let escala = parseFloat(ler('nara-fonte')) || 1;
  const aplicarFonte = () => { raiz.style.fontSize = (escala * 100) + '%'; };
  aplicarFonte();
  if (ler('nara-contraste') === '1') raiz.classList.add('alto-contraste');

  const barra = `
  <div class="barra-acess" role="region" aria-label="Barra de acessibilidade">
    <ul class="atalhos">
      <li><a href="#conteudo" accesskey="1">Ir para o conteúdo <span>1</span></a></li>
      <li><a href="#menu" accesskey="2">Ir para o menu <span>2</span></a></li>
      <li><a href="#rodape" accesskey="3">Ir para o rodapé <span>3</span></a></li>
    </ul>
    <ul class="ferramentas">
      <li><a href="acessibilidade.html" accesskey="4">Acessibilidade <span>4</span></a></li>
      <li><button type="button" id="bt-contraste" aria-pressed="false">Alto contraste</button></li>
      <li><button type="button" id="bt-mais" aria-label="Aumentar a fonte">A+</button></li>
      <li><button type="button" id="bt-menos" aria-label="Diminuir a fonte">A-</button></li>
      <li><button type="button" id="bt-normal" aria-label="Fonte no tamanho normal">A</button></li>
      <li><button type="button" id="bt-ouvir" aria-pressed="false">Ouvir a página</button></li>
    </ul>
  </div>`;

  const iniciar = () => {
    document.body.insertAdjacentHTML('afterbegin', barra);
    const $ = (id) => document.getElementById(id);
    const btC = $('bt-contraste');
    const sync = () => btC.setAttribute('aria-pressed', raiz.classList.contains('alto-contraste'));
    sync();
    btC.addEventListener('click', () => {
      raiz.classList.toggle('alto-contraste');
      guardar('nara-contraste', raiz.classList.contains('alto-contraste') ? '1' : '0');
      sync();
    });
    const mudar = (nova) => { escala = Math.min(1.6, Math.max(0.85, nova)); aplicarFonte(); guardar('nara-fonte', escala); };
    $('bt-mais').addEventListener('click', () => mudar(escala + 0.15));
    $('bt-menos').addEventListener('click', () => mudar(escala - 0.15));
    $('bt-normal').addEventListener('click', () => mudar(1));

    // Leitura em voz alta (voz do próprio navegador). Lê o trecho selecionado ou o conteúdo principal.
    const btO = $('bt-ouvir');
    if (!('speechSynthesis' in window)) { btO.parentElement.remove(); }
    else {
      const parar = () => { speechSynthesis.cancel(); btO.textContent = 'Ouvir a página'; btO.setAttribute('aria-pressed', 'false'); };
      btO.addEventListener('click', () => {
        if (speechSynthesis.speaking) { parar(); return; }
        const sel = String(window.getSelection() || '').trim();
        const alvo = document.getElementById('conteudo') || document.body;
        const fala = new SpeechSynthesisUtterance(sel || alvo.innerText);
        fala.lang = 'pt-BR';
        const voz = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
        if (voz) fala.voice = voz;
        fala.onend = parar;
        speechSynthesis.speak(fala);
        btO.textContent = 'Parar leitura';
        btO.setAttribute('aria-pressed', 'true');
      });
    }

    // Submenu: fecha com Esc, com clique fora ou ao escolher um link
    document.querySelectorAll('.submenu').forEach((menu) => {
      const fechar = () => { menu.open = false; };
      document.addEventListener('click', (e) => { if (!menu.contains(e.target) || e.target.closest('.submenu a')) fechar(); });
      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.open) { fechar(); menu.querySelector('summary').focus(); }
      });
    });

    // VLibras, tradutor oficial do Governo Federal para Libras
    const s = document.createElement('script');
    s.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    s.defer = true;
    document.body.appendChild(s);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
