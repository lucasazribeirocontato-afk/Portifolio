# WZAVINHA Portfolio — Lucas Zavarize

Site estático em HTML, CSS e JavaScript puro (sem React, sem banco de dados).

## Estrutura
```
index.html        página única
css/style.css     estilos, tema claro/escuro, responsivo
js/theme.js       aplica o tema salvo antes de carregar a página
js/main.js        menu mobile, tema, animações, estatísticas, voltar ao topo
assets/img/       coloque aqui as imagens reais dos projetos
```

## Como editar
- Textos, e-mail, WhatsApp e Instagram: direto no `index.html`.
- Imagem real de projeto: salve em `assets/img/` e troque, dentro do bloco `.shot`, o `<div class="screen ...">` por `<img src="assets/img/nome.png" alt="Descrição">`.
- Novo projeto: copie um bloco `<article class="proj reveal">` inteiro. As estatísticas se atualizam sozinhas.

## Publicar no GitHub Pages
1. Crie um repositório e envie TODOS os arquivos (mantendo as pastas).
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Aguarde alguns minutos e abra o endereço informado.

## Segurança (site estático)
- CSP restritiva por `<meta>`: só scripts e estilos do próprio site (e Google Fonts).
- Sem scripts ou estilos inline; links externos com `rel="noopener noreferrer"`.
- Não há formulário, login, banco nem chaves: nada sensível no código.
- No GitHub Pages, o HTTPS é ativado em Settings → Pages (Enforce HTTPS).
