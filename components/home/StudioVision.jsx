export default function StudioVision() {
  return (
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
          Trabalhamos lado a lado com a criatividade e a personalidade única da
          nossa identidade.
          <br />
          Acreditamos em jogos que não precisam ser enorme para proporcionar uma
          experiência memorável.
        </p>
      </div>
    </div>
  );
}
