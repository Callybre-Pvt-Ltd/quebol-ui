import type { LibraryPhoto } from '@/constants/dish-photos'
import type { MenuItem } from '@/types/menu'

/** The ways menus spell the same word. */
const SPELLINGS: Record<string, string> = {
  paner: 'paneer', panner: 'paneer', panir: 'paneer', chiken: 'chicken', chikan: 'chicken',
  chilly: 'chilli', chili: 'chilli', chille: 'chilli', makhni: 'makhani', makhanwala: 'makhani',
  makhanwali: 'makhani', daal: 'dal', dhal: 'dal', kabab: 'kebab', biriyani: 'biryani',
  briyani: 'biryani', biriani: 'biryani', manchuri: 'manchurian', kadhai: 'kadai', karahi: 'kadai',
  kadahi: 'kadai', chowmin: 'chowmein', parantha: 'paratha', pulav: 'pulao', pulaw: 'pulao',
  pilaf: 'pulao', roomali: 'rumali', jamoon: 'jamun', sandwhich: 'sandwich', vegetable: 'veg',
  vegetarian: 'veg', mutter: 'matar', mattar: 'matar', gobhi: 'gobi', laccha: 'lachha',
  tadaka: 'tadka', taka: 'tadka', zeera: 'jeera', omelet: 'omelette', chaat: 'chat', bhaaji: 'bhaji',
  prawns: 'prawn', shrimp: 'prawn', anda: 'egg', murgh: 'chicken', murg: 'chicken', sambhar: 'sambar',
}

/**
 * Words that decide what is on the plate. A photo only fits when it was filed
 * under the same one, so "Paneer tikka pizza" never gets a picture of paneer tikka.
 */
const DEFINING = new Set(
  (
    'pizza burger sandwich roll wrap frankie biryani pulao rice noodle chowmein pasta soup salad ' +
    'paratha naan kulcha roti dosa uttapam idli vada shake milkshake lassi juice tea chai coffee ' +
    'cake cheesecake cream kebab tikka momo taco pakora manchurian curry samosa raita halwa papad ' +
    'chicken mutton lamb fish prawn egg keema beef pork paneer mushroom corn mango chocolate ' +
    'strawberry butterscotch pista kofta toast mojito soda thali combo platter'
  ).split(' '),
)

const words = (name: string) =>
  name
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((word) => SPELLINGS[word] ?? (word.length > 3 ? word.replace(/s$/, '') : word))

const MEAT = new Set(['chicken', 'mutton', 'lamb', 'fish', 'prawn', 'egg', 'keema', 'beef', 'pork'])

/** The library photo that shows this dish, or null when none safely does. */
export function matchPhoto(
  dish: Pick<MenuItem, 'name' | 'isVegetarian'>,
  library: LibraryPhoto[],
): LibraryPhoto | null {
  const named = words(dish.name)
  const defining = named.filter((word) => DEFINING.has(word))
  let best: LibraryPhoto | null = null
  let bestLength = 0

  for (const photo of library) {
    if (dish.isVegetarian ? !photo.veg : photo.veg && named.some((word) => MEAT.has(word))) continue
    for (const name of photo.names) {
      const wanted = words(name)
      if (wanted.length <= bestLength) continue
      if (!wanted.every((word) => named.includes(word))) continue
      if (!defining.every((word) => wanted.includes(word))) continue
      best = photo
      bestLength = wanted.length
    }
  }
  return best
}

/** Where the web app serves a library photo from. The server stores the same path. */
export const libraryPhotoUrl = (id: string) => `/dishes/${id}.webp`

/** The library id behind a dish's photo, or null when the venue uploaded its own. */
export const libraryPhotoId = (imageUrl: string | null) =>
  imageUrl?.match(/^\/dishes\/([a-z0-9-]+)\.webp$/)?.[1] ?? null
