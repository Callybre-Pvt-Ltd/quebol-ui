/**
 * The proof that somebody is actually standing at the table.
 *
 * A printed QR is static, so the token it carries cannot rotate per scan. What
 * makes it worth anything is where it is *not* kept:
 *
 * - never in localStorage, so it cannot outlive the visit;
 * - never left in the address bar, so the URL the browser files in history is a
 *   plain menu link with nothing in it that can open a session;
 * - consumed the moment a session is opened, so one scan is one check-in.
 *
 * sessionStorage rather than a module variable only so that reloading the page
 * between the scan and typing your name does not send you back to the sticker.
 * It is scoped to the tab and dies with it.
 */
const key = (slug: string) => `quebol.scan.${slug}`

export const scanTokenStore = {
  set(slug: string, token: string) {
    try {
      sessionStorage.setItem(key(slug), token)
    } catch {
      // Private mode with storage blocked: the visit still works, it just cannot
      // survive a reload before check-in.
    }
  },
  get(slug: string): string | null {
    try {
      return sessionStorage.getItem(key(slug))
    } catch {
      return null
    }
  },
  consume(slug: string) {
    try {
      sessionStorage.removeItem(key(slug))
    } catch {
      // Nothing to clean up if it was never stored.
    }
  },
}
