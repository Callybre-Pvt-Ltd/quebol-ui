import { usePriceEdit } from './helper'
import { Input, Trigger } from './styled'

export interface PriceEditProps {
  price: number
  /** The price as printed on the button. */
  text: string
  label: string
  onSave: (price: number) => void
}

export function PriceEdit({ price, text, label, onSave }: PriceEditProps) {
  const edit = usePriceEdit(price, onSave)

  if (edit.draft === null) {
    return (
      <Trigger type="button" aria-label={label} title={label} onClick={edit.begin}>
        {text}
      </Trigger>
    )
  }
  return (
    <Input
      autoFocus
      inputMode="decimal"
      aria-label={label}
      value={edit.draft}
      onFocus={(event) => event.target.select()}
      onChange={(event) => edit.change(event.target.value)}
      onBlur={edit.commit}
      onKeyDown={edit.onKeyDown}
    />
  )
}
