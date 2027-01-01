import type { LibraryPhoto } from '@/types/dish-photo'

/** Every library photo. Fetched on demand: only the picker and the credits page need it. */
export async function loadPhotoLibrary(): Promise<LibraryPhoto[]> {
  const { default: photos } = await import('@/constants/dish-photos.json')
  return photos
}
