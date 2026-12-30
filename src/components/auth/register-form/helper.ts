/** Codes by email only work with Gmail for now, so other addresses are stopped here. */
export function isGmail(value: string): boolean {
  const email = value.toLowerCase()
  return email.endsWith('@gmail.com') || email.endsWith('@googlemail.com')
}
