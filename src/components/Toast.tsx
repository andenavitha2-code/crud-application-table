import type { ToastMessage } from '../types'

interface ToastStackProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

export default function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2.5">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex animate-toast-in items-start gap-3 rounded-sm2 border px-4 py-3 shadow-pop ${
            toast.type === 'success'
              ? 'border-pine/30 bg-ink text-paper-raised'
              : 'border-brick/30 bg-brick text-paper-raised'
          }`}
        >
          <span className="mt-0.5">
            {toast.type === 'success' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.5 8.5l3 3 6-7"
                  stroke="#E8DCC3"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 5v4M8 11.2v.01" stroke="#F1E0DB" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="8" cy="8" r="6.3" stroke="#F1E0DB" strokeWidth="1.3" />
              </svg>
            )}
          </span>
          <p className="flex-1 text-sm">{toast.text}</p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="text-paper-raised/70 transition hover:text-paper-raised"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}
