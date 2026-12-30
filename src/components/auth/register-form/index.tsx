import type { FormEventHandler } from 'react'
import type { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { FormStack } from '@/components/auth/auth-layout/styled'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import type { RegisterPayload } from '@/types/auth'

import { isGmail } from './helper'
import { CaptchaSlot } from './styled'

export interface RegisterFormProps {
  form: UseFormReturn<RegisterPayload>
  onSubmit: FormEventHandler<HTMLFormElement>
  error: string
  pending: boolean
  disabled?: boolean
  submitLabel: string
  /** The email-code route: Gmail only, with a slot for the bot check. */
  gmailOnly?: boolean
}

export function RegisterForm({
  form,
  onSubmit,
  error,
  pending,
  disabled,
  submitLabel,
  gmailOnly = false,
}: RegisterFormProps) {
  const { t } = useTranslation('auth')
  const { errors } = form.formState

  return (
    <FormStack onSubmit={onSubmit} noValidate>
      {error && <Notice tone="danger">{error}</Notice>}
      <TextField
        label={t('fields.name')}
        autoComplete="name"
        error={errors.ownerName ? t('required') : undefined}
        {...form.register('ownerName', { required: true })}
      />
      <TextField
        label={gmailOnly ? t('fields.gmail') : t('fields.email')}
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder={gmailOnly ? t('fields.gmailPlaceholder') : undefined}
        error={errors.email ? t(gmailOnly ? 'clerk.gmail' : 'required') : undefined}
        {...form.register('email', { required: true, validate: gmailOnly ? isGmail : undefined })}
      />
      <TextField
        label={t('fields.phone')}
        type="tel"
        autoComplete="tel"
        error={errors.phone ? t('fields.phoneInvalid') : undefined}
        {...form.register('phone', { required: true, minLength: 8 })}
      />
      <TextField
        label={t('fields.password')}
        type="password"
        autoComplete="new-password"
        hint={t('fields.passwordHint')}
        error={errors.password ? t('fields.passwordShort') : undefined}
        {...form.register('password', { required: true, minLength: 8 })}
      />
      {gmailOnly && <CaptchaSlot id="clerk-captcha" />}
      <Button type="submit" size="lg" fullWidth loading={pending} disabled={disabled}>
        {submitLabel}
      </Button>
    </FormStack>
  )
}
