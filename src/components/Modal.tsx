import { useEffect } from 'react'
import type { ReactNode } from 'react'

interface ModalProps {
  title: string
  eyebrow?: string
  onClose: () => void
  children: ReactNode
}

export default function Modal({ title, eyebrow, onClose, children }: ModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-ink-dark/50 px-4 py-8 backdrop-blur-[2px] animate-fade-in sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-lg animate-slide-up rounded-sm2 border border-line bg-paper-raised shadow-pop"
      >
        <div className="flex items-start justify-between border-b border-line px-6 py-5">
          <div>
            {eyebrow && (
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                {eyebrow}
              </p>
            )}
            <h2 id="modal-title" className="font-display text-2xl text-ink">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-sm2 p-1.5 text-muted transition hover:bg-paper hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </div>
  )
}
