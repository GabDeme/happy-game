<<<<<<< Updated upstream
import GameCard from "../home/GameCard";
=======
import GameCard from "../shared/GameCard";
>>>>>>> Stashed changes

export default function OtherGamesSection({ games }) {
  return (
    <section className="mx-auto max-w-[1300px] px-5 py-[65px] text-center">
      <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
        Você também pode gostar
      </h2>
      <p className="mb-8">Veja nossos outros jogos</p>
      <div className="flex flex-wrap justify-center gap-5">
        {games.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </section>
  );
}
