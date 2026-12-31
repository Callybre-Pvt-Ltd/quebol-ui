import type { LucideIcon } from 'lucide-react'

import { Select } from '@/components/global/select'

import { moveSelection } from './helper'
import { Count, DesktopRow, Item, MobileSelect, Row } from './styled'

export interface SegmentedOption<T extends string = string> {
  value: T
  label: string
  count?: number
  icon?: LucideIcon
}

export interface SegmentedProps<T extends string> {
  label: string
  value: T
  options: ReadonlyArray<SegmentedOption<T>>
  onChange: (value: T) => void
  /** `tabs` underlines and is for switching a page's section; `segment` is for filters. */
  variant?: 'segment' | 'tabs'
  /** Force compact dropdown on mobile (defaults to true for tabs or 3+ options). */
  mobileDropdown?: boolean
  /** Shows only the icons. The labels stay for screen readers and as tooltips. */
  iconOnly?: boolean
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  variant = 'segment',
  mobileDropdown,
  iconOnly = false,
}: SegmentedProps<T>) {
  const useDropdown = mobileDropdown ?? (variant === 'tabs' || options.length >= 3)

  const list = (
    <Row
      role="tablist"
      aria-label={label}
      $variant={variant}
      onKeyDown={(event) => moveSelection(event, options, value, onChange)}
    >
      {options.map((option) => {
        const active = option.value === value
        const Icon = option.icon
        return (
          <Item
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            aria-label={iconOnly ? option.label : undefined}
            title={iconOnly ? option.label : undefined}
            $active={active}
            $variant={variant}
            onClick={() => onChange(option.value)}
          >
            {Icon && <Icon aria-hidden />}
            {!iconOnly && option.label}
            {option.count !== undefined && <Count $active={active}>{option.count}</Count>}
          </Item>
        )
      })}
    </Row>
  )

  if (!useDropdown) return list

  return (
    <>
      <MobileSelect>
        <Select
          value={value}
          placeholder={label}
          options={options.map((option) => ({
            value: option.value,
            label:
              option.count !== undefined ? `${option.label} (${option.count})` : option.label,
          }))}
          onChange={(next) => onChange(next as T)}
        />
      </MobileSelect>
      <DesktopRow>{list}</DesktopRow>
    </>
  )
}
