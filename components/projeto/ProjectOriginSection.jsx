import Breadcrumb from "../shared/Breadcrumb";

export default function ProjectOriginSection() {
  return (
    <section className="comet-background bg-cover bg-center py-[65px]">
      <div className="mx-auto max-w-[1300px] px-5">
        <Breadcrumb
          className="mb-4 text-muted"
          items={[{ label: "Início", href: "/" }, { label: "Projeto" }]}
        />
        <div className="rounded-xl bg-whiteSurface p-[8%] backdrop-blur-[10px]">
          <h2 className="mb-5 text-center text-[40px]">Como tudo começou</h2>
          <p>
            A Little Comet Studio nasceu de uma ideia simples: nem todo jogo
            precisa ser gigantesco para deixar uma marca. Somos um estúdio
            indie. Começamos como um pequeno grupo de desenvolvedores
            apaixonados por contar histórias curtas, cheias de personalidade, em
            mundos que cabem no bolso, mas parecem enormes por dentro.
          </p>
          <p className="mt-5">
            O nome vem justamente disso: um cometa é pequeno perto das estrelas,
            mas deixa um rastro que todo mundo enxerga. É essa a marca que
            queremos deixar com cada jogo que lançamos.
          </p>
        </div>
      </div>
    </section>
  );
}
