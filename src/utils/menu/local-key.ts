let next = 1

/** Names a row that has no id from the server yet. Unique for the life of the tab. */
export function localKey(prefix: string): string {
  const key = `${prefix}-${Date.now().toString(36)}-${next}`
  next += 1
  return key
}
