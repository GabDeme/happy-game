import GameCatalogCard from "./GameCatalogCard";

export default function GameCatalogGrid({ games }) {
  return (
    <div className="flex flex-col gap-6">
      {games.map((game) => (
        <GameCatalogCard key={game.slug} game={game} />
      ))}
    </div>
  );
}
