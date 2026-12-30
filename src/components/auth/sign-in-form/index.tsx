import type { FormEventHandler } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { FormStack } from '@/components/auth/auth-layout/styled'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import type { LoginPayload } from '@/types/auth'

export interface SignInFormProps {
  form: UseFormReturn<LoginPayload>
  onSubmit: FormEventHandler<HTMLFormElement>
  error: string
  pending: boolean
  disabled?: boolean
}

export function SignInForm({ form, onSubmit, error, pending, disabled }: SignInFormProps) {
  const { t } = useTranslation('auth')
  const { errors } = form.formState

  return (
    <FormStack onSubmit={onSubmit} noValidate>
      {error && <Notice tone="danger">{error}</Notice>}
      <TextField
        label={t('fields.email')}
        type="email"
        autoComplete="email"
        inputMode="email"
        autoFocus
        error={errors.email ? t('required') : undefined}
        {...form.register('email', { required: true })}
      />
      <TextField
        label={t('fields.password')}
        type="password"
        autoComplete="current-password"
        error={errors.password ? t('required') : undefined}
        {...form.register('password', { required: true })}
      />
      <Button type="submit" size="lg" fullWidth loading={pending} disabled={disabled}>
        {t('signIn.submit')}
      </Button>
    </FormStack>
  )
}
