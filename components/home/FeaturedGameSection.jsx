import Button from "../shared/Button";

export default function FeaturedGameSection({
  game,
  children,
  onOpen,
  backgroundImage = "/images/game-images/lumenfall-background.jpg",
}) {
  if (!game) return null;

  return (
    <section
      className="relative isolate bg-cover bg-center py-[65px] text-center before:absolute before:inset-0 before:-z-10 before:bg-featuredOverlay"
      style={{ backgroundImage: `url("${backgroundImage}")` }}
    >
      <div className="mx-auto max-w-[1300px] px-5">
        <img
          src={game.logo}
          alt={`Logo ${game.name}`}
          className="mx-auto w-[250px]"
        />
        {children}
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => onOpen(game)}
        >
          Ver jogo
        </Button>
      </div>
    </section>
  );
}
