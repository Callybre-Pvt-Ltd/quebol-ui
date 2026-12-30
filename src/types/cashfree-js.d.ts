/** The package ships no types. These cover the one call this app makes. */
declare module '@cashfreepayments/cashfree-js' {
  export interface CheckoutOptions {
    paymentSessionId: string
    redirectTarget: '_self' | '_blank' | '_top' | '_modal'
  }

  export interface CheckoutResult {
    error?: { message?: string }
    redirect?: boolean
    paymentDetails?: { paymentMessage?: string }
  }

  export interface Cashfree {
    checkout(options: CheckoutOptions): Promise<CheckoutResult>
  }

  export function load(options: { mode: 'sandbox' | 'production' }): Promise<Cashfree | null>
}
