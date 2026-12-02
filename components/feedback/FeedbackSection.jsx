import Button from "../shared/Button";

export default function FeedbackSection() {
  return (
    <section className="relative mx-auto max-w-[1300px] px-5 py-[65px] text-center">
      <img
        src="/images/characters/rocket.png"
        alt="Foguete da Little Comet Studio"
        className="mx-auto mb-5 h-[200px] object-contain lg:absolute lg:left-[5%] lg:top-[-100px] lg:mb-0 lg:h-[280px] lg:-rotate-[30deg]"
      />
      <div className="relative mx-auto max-w-[850px]">
        <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
          Sua mensagem decolou.
        </h2>
        <p>
          Obrigado pelo contato. Esta é uma demonstração do formulário do
          projeto.
          <br />
          Enquanto isso, que tal explorar um pouco mais do nosso universo?
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-5 md:gap-[50px]">
          <Button href="/" variant="secondary">
            Voltar ao início
          </Button>
          <Button href="/jogos" variant="primary">
            Ver os jogos
          </Button>
        </div>
      </div>
    </section>
  );
}
