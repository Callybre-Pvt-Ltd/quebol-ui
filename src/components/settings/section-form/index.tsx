import type { FormEventHandler, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'

import { Bar, Buttons, Form, Status } from './styled'

export interface SectionFormProps {
  dirty: boolean
  saving: boolean
  error: string
  onDiscard: () => void
  onSubmit: FormEventHandler<HTMLFormElement>
  children: ReactNode
}

/** The save bar only appears once there is something to save. */
export function SectionForm({ dirty, saving, error, onDiscard, onSubmit, children }: SectionFormProps) {
  const { t } = useTranslation('settings')

  return (
    <Form noValidate onSubmit={onSubmit}>
      {children}
      {dirty && (
        <Bar>
          <Status $error={Boolean(error)} role={error ? 'alert' : 'status'}>
            {error || t('unsaved')}
          </Status>
          <Buttons>
            <Button type="button" variant="ghost" size="sm" disabled={saving} onClick={onDiscard}>
              {t('discard')}
            </Button>
            <Button type="submit" size="sm" loading={saving}>
              {t('save')}
            </Button>
          </Buttons>
        </Bar>
      )}
    </Form>
  )
}
