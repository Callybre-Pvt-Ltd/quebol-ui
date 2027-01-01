import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import type { LibraryPhoto } from '@/constants/dish-photos'
import { queryKeys } from '@/lib/query/keys'

const NO_PHOTOS: LibraryPhoto[] = []

export function usePhotoCredits() {
  const library = useQuery({
    queryKey: queryKeys.photoLibrary,
    queryFn: async () => (await import('@/constants/dish-photos')).DISH_PHOTOS,
    staleTime: Infinity,
  })
  const photos = library.data ?? NO_PHOTOS

  // The list arrives after the page, so the browser could not find the linked photo itself.
  useEffect(() => {
    if (photos.length > 0) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [photos])

  return photos
}
