import FeaturedGameSection from "../shared/FeaturedGameSection";

export default function LumenfallFeaturedSection({ games, onOpen }) {
  const game = games.find((item) => item.slug === "lumenfall");

  return (
    <FeaturedGameSection game={game} onOpen={onOpen}>
      <h2 className="mb-5 text-[28px] leading-none">
        Uma pequena luz pode guiá-lo por um mundo muito maior.
      </h2>
      <p>
        Explore um mundo esquecido onde a luz está desaparecendo lentamente.
        Guie um pequeno viajante por ambientes coloridos, ruínas misteriosas e
        encontros inesperados em uma jornada de descoberta, curiosidade e busca
        por um caminho de volta para casa.
      </p>
    </FeaturedGameSection>
  );
}
