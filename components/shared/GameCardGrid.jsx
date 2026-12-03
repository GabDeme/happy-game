import GameCard from "./GameCard";

export default function GameCardGrid({ games, onOpen }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {games.map((game) => (
        <GameCard key={game.slug} game={game} onOpen={onOpen} />
      ))}
    </div>
  );
}
