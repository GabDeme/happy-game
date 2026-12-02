import Button from "../shared/Button";
/* -----------------------------------------
  Card de jogo
----------------------------------------- */
export default function GameCard({ game, onOpen }) {
  return (
    <article className="flex w-full max-w-[320px] flex-col overflow-hidden rounded-[20px] border border-surfaceBorder bg-surface text-left backdrop-blur-[10px]">
      <img
        src={game.image}
        alt={game.name}
        className="mx-auto mt-[18px] aspect-[4/3] w-[calc(100%-36px)] rounded-xl object-cover"
      />
      <div className="flex flex-1 flex-col px-[18px] pb-[18px] pt-5">
        <h3 className="text-[1.35rem] leading-tight">{game.name}</h3>
        <span className="mt-1 text-ink">
          {game.style} - {game.status}
        </span>
        <p className="mt-2 flex-1">{game.short}</p>
        {onOpen ? (
          <Button
            variant="secondary"
            className="mx-auto mt-4 w-4/5 text-center"
            onClick={() => onOpen(game)}
          >
            Ver jogo
          </Button>
        ) : (
          <Button
            href={`/jogos/${game.slug}`}
            variant="secondary"
            className="mx-auto mt-4 w-4/5 text-center"
          >
            Ver jogo
          </Button>
        )}
      </div>
    </article>
  );
}
