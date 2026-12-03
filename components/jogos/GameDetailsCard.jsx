import Button from "../shared/Button";
<<<<<<< Updated upstream
=======
import GameDescription from "../shared/GameDescription";
>>>>>>> Stashed changes

export default function GameDetailsCard({
  game,
  released,
  ageIcon,
  classificationSummary,
  onSale,
  regularPrice,
  finalPrice,
  formatPrice,
<<<<<<< Updated upstream
  confirmButtonRef,
=======
>>>>>>> Stashed changes
  onConfirm,
}) {
  return (
    <article className="rounded-xl bg-surface p-[8%] backdrop-blur-[10px]">
      <div className="mb-7 text-center">
        <span
          className={`inline-block min-w-[100px] rounded-full px-4 py-1 text-xs font-bold ${released ? "bg-released" : "bg-developing text-pureBlack"}`}
        >
          {game.status}
        </span>
      </div>
      <div className="mb-5 flex min-h-[100px] items-center justify-center gap-2 rounded-[20px] bg-space px-5 py-6 text-center">
        {ageIcon && (
          <img
            src={ageIcon}
            alt={game.classification?.texto || "Classificação indicativa"}
            className="h-10 w-10 object-contain"
          />
        )}
        <span>{classificationSummary}</span>
      </div>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)]">
<<<<<<< Updated upstream
        <div>
          <h2 className="mb-4 text-[28px] leading-tight">{game.subtitle}</h2>
          <div className="space-y-5">
            {game.description.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <h3 className="mb-3 mt-6 text-2xl">Informações do jogo</h3>
          <ul className="list-disc pl-9">
            <li>
              <strong>Gênero:</strong> {game.genre}
            </li>
            <li>
              <strong>Estilo:</strong> {game.style}
            </li>
            <li>
              <strong>Plataforma:</strong> {game.platform}
            </li>
          </ul>
          <small className="mt-5 block">{game.observation}</small>
        </div>
=======
        <GameDescription game={game} />
>>>>>>> Stashed changes
        <div>
          <img
            src={game.image}
            alt={game.alt || game.name}
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
          <div className="mt-5 text-right">
            <span className="block text-sm text-muted">Por apenas</span>
            <div className="text-[1.8rem] font-bold">
              {onSale && (
                <s className="mr-2 text-base text-muted">
                  {formatPrice(regularPrice)}
                </s>
              )}
              {formatPrice(finalPrice)}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap justify-end gap-4">
            <Button href="/contato" variant="secondary">
              Perguntar sobre o jogo
            </Button>
            {released ? (
<<<<<<< Updated upstream
              <Button
                ref={confirmButtonRef}
                variant="primary"
                onClick={onConfirm}
              >
=======
              <Button variant="primary" onClick={onConfirm}>
>>>>>>> Stashed changes
                Comprar
              </Button>
            ) : (
              <span className="btn-primary opacity-70">Em breve</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
