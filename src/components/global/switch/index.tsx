import { useId } from 'react'

import { Copy, Hint, Label, Row, Thumb, Track } from './styled'

export interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  hint?: string
  disabled?: boolean
  /** Keeps the name for screen readers only, for a switch inside a labelled row. */
  hideLabel?: boolean
}

export function Switch({ checked, onChange, label, hint, disabled = false, hideLabel = false }: SwitchProps) {
  const id = useId()
  return (
    <Row $compact={hideLabel}>
      {!hideLabel && (
        <Copy htmlFor={id}>
          <Label>{label}</Label>
          {hint && <Hint>{hint}</Hint>}
        </Copy>
      )}
      <Track
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        $on={checked}
        onClick={() => onChange(!checked)}
      >
        <Thumb $on={checked} />
      </Track>
    </Row>
  )
}
