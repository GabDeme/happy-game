import Link from "next/link";

export default function GameCatalogCard({ game }) {
  const released = game.status === "Lançado";

  return (
    <article className="flex flex-col gap-6 rounded-xl border border-whiteBorder10 bg-whiteSurface p-6 md:flex-row md:items-start md:gap-8 md:p-8">
      <img
        src={game.image}
        alt={game.alt || `Imagem do jogo ${game.name}`}
        className="mx-auto aspect-[4/3] w-full max-w-[260px] shrink-0 rounded-[20px] object-cover md:mx-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-5">
          <img
            src={game.logo}
            alt={`Logo ${game.name}`}
            className="h-[80px] w-full max-w-[250px] object-contain object-left"
          />
          <h3 className="sr-only">{game.name}</h3>
          <ul className="flex flex-wrap gap-6 border-y border-whiteBorder10 py-3 text-sm">
            {[
              ["Gênero", game.genre],
              ["Estilo", game.style],
              ["Plataforma", game.platform],
            ].map(([label, value]) => (
              <li key={label}>
                <strong className="block text-xs font-medium text-whiteText50">
                  {label}:
                </strong>
                {value}
              </li>
            ))}
          </ul>
          <span
            className={`text-xs font-medium ${released ? "text-catalogReleased" : "text-catalogDeveloping"}`}
          >
            {game.status}
          </span>
          <Link
            href={`/jogos/${game.slug}`}
            aria-label={`Ver detalhes de ${game.name}`}
            className="ml-auto inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-comet text-comet hover:bg-comet hover:text-pureWhite"
          >
            +
          </Link>
        </div>
        <p className="mt-5 leading-relaxed">{game.short}</p>
      </div>
    </article>
  );
}
