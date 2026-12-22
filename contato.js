// Envia o formulário sem sair da página. Sem JavaScript, o envio normal do formulário continua funcionando.
(function () {
  var form = document.getElementById('form-contato');
  var erro = document.getElementById('erro-envio');
  var ok = document.getElementById('enviado');
  var botao = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    erro.hidden = true;
    form.elements._subject.value = 'Site N.A.R.A.: ' + form.elements.Assunto.value;
    var dados = {};
    new FormData(form).forEach(function (v, k) { if (k !== '_next') dados[k] = v; });
    botao.disabled = true;
    botao.textContent = 'Enviando...';
    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(dados)
    }).then(function (r) { return r.json(); }).then(function (r) {
      if (String(r.success) !== 'true') throw new Error(r.message);
      form.reset();
      form.hidden = true;
      ok.classList.add('visivel');
      ok.focus();
    }).catch(function () {
      erro.textContent = 'Não foi possível enviar agora. Seu texto continua aqui. Tente de novo em alguns minutos ou use o botão “Envie um e-mail” da página inicial.';
      erro.hidden = false;
    }).finally(function () {
      botao.disabled = false;
      botao.textContent = 'Enviar mensagem';
    });
  });
})();
