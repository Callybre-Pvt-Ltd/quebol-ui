/**
 * Hands the payee and amount to the diner's own UPI app.
 *
 * No gateway, no card data, nothing sensitive on our servers: payment details
 * never touch this codebase.
 */
export function openUpiApp(params: {
  vpa: string
  payeeName: string | null
  amount: number
  note: string
}): void {
  const query = new URLSearchParams({
    pa: params.vpa,
    pn: params.payeeName || params.vpa,
    am: params.amount.toFixed(2),
    cu: 'INR',
    tn: params.note,
  })
  window.location.href = `upi://pay?${query.toString()}`
}
