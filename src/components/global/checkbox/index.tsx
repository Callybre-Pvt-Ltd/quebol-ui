import { Check, Minus } from 'lucide-react'

import { Box, Input, Label } from './styled'

export interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange: (checked: boolean) => void
  label: string
  hideLabel?: boolean
  disabled?: boolean
}

export function Checkbox({
  checked,
  indeterminate = false,
  onChange,
  label,
  hideLabel = false,
  disabled = false,
}: CheckboxProps) {
  return (
    <Label $disabled={disabled}>
      <Input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={hideLabel ? label : undefined}
        aria-checked={indeterminate ? 'mixed' : checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <Box $on={checked || indeterminate} aria-hidden>
        {indeterminate ? <Minus /> : checked && <Check />}
      </Box>
      {!hideLabel && <span>{label}</span>}
    </Label>
  )
}
