import { escapeHtml } from '@/utils/orders/print'

export interface PrintableCode {
  label: string
  imageDataUrl: string
  caption: string
}

const SHEET_CSS = `
  @page { size: A4; margin: 12mm; }
  body { margin: 0; font-family: Poppins, sans-serif; color: black; }
  main { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
  section { break-inside: avoid; display: grid; justify-items: center; gap: 3mm; padding: 8mm 6mm; border: 1px dashed gray; text-align: center; }
  h1 { margin: 0; font-size: 14pt; }
  h2 { margin: 0; font-size: 20pt; }
  img { width: 58mm; height: 58mm; }
  p { margin: 0; font-size: 10pt; }
`

/** Cut-out cards, four to an A4 page. */
export function codeSheetHtml(venueName: string, codes: ReadonlyArray<PrintableCode>): string {
  const cards = codes
    .map(
      (code) => `<section>
        <h1>${escapeHtml(venueName)}</h1>
        <img src="${escapeHtml(code.imageDataUrl)}" alt="">
        <h2>${escapeHtml(code.label)}</h2>
        <p>${escapeHtml(code.caption)}</p>
      </section>`,
    )
    .join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(venueName)}</title><style>${SHEET_CSS}</style></head><body><main>${cards}</main></body></html>`
}
