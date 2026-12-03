<<<<<<< Updated upstream
import Button from "../shared/Button";
import Breadcrumb from "../shared/Breadcrumb";
=======
import Breadcrumb from "../shared/Breadcrumb";
import StudioIntro from "./StudioIntro";
import StudioVision from "./StudioVision";
>>>>>>> Stashed changes

export default function StudioIntroSection() {
  return (
    <section className="mx-auto max-w-[1300px] px-5 py-[65px]">
      <Breadcrumb
        className="mb-5 text-muted"
        items={[{ label: "Início", href: "/" }]}
      />
<<<<<<< Updated upstream
      <div className="mx-auto flex max-w-[905px] flex-col items-center gap-5 pb-8 md:flex-row md:gap-[80px]">
        <div className="order-2 w-full text-center md:order-1 md:w-[450px] md:shrink-0">
          <h2 className="mb-5 text-[28px] leading-none">
            Da poeira estelar para grandes astros.
          </h2>
          <p>
            Na Little Comet Studio temos um conduta muito importante:
            <br />
            Mesmo o menor jogo pode se tornar uma grande experiência quando
            feito com dedicação e carinho, por isso nos importamos com o nossos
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
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 px-5 md:flex-row md:gap-[50px]">
        <div className="flex h-[300px] w-[min(375px,100%)] shrink-0 items-center justify-center bg-[url('/images/backgrounds/fundo-espacial-liquido.png')] bg-cover bg-center">
          <img
            src="/images/characters/telescope.png"
            alt="Telescópio dourado no espaço"
            className="w-[175px]"
          />
        </div>
        <div className="flex-1 text-center">
          <h2 className="mb-5 text-[28px] leading-none">
            Um pequeno estúdio com grandes ideias.
          </h2>
          <p>
            A Little Comet Studio é uma desenvolvedora independente focada em
            pequenas criações mas que marcam.
            <br />
            Trabalhamos lado a lado com a criatividade e a personalidade única
            da nossa identidade.
            <br />
            Acreditamos em jogos que não precisam ser enorme para proporcionar
            uma experiência memorável.
          </p>
        </div>
      </div>
=======
      <StudioIntro />
      <StudioVision />
>>>>>>> Stashed changes
    </section>
  );
}
