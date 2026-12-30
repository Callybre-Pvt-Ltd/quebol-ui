import type { DishForm, SizeRow } from '@/utils/menu/dish-form'
import { newSize } from '@/utils/menu/dish-form'
import { FULL_NAME, HALF_NAME } from '@/utils/menu/portion'
import { parsePrice } from '@/utils/menu/price'

type Change = (patch: Partial<Pick<DishForm, 'sizes' | 'defaultSize' | 'price'>>) => void

/** Moving between one price and several carries what was typed across. */
export function sizeEdits(sizes: SizeRow[], price: string, onChange: Change) {
  return {
    /** These two names are what the guest menu shows as a half and full switch. */
    addHalfFull: () => onChange({ sizes: [newSize(HALF_NAME, price), newSize(FULL_NAME)] }),
    add: () => onChange({ sizes: [...sizes, newSize('', sizes.length === 0 ? price : '')] }),
    patch: (key: string, change: Partial<SizeRow>) =>
      onChange({ sizes: sizes.map((size) => (size.key === key ? { ...size, ...change } : size)) }),
    remove: (key: string) => {
      const next = sizes.filter((size) => size.key !== key)
      const removed = sizes.find((size) => size.key === key)
      onChange({
        sizes: next,
        ...(next.length === 0 ? { price: removed?.price ?? '', defaultSize: '' } : {}),
      })
    },
    first: (defaultSize: string) => {
      if (sizes.some((size) => size.key === defaultSize)) return defaultSize
      const cheapest = [...sizes].sort(
        (a, b) => (parsePrice(a.price) ?? Infinity) - (parsePrice(b.price) ?? Infinity),
      )[0]
      return cheapest?.key ?? ''
    },
  }
}
