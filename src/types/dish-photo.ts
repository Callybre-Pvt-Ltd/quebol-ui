/** A photo of a dish, free to reuse with credit. Files live in `public/dishes`. */
export interface LibraryPhoto {
  id: string
  veg: boolean
  /** Menu names this photo may stand in for. */
  names: string[]
  title: string
  artist: string
  licence: string
  licenceUrl: string | null
  source: string
}
