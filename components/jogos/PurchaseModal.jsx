import Button from "../shared/Button";

export default function PurchaseModal({
  game,
  finalPrice,
  formatPrice,
<<<<<<< Updated upstream
  cancelButtonRef,
=======
>>>>>>> Stashed changes
  onClose,
}) {
  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-modalOverlay p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="purchase-title"
        aria-describedby="purchase-description"
        className="w-full max-w-lg rounded-2xl border border-whiteBorder20 bg-modal p-7 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-5">
          <h2 id="purchase-title" className="text-2xl">
            Confirmar compra
          </h2>
          <Button
            variant="ghost"
            type="button"
            aria-label="Fechar confirmação"
            onClick={onClose}
            className="text-2xl text-ink"
          >
            ×
          </Button>
        </div>
        <p id="purchase-description" className="my-6">
          Você tem certeza de que quer comprar{" "}
          <strong className="text-ink">{game.name}</strong> por{" "}
          <strong className="text-ink">{formatPrice(finalPrice)}</strong>? Esta
          compra é demonstrativa.
        </p>
        <div className="flex flex-wrap justify-end gap-3">
<<<<<<< Updated upstream
          <Button ref={cancelButtonRef} variant="secondary" onClick={onClose}>
=======
          <Button autoFocus variant="secondary" onClick={onClose}>
>>>>>>> Stashed changes
            Não
          </Button>
          <Button href={`/agradecimento?id=${game.slug}`} variant="primary">
            Sim, comprar
          </Button>
        </div>
      </div>
    </div>
  );
}
