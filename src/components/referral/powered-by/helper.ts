import { referralLink } from '@/utils/referral/ref-store'

/** Where "Powered by Quebol" leads: the landing page, crediting this venue. */
export function poweredByHref(referralCode: string | null | undefined): string {
  return referralCode ? referralLink(referralCode) : `${window.location.origin}/`
}
