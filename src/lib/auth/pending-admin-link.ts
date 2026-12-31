const KEY = 'quebol.adminLink'

/**
 * A console page opened from outside, such as a Slack alert, by somebody signed out.
 *
 * Read without being used up, and cleared only on arrival: signing in passes
 * through several redirects, Google's included, and any one of them could
 * otherwise spend it on the way. Session storage, so it ends with the tab.
 */
export const pendingAdminLink = {
  park(path: string): void {
    if (path.startsWith('/dashboard/admin/')) sessionStorage.setItem(KEY, path)
  },
  path: (): string | null => sessionStorage.getItem(KEY),
  clear: (): void => sessionStorage.removeItem(KEY),
}
