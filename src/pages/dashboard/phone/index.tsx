import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { FormStack } from '@/components/auth/auth-layout/styled'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'

import { usePhonePage } from './helper'

export function PhonePage() {
  const { t } = useTranslation('auth')
  const page = usePhonePage()

  return (
    <AuthLayout
      title={t('phone.title')}
      hint={t('phone.hint')}
      action={<LogoutButton variant="ghost" />}
    >
      <FormStack onSubmit={page.onSubmit} noValidate>
        {page.failed && <Notice tone="danger">{page.error || t('phone.failed')}</Notice>}
        <TextField
          label={t('fields.phone')}
          type="tel"
          autoComplete="tel"
          autoFocus
          error={page.form.formState.errors.phone ? t('fields.phoneInvalid') : undefined}
          {...page.form.register('phone', { required: true, minLength: 8 })}
        />
        <Button type="submit" size="lg" fullWidth loading={page.saving}>
          {t('phone.submit')}
        </Button>
      </FormStack>
    </AuthLayout>
  )
}
