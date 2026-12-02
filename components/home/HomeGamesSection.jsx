import GameCardGrid from "./GameCardGrid";
import GameDetailsModal from "./GameDetailsModal";

export default function HomeGamesSection({
  games,
  loading,
  error,
  selectedGame,
  closeButtonRef,
  onOpen,
  onClose,
}) {
  return (
    <>
      <section className="mx-auto max-w-[1300px] px-5 py-[65px] text-center">
        <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
          Nossos Jogos
        </h2>
        <p className="mb-8">Conheça alguns dos nossos principais jogos.</p>
        {loading && <p role="status">Carregando jogos...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && <GameCardGrid games={games} onOpen={onOpen} />}
      </section>
      {selectedGame && (
        <GameDetailsModal
          game={selectedGame}
          closeButtonRef={closeButtonRef}
          onClose={onClose}
        />
      )}
    </>
  );
}
