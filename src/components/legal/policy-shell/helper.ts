import { useSiteCta } from '@/hooks/landing/use-site-cta/helper'
import { usePageHead } from '@/hooks/landing/use-page-head/helper'

/** The date these policies were last revised. Shown, not guessed at. */
export const POLICY_UPDATED = '16 September 2026'

/** Where a data question actually reaches a person. */
export const PRIVACY_CONTACT = 'hello@quebol.com'

export function usePolicyShell({ title, intro, path }: { title: string; intro: string; path: string }) {
  usePageHead({ title: `${title} | Quebol`, description: intro, path })
  return useSiteCta()
}
