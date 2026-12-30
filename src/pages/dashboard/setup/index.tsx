import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { FormStack, SmallLink } from '@/components/auth/auth-layout/styled'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Button } from '@/components/global/button'
import { FormField, TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'

import { useSetupPage } from './helper'

export function SetupPage() {
  const { t } = useTranslation(['auth', 'shell'])
  const page = useSetupPage()

  return (
    <AuthLayout
      title={t('setup.title')}
      hint={t('setup.hint')}
      action={
        page.isSuperAdmin ? (
          <SmallLink to="/dashboard/admin">{t('shell:openPlatform')}</SmallLink>
        ) : (
          <LogoutButton variant="ghost" />
        )
      }
    >
      <FormStack onSubmit={page.onSubmit} noValidate>
        {page.failed && <Notice tone="danger">{page.error || t('setup.failed')}</Notice>}
        <TextField
          label={t('setup.name')}
          placeholder={t('setup.namePlaceholder')}
          autoComplete="organization"
          autoFocus
          error={
            page.nameError && t(page.nameError === 'minLength' ? 'setup.nameShort' : 'required')
          }
          {...page.form.register('name', { required: true, minLength: 2 })}
        />
        <FormField label={t('setup.kind')}>
          <Select value={page.venueKind} options={page.kinds} onChange={page.chooseKind} />
        </FormField>
        <Button type="submit" size="lg" fullWidth loading={page.creating}>
          {t('setup.submit')}
        </Button>
      </FormStack>
    </AuthLayout>
  )
}
