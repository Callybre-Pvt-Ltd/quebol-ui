/** Same rule as the API: an Indian mobile, however it was typed. */
export function isIndianMobile(raw: string): boolean {
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(raw.replace(/[\s()-]/g, ''))
}
