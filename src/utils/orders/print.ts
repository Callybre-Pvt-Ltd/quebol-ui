import i18n from '@/i18n'
import type { Order } from '@/types/order'
import type { PublicRestaurant, Restaurant } from '@/types/restaurant'
import { formatDate, formatMoney, formatTime } from '@/utils/format'

type Venue = PublicRestaurant | Restaurant

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

/** Guests type their own name and notes, so nothing reaches the printed page as markup. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ENTITIES[char])
}

const PAPER_CSS = `
  @page { size: 80mm auto; margin: 0; }
  body { width: 76mm; margin: 0 auto; padding: 10px 6px 20px; font: 12px/1.4 Poppins, sans-serif; color: black; }
  h1 { margin: 0; font-size: 16px; text-align: center; }
  p { margin: 2px 0; }
  .center { text-align: center; }
  .big { font-size: 20px; font-weight: 700; }
  hr { border: 0; border-top: 1px dashed black; margin: 8px 0; }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 3px 0; vertical-align: top; }
  td:last-child { text-align: right; white-space: nowrap; padding-left: 8px; }
  .sub { font-size: 11px; }
  .note { font-weight: 700; }
  .total td { font-size: 15px; font-weight: 700; }
`

function page(title: string, body: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${PAPER_CSS}</style></head><body>${body}</body></html>`
}

const t = (key: string, options?: Record<string, unknown>) => i18n.t(key, { ns: 'orders', ...options })

export function orderPlace(
  order: Pick<Order, 'tableNumber' | 'roomNumber'> & Partial<Pick<Order, 'orderType'>>,
): string {
  if (order.orderType === 'PARCEL') return t('place.parcel')
  if (order.roomNumber) return t('place.room', { number: order.roomNumber })
  if (order.tableNumber) return t('place.table', { number: order.tableNumber })
  return t('place.counter')
}

function extras(item: Order['items'][number]): string[] {
  return [item.variantSnapshot?.name, ...(item.addonSnapshot ?? []).map((addon) => addon.name)].filter(
    (name): name is string => Boolean(name),
  )
}

export function receiptHtml(order: Order, venue: Venue): string {
  const money = (value: number) => escapeHtml(formatMoney(value, venue.currency))
  const line = (label: string, value: string, css = '') =>
    `<tr class="${css}"><td>${escapeHtml(label)}</td><td>${value}</td></tr>`
  const items = order.items
    .map((item) => {
      const detail = extras(item)
      return `<tr><td>${item.quantity} × ${escapeHtml(item.nameSnapshot)}${
        detail.length ? `<div class="sub">${escapeHtml(detail.join(', '))}</div>` : ''
      }</td><td>${money(item.subtotal)}</td></tr>`
    })
    .join('')
  return page(
    `${venue.name} #${order.orderNumber}`,
    `<h1>${escapeHtml(venue.name)}</h1>
     ${venue.address ? `<p class="center sub">${escapeHtml(venue.address)}</p>` : ''}
     ${venue.phone ? `<p class="center sub">${escapeHtml(venue.phone)}</p>` : ''}
     <hr>
     <p>${escapeHtml(t('print.order', { number: order.orderNumber }))} · ${escapeHtml(orderPlace(order))}</p>
     <p>${escapeHtml(`${formatDate(order.createdAt)}, ${formatTime(order.createdAt)}`)}</p>
     ${order.customer?.name ? `<p>${escapeHtml(order.customer.name)}</p>` : ''}
     <hr><table>${items}</table><hr>
     <table>
       ${line(t('bill.subtotal'), money(order.subtotal))}
       ${order.discount > 0 ? line(t('bill.discount'), `−${money(order.discount)}`) : ''}
       ${order.serviceCharge > 0 ? line(t('bill.serviceCharge'), money(order.serviceCharge)) : ''}
       ${order.tax > 0 ? line(venue.taxLabel || t('bill.tax'), money(order.tax)) : ''}
       ${line(t('bill.total'), money(order.total), 'total')}
     </table><hr>
     <p class="center">${escapeHtml(t('print.thanks'))}</p>`,
  )
}

/** For the kitchen: what to cook and for whom, in large type, with no prices. */
export function kitchenTicketHtml(order: Order, venue: Venue): string {
  const items = order.items
    .map((item) => {
      const detail = extras(item)
      return `<p><strong>${item.quantity} × ${escapeHtml(item.nameSnapshot)}</strong></p>
        ${detail.length ? `<p class="sub">${escapeHtml(detail.join(', '))}</p>` : ''}
        ${item.notes ? `<p class="note">${escapeHtml(item.notes)}</p>` : ''}`
    })
    .join('<hr>')
  return page(
    `${venue.name} #${order.orderNumber}`,
    `<p class="center big">#${order.orderNumber}</p>
     <p class="center big">${escapeHtml(orderPlace(order))}</p>
     <p class="center">${escapeHtml(formatTime(order.createdAt))}</p>
     <hr>${items}
     ${order.notes ? `<hr><p class="note">${escapeHtml(order.notes)}</p>` : ''}`,
  )
}

/** Prints a document of its own, so the page behind it never ends up on the paper. */
export function printHtml(html: string): void {
  const frame = document.createElement('iframe')
  frame.setAttribute('aria-hidden', 'true')
  frame.setAttribute('sandbox', 'allow-same-origin allow-modals')
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden'
  frame.srcdoc = html
  frame.onload = () => {
    const view = frame.contentWindow
    if (!view) return
    view.addEventListener('afterprint', () => frame.remove())
    view.focus()
    view.print()
    // Some mobile browsers never report the end of printing.
    window.setTimeout(() => frame.remove(), 60_000)
  }
  document.body.append(frame)
}
