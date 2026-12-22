# Site do N.A.R.A.

Núcleo de Aprendizagem em Robótica e Acessibilidade · IF Baiano, campus Alagoinhas.

Site estático (HTML + CSS, sem build), publicado pelo GitHub Pages.

## Estrutura

- `index.html` · página inicial (conteúdos, sobre, projetos, equipe, novidades, links, contato)
- `disciplinas.html` · Sistemas Operacionais, Programação I, Desenvolvimento de Projetos II
- `pesquisa.html` · projetos de pesquisa (BioLuz)
- `adaptacoes.html` · materiais adaptados
- `funcionamento.html` · funcionamento e regras do núcleo (menu Quem somos), com `funcionamento.js`
- `style.css` · cores e layout (marinho `#22295f`, fundo `#e5fbff`, vermelho `#ff0019`, azul `#00b6eb`, verde `#00be5c`, amarelo `#ffc600`; fontes Raleway e Poppins)
- `img/` · imagens (`topo-equipe-projetos.webp`: montagem do topo com fotos do Adobe Stock 339556128, 504809195, 730874361 e 493195776; `topo-pessoas.webp`: imagem anterior, do Freepik, fora de uso; `img/icones/`: ícones do N.A.R.A. nas cores do template)
- `CNAME` · domínio próprio (uma linha só, por exemplo `www.seudominio.com.br`)

Os trechos a preencher estão marcados com `<!-- EDITAR -->` no HTML.

## Como atualizar

Edite os arquivos, faça commit e push na branch `main`. O GitHub Pages publica sozinho em 1 ou 2 minutos.

Ao mudar `style.css`, troque também o código depois de `style.css?v=` em todas as páginas. Isso evita que o navegador misture a página nova com o estilo antigo guardado em cache.
