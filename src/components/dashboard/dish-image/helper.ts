import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'

import { readyPhoto } from '@/utils/menu/photo-file'
import type { PhotoProblem } from '@/utils/menu/photo-file'

export function useDishImage(onPick: (file: File) => void, onRemove: () => void) {
  const inputId = useId()
  const [problem, setProblem] = useState<PhotoProblem | null>(null)

  return {
    inputId,
    problem,
    pick: async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      // Reset first: picking the same file twice must still count as a change.
      event.target.value = ''
      if (!file) return
      const ready = await readyPhoto(file)
      setProblem(ready.problem)
      if (ready.file) onPick(ready.file)
    },
    remove: () => {
      setProblem(null)
      onRemove()
    },
  }
}
