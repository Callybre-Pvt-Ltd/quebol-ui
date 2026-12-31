const listeners = new Set<() => void>()
let detail: string | null = null

/** What the open page is showing, for the last step of the top bar breadcrumb. */
export const crumbStore = {
  getSnapshot: () => detail,
  set(next: string | null) {
    detail = next
    listeners.forEach((listener) => listener())
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
