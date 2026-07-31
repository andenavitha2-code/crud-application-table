import { useCallback, useRef, useState } from 'react'
import type { ToastMessage } from '../types'

export function useToasts() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const counter = useRef(0)

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback(
    (type: ToastMessage['type'], text: string) => {
      counter.current += 1
      const id = `toast-${counter.current}`
      setToasts((prev) => [...prev, { id, type, text }])
      window.setTimeout(() => dismiss(id), 3200)
    },
    [dismiss],
  )

  return { toasts, notify, dismiss }
}
