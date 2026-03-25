import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

interface ToastContextValue {
  toast: (opts: Omit<Toast, 'id'>) => void
  success: (title: string, message?: string) => void
  error: (title: string, message?: string) => void
  warning: (title: string, message?: string) => void
  info: (title: string, message?: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />,
  error:   <XCircle    className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />,
  warning: <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />,
  info:    <Info       className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />,
}

const styles: Record<ToastType, string> = {
  success: 'border-l-4 border-green-500 bg-white',
  error:   'border-l-4 border-red-500 bg-white',
  warning: 'border-l-4 border-amber-400 bg-white',
  info:    'border-l-4 border-blue-500 bg-white',
}

const progressColors: Record<ToastType, string> = {
  success: 'bg-green-500',
  error:   'bg-red-500',
  warning: 'bg-amber-400',
  info:    'bg-blue-500',
}

function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast
  onRemove: (id: string) => void
}) {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const duration = toast.duration ?? 4000
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const dismiss = useCallback(() => {
    setLeaving(true)
    setTimeout(() => onRemove(toast.id), 320)
  }, [onRemove, toast.id])

  useEffect(() => {
    // Trigger enter animation
    const enterTimer = setTimeout(() => setVisible(true), 10)
    timerRef.current = setTimeout(dismiss, duration)
    return () => {
      clearTimeout(enterTimer)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [dismiss, duration])

  return (
    <div
      role="alert"
      className={`
        relative w-full max-w-sm rounded-xl shadow-xl overflow-hidden
        ${styles[toast.type]}
        transition-all duration-300 ease-out
        ${visible && !leaving
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-full'}
      `}
    >
      <div className="flex items-start gap-3 px-4 py-3.5">
        {icons[toast.type]}
        <div className="flex-1 min-w-0 pr-2">
          <p className="text-sm font-semibold text-gray-900 leading-tight">{toast.title}</p>
          {toast.message && (
            <p className="text-xs text-gray-500 mt-0.5 leading-snug">{toast.message}</p>
          )}
        </div>
        <button
          onClick={dismiss}
          className="shrink-0 -mt-0.5 p-0.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-100">
        <div
          className={`h-full ${progressColors[toast.type]} transition-all ease-linear`}
          style={{
            width: visible && !leaving ? '0%' : '100%',
            transitionDuration: visible && !leaving ? `${duration}ms` : '0ms',
          }}
        />
      </div>
    </div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const add = useCallback((opts: Omit<Toast, 'id'>) => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((prev) => [...prev.slice(-4), { ...opts, id }])
  }, [])

  const ctx: ToastContextValue = {
    toast: add,
    success: (title, message) => add({ type: 'success', title, message }),
    error:   (title, message) => add({ type: 'error',   title, message }),
    warning: (title, message) => add({ type: 'warning', title, message }),
    info:    (title, message) => add({ type: 'info',    title, message }),
  }

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      {/* Top-right portal */}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 z-[9999] flex flex-col gap-2.5 w-full max-w-sm pointer-events-none"
      >
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onRemove={remove} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
