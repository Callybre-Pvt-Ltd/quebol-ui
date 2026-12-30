export function customerPath(
  slug: string,
  path: string,
  table?: string | null,
  room?: string | null,
) {
  const base = `/r/${slug}${path}`
  if (room) return `${base}?room=${encodeURIComponent(room)}`
  if (table) return `${base}?table=${encodeURIComponent(table)}`
  return base
}
