import type { CashfreeEnvironment } from '@/types/payment'

/** Cashfree's own script did not arrive — blocked, offline, or down. */
export class CheckoutUnavailableError extends Error {}

/**
 * Open Cashfree's payment window over the page.
 *
 * Settles when the window closes, and deliberately returns nothing: whatever the
 * browser says happened in there is not evidence of a payment. The caller asks
 * the API, and the API asks Cashfree.
 *
 * Imported on demand because the package fetches Cashfree's script as soon as it
 * is evaluated, and only somebody who pressed "Pay" should be loading that.
 */
export async function openCheckout(
  paymentSessionId: string,
  mode: CashfreeEnvironment,
): Promise<void> {
  let cashfree
  try {
    const { load } = await import('@cashfreepayments/cashfree-js')
    cashfree = await load({ mode })
  } catch (error) {
    throw new CheckoutUnavailableError('Cashfree checkout did not load', { cause: error })
  }
  if (!cashfree) throw new CheckoutUnavailableError('Cashfree checkout did not load')
  await cashfree.checkout({ paymentSessionId, redirectTarget: '_modal' })
}
