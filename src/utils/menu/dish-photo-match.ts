import { FILLER, INGREDIENTS, KINDS, MEATS, SPELLING } from '@/constants/dish-words'
import type { LibraryPhoto } from '@/types/dish-photo'
import type { MenuItem } from '@/types/menu'

export interface PhotoSuggestion {
  photo: LibraryPhoto
  /** The photo is filed under this dish. Otherwise it is only the nearest one there is. */
  sure: boolean
}

interface IndexedName {
  photo: LibraryPhoto
  words: string[]
  /** Every meat the photo is filed under, in any of its names. */
  meats: string[]
}

export interface PhotoIndex {
  names: IndexedName[]
  vocabulary: Set<string>
}

/** Below this, the nearest photo has too little in common with the dish to offer. */
const LEAST_ALIKE = 0.4
const MOST_SUGGESTIONS = 6

const words = (name: string) => [
  ...new Set(
    name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\([^)]*\)/g, ' ')
      .split(/[^a-z0-9]+/)
      .filter(Boolean)
      .map((word) => SPELLING.get(word) ?? (word.length > 3 ? word.replace(/s$/, '') : word))
      .map((word) => SPELLING.get(word) ?? word),
  ),
]

export function indexPhotos(library: LibraryPhoto[]): PhotoIndex {
  const names = library.flatMap((photo) => {
    const filed = photo.names.map(words)
    const meats = filed.flat().filter((word) => MEATS.has(word))
    return filed.map((name) => ({ photo, words: name, meats }))
  })
  return { names, vocabulary: new Set(names.flatMap((name) => name.words)) }
}

/** How many letters must change to turn one word into the other. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i]
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    row = next
  }
  return row[b.length]
}

/** A misspelt word as the library spells it, or unchanged when nothing is near enough. */
function corrected(word: string, vocabulary: Set<string>): string {
  if (word.length < 5 || vocabulary.has(word) || KINDS.has(word) || MEATS.has(word)) return word
  const allowed = word.length > 7 ? 2 : 1
  let best = word
  let fewest = allowed + 1
  for (const known of vocabulary) {
    if (known[0] !== word[0] || Math.abs(known.length - word.length) > allowed) continue
    const changes = distance(word, known)
    if (changes < fewest) {
      best = known
      fewest = changes
    }
  }
  return best
}

const isDefining = (word: string) => KINDS.has(word) || INGREDIENTS.has(word) || MEATS.has(word)

const weight = (word: string) => {
  if (FILLER.has(word)) return 0.25
  return isDefining(word) ? 2 : 3
}
const total = (list: string[]) => list.reduce((sum, word) => sum + weight(word), 0)

/**
 * Photos for a dish, best first. A meat photo is never offered for a veg dish, nor
 * one meat for another. "Paneer tikka pizza" is a pizza, so paneer tikka is not sure.
 */
export function suggestPhotos(
  dish: Pick<MenuItem, 'name' | 'isVegetarian'>,
  { names, vocabulary }: PhotoIndex,
): PhotoSuggestion[] {
  const named = words(dish.name).map((word) => corrected(word, vocabulary))
  const meats = named.filter((word) => MEATS.has(word))
  const allKinds = named.filter((word) => KINDS.has(word))
  // "Fried rice" is a rice, not a fry.
  const kinds = allKinds.length > 1 ? allKinds.filter((word) => word !== 'fry') : allKinds
  const defining = named.filter(isDefining)
  const best = new Map<string, PhotoSuggestion & { score: number }>()

  for (const { photo, words: wanted, meats: shownMeats } of names) {
    if (dish.isVegetarian ? !photo.veg : photo.veg && meats.length > 0) continue
    if (wanted.some((word) => MEATS.has(word) && !meats.includes(word))) continue
    const otherMeat = shownMeats.length > 0 && !shownMeats.some((word) => meats.includes(word))
    if (meats.length > 0 && otherMeat) continue
    const shared = wanted.filter((word) => named.includes(word))
    if (shared.length === 0) continue

    const sure =
      shared.length === wanted.length && defining.every((word) => wanted.includes(word))
    const common = total(shared)
    const score = common / (total(named) + total(wanted) - common) + (sure ? 1 : 0)
    const sameKind = kinds.length === 0
      ? !wanted.some((word) => KINDS.has(word))
      : kinds.some((word) => wanted.includes(word))
    if (!sure && (score < LEAST_ALIKE || !sameKind)) continue
    if (score > (best.get(photo.id)?.score ?? 0)) best.set(photo.id, { photo, sure, score })
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, MOST_SUGGESTIONS)
}

/** Where the web app serves a library photo from. The server stores the same path. */
export const libraryPhotoUrl = (id: string) => `/dishes/${id}.webp`

/** The library id behind a dish's photo, or null when the venue uploaded its own. */
export const libraryPhotoId = (imageUrl: string | null) =>
  imageUrl?.match(/^\/dishes\/([a-z0-9-]+)\.webp$/)?.[1] ?? null
