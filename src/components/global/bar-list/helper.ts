export function shareOfMax(value: number, items: ReadonlyArray<{ value: number }>): number {
  const max = Math.max(0, ...items.map((item) => item.value))
  return max === 0 ? 0 : value / max
}
