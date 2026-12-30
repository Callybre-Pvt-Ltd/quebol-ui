export type ToastTone = 'success' | 'danger' | 'info'

export interface Toast {
  id: number
  tone: ToastTone
  message: string
  action?: { label: string; run: () => void }
}

const LIFETIME_MS = 4500
const MAX_VISIBLE = 3

let items: Toast[] = []
let nextId = 1
const listeners = new Set<() => void>()

function publish(next: Toast[]) {
  items = next
  listeners.forEach((listener) => listener())
}

function push(tone: ToastTone, message: string, action?: Toast['action']) {
  const id = nextId++
  publish([...items, { id, tone, message, action }].slice(-MAX_VISIBLE))
  window.setTimeout(() => toast.dismiss(id), action ? LIFETIME_MS * 2 : LIFETIME_MS)
}

/** Brief confirmation that something finished. Errors a person must fix belong next to the field. */
export const toast = {
  success: (message: string, action?: Toast['action']) => push('success', message, action),
  error: (message: string, action?: Toast['action']) => push('danger', message, action),
  info: (message: string, action?: Toast['action']) => push('info', message, action),
  dismiss: (id: number) => publish(items.filter((item) => item.id !== id)),
  getSnapshot: () => items,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
