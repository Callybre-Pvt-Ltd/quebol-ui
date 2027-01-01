import { ConfigProvider, DatePicker } from 'antd'

import { fontFamily, palette, radii } from '@/styles/theme'

import { DATE_FORMAT } from './helper'
import type { DateFieldProps } from './index'
import { Label, Wrap } from './styled'

/**
 * One date, picked from a calendar.
 *
 * `<input type="datetime-local">` rendered a different control in every browser
 * and asked for a time nobody wanted to set. This is day granularity on purpose
 * — an offer runs in whole days — which is also what lets the panel close on the
 * click that chose the date, with no confirm step to forget.
 */
export default function DatePickerField({ label, value, placeholder, onChange }: DateFieldProps) {
  return (
    <Wrap>
      <Label>{label}</Label>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: fontFamily.body,
            colorPrimary: palette.tomato,
            colorText: palette.tomato,
            colorBorder: palette.line,
            borderRadius: Number.parseInt(radii.md, 10) || 8,
          },
        }}
      >
        <DatePicker
          value={value}
          format={DATE_FORMAT}
          placeholder={placeholder}
          allowClear
          inputReadOnly
          onChange={onChange}
        />
      </ConfigProvider>
    </Wrap>
  )
}
