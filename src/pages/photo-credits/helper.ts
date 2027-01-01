import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { loadPhotoLibrary } from '@/lib/photo-library'
import { queryKeys } from '@/lib/query/keys'
import type { LibraryPhoto } from '@/types/dish-photo'

const NO_PHOTOS: LibraryPhoto[] = []

export function usePhotoCredits() {
  const library = useQuery({
    queryKey: queryKeys.photoLibrary,
    queryFn: loadPhotoLibrary,
    staleTime: Infinity,
  })
  const photos = library.data ?? NO_PHOTOS

  // The list arrives after the page, so the browser could not find the linked photo itself.
  useEffect(() => {
    if (photos.length > 0) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [photos])

  return photos
}
