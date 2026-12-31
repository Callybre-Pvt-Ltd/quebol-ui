const KEY = 'quebol.sidebarCollapsed'

const listeners = new Set<() => void>()
let collapsed = localStorage.getItem(KEY) === '1'

export const sidebarStore = {
  getSnapshot: () => collapsed,
  toggle() {
    collapsed = !collapsed
    localStorage.setItem(KEY, collapsed ? '1' : '0')
    listeners.forEach((listener) => listener())
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
