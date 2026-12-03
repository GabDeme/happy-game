import FAQGrid from "../shared/FAQGrid";

const faqs = [
  {
    question: "Como encontro informações sobre cada jogo?",
    answer:
      "Na listagem, selecione o botão de detalhes do jogo. Cada título possui uma página própria com descrição, gênero, plataforma, status, classificação indicativa e opção demonstrativa de compra para os jogos lançados.",
  },
  {
    question: "Por que os jogos são desenvolvidos para PC?",
    answer:
      "O PC foi escolhido como plataforma inicial por ser acessível e adequado ao escopo dos projetos independentes. Essa decisão pode ser revisada conforme os jogos evoluírem e novos públicos forem identificados.",
  },
  {
    question: "O catálogo já representa jogos finalizados?",
    answer:
      "O catálogo combina projetos lançados e projetos em desenvolvimento. As páginas de detalhes apresentam esse status com clareza, enquanto a compra faz parte de uma experiência demonstrativa desta fase do projeto.",
  },
];

export default function HomeFAQ() {
  return <FAQGrid faqs={faqs} />;
}
