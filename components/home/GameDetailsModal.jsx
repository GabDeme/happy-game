import Button from "../shared/Button";
<<<<<<< Updated upstream

export default function GameDetailsModal({ game, closeButtonRef, onClose }) {
=======
import GameDescription from "../shared/GameDescription";

export default function GameDetailsModal({ game, onClose }) {
>>>>>>> Stashed changes
  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-modalOverlay p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="home-game-title"
        className="max-h-[90vh] w-full max-w-[800px] overflow-y-auto rounded-xl border border-whiteBorder20 bg-modal p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-1 flex-col items-center gap-2">
            <img
              src={game.logo}
              alt={`Logo ${game.name}`}
              className="h-24 max-w-[320px] object-contain"
            />
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${game.status === "Lançado" ? "bg-released" : "bg-developing text-pureBlack"}`}
            >
              {game.status}
            </span>
          </div>
          <Button
<<<<<<< Updated upstream
            ref={closeButtonRef}
=======
>>>>>>> Stashed changes
            variant="ghost"
            aria-label="Fechar detalhes"
            className="text-2xl"
            onClick={onClose}
<<<<<<< Updated upstream
=======
            autoFocus
>>>>>>> Stashed changes
          >
            ×
          </Button>
        </div>
<<<<<<< Updated upstream
        <h2 id="home-game-title" className="sr-only">
          {game.name}
        </h2>
=======
>>>>>>> Stashed changes
        <div className="my-5 flex items-center justify-center gap-3 rounded-[20px] bg-space p-5">
          <img
            src={game.classification?.icone?.replace("/imagens/", "/images/")}
            alt={game.classification?.texto}
            className="h-10 w-10"
          />
          <span>{game.classification?.texto}</span>
        </div>
<<<<<<< Updated upstream
        <h3 className="mb-3 text-2xl">{game.subtitle}</h3>
        <div className="space-y-4">
          {game.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h4 className="mt-5 text-xl">Informações do jogo</h4>
        <ul className="list-disc pl-6">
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
        <small className="mt-4 block text-muted">{game.observation}</small>
=======
        <GameDescription game={game} titleId="home-game-title" />
>>>>>>> Stashed changes
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Fechar
          </Button>
          <Button href="/contato" variant="primary">
            Perguntar sobre o jogo
          </Button>
        </div>
      </div>
    </div>
  );
}
