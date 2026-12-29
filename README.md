# Site da Bruna Minelly

Site estático em HTML, CSS e JavaScript, pronto para o GitHub Pages.

## Publicar

1. No GitHub, crie um repositório **público** chamado `SEU-USUARIO.github.io` (com o seu nome de usuário).
2. Clique em **Add file > Upload files** e arraste tudo o que está **dentro** desta pasta. O `index.html` precisa ficar na raiz.
3. Clique em **Commit changes**.
4. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
5. Aguarde a publicação e abra `https://SEU-USUARIO.github.io`.

## Ativar o formulário (uma vez só)

1. Com o site no ar, envie uma mensagem de teste pelo formulário.
2. O FormSubmit manda um e-mail de confirmação para brunaminelly@hotmail.com. Olhe também o spam e clique para ativar. Nessa primeira vez, o site pode avisar que a mensagem não foi enviada.
3. Envie outra mensagem e confira se chegou.

Para receber em outro e-mail, troque o endereço em `action="https://formsubmit.co/..."` no `index.html` e ative de novo.

## Colocar seus trabalhos

Coloque as imagens em `assets/img/` e preencha `js/projetos.js`. As instruções estão no topo do arquivo.

As páginas de projeto ficam em `projetos/`, com o visual em `css/projeto.css`. As cores do cliente ficam no `style` do `<body>` de cada página.

## Trocar outras coisas

| O que | Onde |
|---|---|
| Textos | `index.html` |
| Depoimentos | `js/depoimentos.js` |
| Número do WhatsApp | `js/main.js`, primeira linha, e o texto do contato em `index.html` |
| LinkedIn | rodapé do `index.html`: coloque o link e apague `hidden` |
| Cores | `css/style.css`, bloco `:root` |
| Sua foto | `assets/img/bruna.jpg` (mesma proporção, 595 x 734) |
| Endereço do site e imagem do link compartilhado | linhas `og:url`, `og:image` e `canonical` no topo de cada página, e `sitemap.xml` |

Fonte: Sora, licença SIL Open Font License (`assets/fonts/OFL.txt`).

## Endereço

O site fica em `https://brunaminelly.com.br`. O arquivo `CNAME`, criado pelo GitHub, guarda esse domínio: não apague.

## Projeto novo

No fim de cada página em `projetos/` há um bloco "Próximo projeto". Ao criar uma página, ajuste esse link na anterior e na nova.
