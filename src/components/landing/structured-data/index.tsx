import { useStructuredData } from './helper'

/** What the page says, in the form search engines read. */
export function StructuredData() {
  const json = useStructuredData()
  return <script type="application/ld+json">{json}</script>
}
