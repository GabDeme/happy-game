import FAQGrid from "../shared/FAQGrid";

const faqs = [
  [
    "Como encontro informações sobre cada jogo?",
    "Na listagem, selecione o botão de detalhes do jogo. Cada título possui uma página própria com descrição, gênero, plataforma, status, classificação indicativa e opção demonstrativa de compra para os jogos lançados.",
  ],
  [
    "Por que os jogos são desenvolvidos para PC?",
    "O PC foi escolhido como plataforma inicial por ser acessível e adequado ao escopo dos projetos independentes. Essa decisão pode ser revisada conforme os jogos evoluírem e novos públicos forem identificados.",
  ],
  [
    "O catálogo já representa jogos finalizados?",
    "O catálogo combina projetos lançados e projetos em desenvolvimento. As páginas de detalhes apresentam esse status com clareza, enquanto a compra faz parte de uma experiência demonstrativa desta fase do projeto.",
  ],
].map(([question, answer]) => ({ question, answer }));

export default function GamesFAQ() {
  return <FAQGrid faqs={faqs} />;
}
