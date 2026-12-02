# Happy Game

Projeto acadêmico da FIAP: website sobre uma desenvolvedora fictícia de jogos.

## Status

Projeto atualizado para a Fase 3 com Next.js (App Router), Tailwind CSS, componentes React reutilizáveis e páginas individuais de jogos.

## Estrutura de pastas

```
happy-game/
├── html/
│   ├── index.html
│   ├── project.html
│   ├── games.html
│   ├── contact.html
│   ├── game-information.html
│   ├── feedback.html
│   └── thanks.html
├── css/
│   ├── global.css
│   ├── home.css
│   ├── project.css
│   ├── games.css
│   ├── contact.css
│   ├── feedback.css
│   ├── thanks.css
│   └── game-details.css
├── js/
│   ├── app.js
│   ├── global.js
│   ├── home.js
│   ├── games.js
│   ├── contact.js
│   ├── game-details.js
│   ├── game-catalog.js
│   ├── form-validation.js
│   ├── modal.js
│   └── navigation.js
├── images/
├── videos/
└── README.md
```

## Tecnologias

- Next.js 14
- React 18
- Tailwind CSS
- JavaScript

## Funcionalidades técnicas

- Navbar original para desktop;
- Menu hambúrguer responsivo para dispositivos móveis;
- Containers, linhas e colunas do Bootstrap;
- Cards para apresentação dos jogos;
- Modal com detalhes do jogo Lumenfall;
- Botões estilizados com Bootstrap;
- Formulário com componentes `form-control`;
- Validação de campos com JavaScript;
- Feedback visual com `is-valid`, `is-invalid` e `invalid-feedback`;
- Página de confirmação após o envio do formulário;
- Imagens responsivas com `img-fluid`;
- Links entre as páginas do projeto.

## Páginas

- **index.html** — página inicial
- **project.html** — detalhamento do projeto
- **games.html** — catálogo de jogos
- **contact.html** — formulário de contato
- **game-information.html** — detalhes de cada jogo
- **feedback.html** — confirmação de envio do formulário
- **thanks.html** — agradecimento após a compra demonstrativa

## Como visualizar

```bash
npm install
npm run dev
```

Depois, acesse `http://localhost:3000`.

## JavaScript

Os dados e regras do catálogo ficam em `lib/games.js`; `Navbar`, `Footer` e `GameCard` são componentes reutilizáveis. O formulário mantém a validação e o feedback visual, enquanto o catálogo preserva a ordenação por avaliação e os detalhes mantêm o preço promocional e o fluxo demonstrativo de compra.


