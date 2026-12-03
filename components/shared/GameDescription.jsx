export default function GameDescription({ game, titleId }) {
  return (
    <div>
      {titleId ? (
        <h2 id={titleId} className="sr-only">
          {game.name}
        </h2>
      ) : null}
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
    </div>
  );
}
