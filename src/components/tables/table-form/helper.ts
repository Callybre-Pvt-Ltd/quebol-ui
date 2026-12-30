import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { qrApi } from '@/lib/api/qr'
import { toast } from '@/lib/notify/toast'
import type { Restaurant } from '@/types/restaurant'
import type { FloorTable } from '@/types/table'
import { errorMessage } from '@/utils/error-message'
import { tableNumberOf } from '@/utils/tables/status'

type Kind = 'TABLE' | 'ROOM'
type Mode = 'one' | 'several'
type FieldErrors = Partial<Record<'number' | 'label' | 'count' | 'seats', string>>

const MOST_AT_ONCE = 50

export interface TableFormProps {
  open: boolean
  table: FloorTable | null
  tables: ReadonlyArray<FloorTable>
  restaurant: Restaurant
  onClose: () => void
  onSaved: () => void
}

function nextNumber(tables: ReadonlyArray<FloorTable>): string {
  const numbers = tables.map((row) => Number(tableNumberOf(row))).filter(Number.isInteger)
  return String(numbers.length ? Math.max(...numbers) + 1 : 1)
}

export function useTableForm({ table, tables, restaurant, onClose, onSaved }: TableFormProps) {
  const { t } = useTranslation(['tables', 'common'])
  const editing = table !== null
  const [kind, setKind] = useState<Kind>(
    table?.kind ?? (restaurant.venueKind === 'HOTEL' ? 'ROOM' : 'TABLE'),
  )
  const [mode, setMode] = useState<Mode>(!editing && tables.length === 0 ? 'several' : 'one')
  const [number, setNumber] = useState(table ? tableNumberOf(table) : nextNumber(tables))
  const [label, setLabel] = useState<string | null>(table?.label ?? null)
  const [count, setCount] = useState('10')
  const [seats, setSeats] = useState(table?.seats ? String(table.seats) : '')
  const [area, setArea] = useState(table?.area ?? '')
  const [errors, setErrors] = useState<FieldErrors>({})

  const several = !editing && mode === 'several'
  const defaultLabel = (value: string) => t(`form.defaultLabel.${kind}`, { number: value })
  // Follows the number until somebody types a name of their own.
  const shownLabel = label ?? (number.trim() ? defaultLabel(number.trim()) : '')
  const used = new Set(
    tables.filter((row) => row.kind === kind && row.id !== table?.id).map(tableNumberOf),
  )
  const numbers = (value: string) => ({
    tableNumber: kind === 'TABLE' ? value : null,
    roomNumber: kind === 'ROOM' ? value : null,
  })
  const shared = () => ({ seats: seats ? Number(seats) : null, area: area.trim() || null })

  const save = useMutation({
    mutationFn: async () => {
      if (editing) {
        await qrApi.update(restaurant.id, table.id, {
          label: shownLabel.trim(),
          ...numbers(number.trim()),
          ...shared(),
        })
        return { done: 1, total: 1, reason: '' }
      }
      const wanted = several
        ? Array.from({ length: Number(count) }, (_, index) => String(Number(number) + index)).filter(
            (value) => !used.has(value),
          )
        : [number.trim()]
      const payloads = wanted.map((value) => ({
        kind,
        label: several ? defaultLabel(value) : shownLabel.trim(),
        ...numbers(value),
        ...shared(),
      }))
      if (payloads.length === 1) {
        await qrApi.create(restaurant.id, payloads[0])
        return { done: 1, total: 1 }
      }
      const created = await qrApi.createBatch(restaurant.id, payloads)
      return { done: created.length, total: payloads.length }
    },
    onSuccess: ({ done }) => {
      onSaved()
      onClose()
      toast.success(editing ? t('form.saved') : t('form.added', { count: done }))
    },
  })

  const validate = (): FieldErrors => {
    const found: FieldErrors = {}
    const value = number.trim()
    if (!value) found.number = t('form.numberRequired')
    else if (several && !/^\d+$/.test(value)) found.number = t('form.firstInvalid')
    else if (!several && used.has(value)) found.number = t('form.numberTaken')
    if (!several && !shownLabel.trim()) found.label = t('form.labelRequired')
    if (several) {
      const amount = Number(count)
      if (!Number.isInteger(amount) || amount < 1 || amount > MOST_AT_ONCE) {
        found.count = t('form.countInvalid')
      } else if (
        !found.number &&
        Array.from({ length: amount }, (_, index) => String(Number(value) + index)).every((entry) =>
          used.has(entry),
        )
      ) {
        found.number = t('form.taken')
      }
    }
    if (seats && !(Number.isInteger(Number(seats)) && Number(seats) >= 1 && Number(seats) <= 100)) {
      found.seats = t('form.seatsInvalid')
    }
    return found
  }

  return {
    t,
    editing,
    several,
    kind,
    setKind,
    kindOptions: (['TABLE', 'ROOM'] as const).map((value) => ({ value, label: t(`form.${value}`) })),
    mode,
    setMode,
    modeOptions: (['one', 'several'] as const).map((value) => ({ value, label: t(`form.${value}`) })),
    number,
    setNumber,
    label: shownLabel,
    setLabel,
    count,
    setCount,
    seats,
    setSeats,
    area,
    setArea,
    errors,
    saving: save.isPending,
    failure: save.isError ? errorMessage(save.error) : '',
    submitLabel: editing ? t('form.save') : t('form.add', { count: several ? Number(count) || 0 : 1 }),
    submit: (event: FormEvent) => {
      event.preventDefault()
      const found = validate()
      setErrors(found)
      if (Object.keys(found).length === 0) save.mutate()
    },
  }
}
