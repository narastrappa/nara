/* Página Funcionamento e regras: respostas de "Travou?" e botões de copiar modelos. */
{
  const resposta = document.getElementById('resposta');
  const escolhas = document.querySelectorAll('.escolha');
  escolhas.forEach((botao) => botao.addEventListener('click', () => {
    escolhas.forEach((outro) => outro.setAttribute('aria-pressed', outro === botao));
    resposta.textContent = botao.dataset.resposta;
  }));

  document.querySelectorAll('.copiar').forEach((botao) => botao.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(botao.closest('.modelo').querySelector('pre').textContent); }
    catch (e) { ok = false; }
    botao.textContent = ok ? 'Copiado' : 'Selecione o texto e copie';
    setTimeout(() => { botao.textContent = 'Copiar texto'; }, 2500);
  }));
}
