interface Row {
  id: string
}

/** ``rows`` with ``saved`` merged over the one it replaces, or added at the end. */
export function withRow<T extends Row>(rows: readonly T[] | undefined, saved: T): T[] {
  const list = rows ?? []
  return list.some((row) => row.id === saved.id)
    ? list.map((row) => (row.id === saved.id ? { ...row, ...saved } : row))
    : [...list, saved]
}

export function withoutRow<T extends Row>(rows: readonly T[] | undefined, id: string): T[] {
  return (rows ?? []).filter((row) => row.id !== id)
}
