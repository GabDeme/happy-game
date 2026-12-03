import Button from "../shared/Button";

export default function StudioIntro() {
  return (
    <div className="mx-auto flex max-w-[905px] flex-col items-center gap-5 pb-8 md:flex-row md:gap-[80px]">
      <div className="order-2 w-full text-center md:order-1 md:w-[450px] md:shrink-0">
        <h2 className="mb-5 text-[28px] leading-none">
          Da poeira estelar para grandes astros.
        </h2>
        <p>
          Na Little Comet Studio temos um conduta muito importante:
          <br />
          Mesmo o menor jogo pode se tornar uma grande experiência quando feito
          com dedicação e carinho, por isso nos importamos com o nossos
          jogadores, eles são a força que nos move nesse grande espaço dos
          jogos.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-5 md:gap-[50px]">
          <Button href="/projeto" variant="secondary">
            Conheça o estúdio
          </Button>
          <Button href="/jogos" variant="primary">
            Explorar os jogos
          </Button>
        </div>
      </div>
      <div className="order-1 flex h-[300px] w-[min(375px,100%)] shrink-0 items-center justify-center bg-[url('/images/backgrounds/fundo-espacial-liquido.png')] bg-cover bg-center md:order-2">
        <img
          src="/images/characters/astronaut.png"
          alt="Astronauta levitando no espaço"
          className="h-[200px] object-contain"
        />
      </div>
    </div>
  );
}
