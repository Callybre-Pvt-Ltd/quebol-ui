import { Upload } from 'lucide-react'
import type { ReactNode } from 'react'

import { useFileDrop } from './helper'
import { HiddenInput, Hint, Title, Zone } from './styled'

export interface FileDropProps {
  title: string
  hint?: string
  /** Same syntax as the input's `accept`. The caller still checks each file. */
  accept: string
  multiple?: boolean
  disabled?: boolean
  onFiles: (files: File[]) => void
  children?: ReactNode
}

export function FileDrop({
  title,
  hint,
  accept,
  multiple = false,
  disabled = false,
  onFiles,
  children,
}: FileDropProps) {
  const { inputRef, over, browse, onInput, onDragOver, onDragLeave, onDrop } = useFileDrop(
    onFiles,
    multiple,
    disabled,
  )
  return (
    <>
      <Zone
        type="button"
        disabled={disabled}
        $over={over}
        onClick={browse}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {children ?? <Upload aria-hidden />}
        <Title>{title}</Title>
        {hint && <Hint>{hint}</Hint>}
      </Zone>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        tabIndex={-1}
        aria-hidden
        onChange={onInput}
      />
    </>
  )
}
