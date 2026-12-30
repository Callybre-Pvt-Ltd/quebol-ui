import { Plus, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { Switch } from '@/components/global/switch'
import type { AddonRow } from '@/utils/menu/dish-form'
import { newAddon } from '@/utils/menu/dish-form'
import { cleanPrice } from '@/utils/menu/price'

import { AddLine, Line, List } from './styled'

export interface AddonRowsProps {
  rows: AddonRow[]
  errorFor: (path: string) => string | undefined
  onChange: (rows: AddonRow[]) => void
}

export function AddonRows({ rows, errorFor, onChange }: AddonRowsProps) {
  const { t } = useTranslation('menuManager')
  const patch = (key: string, change: Partial<AddonRow>) =>
    onChange(rows.map((row) => (row.key === key ? { ...row, ...change } : row)))

  return (
    <List>
      {rows.map((row) => (
        <Line key={row.key}>
          <TextField
            aria-label={t('addon.name')}
            placeholder={t('addon.namePlaceholder')}
            value={row.name}
            error={errorFor(`${row.key}.name`)}
            onChange={(event) => patch(row.key, { name: event.target.value })}
          />
          <TextField
            aria-label={t('addon.price')}
            placeholder={t('addon.free')}
            inputMode="decimal"
            value={row.price}
            error={errorFor(`${row.key}.price`)}
            onChange={(event) => patch(row.key, { price: cleanPrice(event.target.value) })}
          />
          <Switch
            hideLabel
            label={t('addon.available', { name: row.name || t('addon.name') })}
            checked={row.isAvailable}
            onChange={(isAvailable) => patch(row.key, { isAvailable })}
          />
          <IconButton
            type="button"
            size="sm"
            tone="ghost"
            label={t('addon.remove', { name: row.name || t('addon.name') })}
            icon={<Trash2 aria-hidden />}
            onClick={() => onChange(rows.filter((other) => other.key !== row.key))}
          />
        </Line>
      ))}
      <AddLine>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          leftIcon={<Plus aria-hidden />}
          onClick={() => onChange([...rows, newAddon()])}
        >
          {t('addon.add')}
        </Button>
      </AddLine>
    </List>
  )
}
