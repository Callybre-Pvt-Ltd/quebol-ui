import { useEffect } from 'react'

import { SITE_ORIGIN } from '@/constants/site'

interface PageHead {
  title: string
  description: string
  /** Path only. The canonical link always points at the public site. */
  path: string
}

/**
 * Title, description and canonical link for a public page.
 *
 * index.html is served for every address, so it cannot carry a canonical link:
 * each guest menu would tell search engines it was a copy of the home page.
 */
export function usePageHead({ title, description, path }: PageHead) {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previous = { title: document.title, description: meta?.content ?? '' }
    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = `${SITE_ORIGIN}${path}`

    document.title = title
    if (meta) meta.content = description
    document.head.append(canonical)

    return () => {
      document.title = previous.title
      if (meta) meta.content = previous.description
      canonical.remove()
    }
  }, [title, description, path])
}
