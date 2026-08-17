import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { CheckCircle, X, XCircle } from 'lucide-react'

const ToastContext = createContext(null)
const VISIBLE_MS = 5000
const EXIT_MS = 320

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const drop = useCallback((id) => {
    setToasts((prev) => prev.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)))
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, EXIT_MS)
  }, [])

  const dismiss = useCallback(
    (id) => {
      const timer = timers.current.get(id)
      if (timer) {
        window.clearTimeout(timer)
        timers.current.delete(id)
      }
      drop(id)
    },
    [drop]
  )

  const notify = useCallback(
    (type, title, text) => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
      setToasts((prev) => [...prev, { id, type, title, text, leaving: false }])
      timers.current.set(
        id,
        window.setTimeout(() => {
          timers.current.delete(id)
          drop(id)
        }, VISIBLE_MS)
      )
    },
    [drop]
  )

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={toast.leaving ? 'toast leaving' : 'toast'}>
            {toast.type === 'error' ? (
              <XCircle size={18} className="err" />
            ) : (
              <CheckCircle size={18} className="ok" />
            )}
            <div>
              <div className="toast-title">{toast.title}</div>
              <div className="toast-text">{toast.text}</div>
            </div>
            <button type="button" className="toast-close" onClick={() => dismiss(toast.id)} aria-label="close">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
