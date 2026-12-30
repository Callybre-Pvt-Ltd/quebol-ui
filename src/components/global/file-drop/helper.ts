import { useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'

export function useFileDrop(onFiles: (files: File[]) => void, multiple: boolean, disabled: boolean) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  const take = (list: FileList | null) => {
    const files = [...(list ?? [])]
    if (files.length > 0) onFiles(multiple ? files : files.slice(0, 1))
  }

  return {
    inputRef,
    over,
    browse: () => inputRef.current?.click(),
    onInput: (event: ChangeEvent<HTMLInputElement>) => {
      take(event.target.files)
      // Lets the same file be chosen again after it was removed.
      event.target.value = ''
    },
    onDragOver: (event: DragEvent) => {
      event.preventDefault()
      if (!disabled) setOver(true)
    },
    onDragLeave: () => setOver(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault()
      setOver(false)
      if (!disabled) take(event.dataTransfer.files)
    },
  }
}
