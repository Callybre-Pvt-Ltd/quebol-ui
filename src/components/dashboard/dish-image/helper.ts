import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'

/** Matches the server's ceiling, so an oversized file is refused before any upload. */
const MAX_DISH_BYTES = 4 * 1024 * 1024
export const ACCEPTED_IMAGE_TYPES = 'image/png,image/jpeg,image/webp'

export type PhotoProblem = 'photoTooBig' | 'photoWrongType'

export function useDishImage(onPick: (file: File) => void, onRemove: () => void) {
  const inputId = useId()
  const [problem, setProblem] = useState<PhotoProblem | null>(null)

  return {
    inputId,
    problem,
    pick: (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      // Reset first: picking the same file twice must still count as a change.
      event.target.value = ''
      if (!file) return
      if (!ACCEPTED_IMAGE_TYPES.split(',').includes(file.type)) setProblem('photoWrongType')
      else if (file.size > MAX_DISH_BYTES) setProblem('photoTooBig')
      else {
        setProblem(null)
        onPick(file)
      }
    },
    remove: () => {
      setProblem(null)
      onRemove()
    },
  }
}
