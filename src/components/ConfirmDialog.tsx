interface ConfirmDialogProps {
  name: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ name, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-dark/50 px-4 backdrop-blur-[2px] animate-fade-in"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel()
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-sm animate-slide-up rounded-sm2 border border-line bg-paper-raised p-6 shadow-pop"
      >
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brick-soft">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 6v4M9 12.2v.01M2.5 15h13a1 1 0 0 0 .87-1.5L9.87 2.5a1 1 0 0 0-1.74 0L1.63 13.5A1 1 0 0 0 2.5 15Z"
              stroke="#A23E2E"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 id="confirm-title" className="font-display text-xl text-ink">
          Remove {name}?
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          This deletes their record from the roster. This can’t be undone.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm2 px-4 py-2.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-sm2 bg-brick px-5 py-2.5 text-sm font-medium text-paper-raised shadow-card transition hover:bg-brick/90 active:scale-[0.98]"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
