import Button from "../shared/Button";

export default function AcknowledgmentSection() {
  return (
    <section className="relative mx-auto max-w-[1300px] px-5 py-[65px] text-center">
      <img
        src="/images/characters/probe-landing.png"
        alt="Sonda espacial da Little Comet Studio"
        className="mx-auto mb-5 h-[200px] object-contain lg:absolute lg:right-0 lg:top-[-100px] lg:mb-0 lg:h-[280px] lg:rotate-[10deg]"
      />
      <div className="relative mx-auto max-w-[850px]">
        <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
          Agradecemos imensamente pelo seu apoio.
        </h2>
        <p>
          Cada jogador que chega até aqui ajuda um pequeno estúdio a continuar
          criando aventuras. Esperamos que você se divirta, explore cada canto
          do mundo do jogo e descubra seus segredos.
        </p>
        <p className="mt-5">
          Esta é uma experiência demonstrativa. Depois de jogar, conte para nós
          o que achou pelo formulário de contato. Sua opinião nos ajuda a
          melhorar os próximos jogos.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-5 md:gap-[50px]">
          <Button href="/" variant="secondary">
            Voltar ao início
          </Button>
          <Button href="/jogos" variant="primary">
            Ver outros jogos
          </Button>
        </div>
      </div>
    </section>
  );
}
