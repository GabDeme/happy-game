import FAQGrid from "../shared/FAQGrid";

const faqs = [
  {
    question: "O que mudou no projeto na fase atual?",
    answer:
      "Nesta fase, a Little Comet Studio evoluiu o site com uma navegação mais clara, breadcrumbs, páginas individuais para cada jogo e uma experiência demonstrativa de compra e download. Também reorganizamos as pastas do projeto e aprimoramos a responsividade e a apresentação visual.",
  },
  {
    question: "Por que a Little Comet Studio escolheu jogos indie?",
    answer: (
      <>
        Os jogos independentes permitem criar experiências autorais, menores e
        mais experimentais, com foco em identidade e proximidade com o público.
        Essa escolha também acompanha o crescimento do segmento indie, conforme
        os dados apresentados pela{" "}
        <a
          className="underline hover:text-comet"
          href="https://www.mordorintelligence.com/industry-reports/indie-game-market"
        >
          Mordor Intelligence
        </a>
        .
      </>
    ),
  },
  {
    question: "Como a tecnologia é usada nesta fase?",
    answer:
      "O JavaScript passou a controlar dados dos jogos, páginas de detalhes, validações, preços e classificações. A proposta para a próxima evolução é incluir um chatbot de dúvidas sobre a empresa, o site e os produtos, sem acesso a informações privadas ou financeiras.",
  },
];

export default function ProjectFAQSection() {
  return <FAQGrid faqs={faqs} />;
}
