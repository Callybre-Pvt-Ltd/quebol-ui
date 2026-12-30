import { Suspense, lazy } from 'react'
import type { Dayjs } from 'dayjs'

import { Label, Skeleton, Wrap } from './styled'

export interface DateFieldProps {
  label: string
  value: Dayjs | null
  placeholder?: string
  /** Fires the moment a day is picked; the panel closes itself. */
  onChange: (value: Dayjs | null) => void
}

// antd is by far the heaviest thing the dashboard pulls in, and the only screen
// that needs it is a dialog behind a button. Loading it on demand keeps it out
// of the bundle every other screen pays for.
const DatePickerField = lazy(() => import('./picker'))

export function DateField(props: DateFieldProps) {
  return (
    <Suspense
      fallback={
        <Wrap>
          <Label>{props.label}</Label>
          <Skeleton aria-hidden />
        </Wrap>
      }
    >
      <DatePickerField {...props} />
    </Suspense>
  )
}
