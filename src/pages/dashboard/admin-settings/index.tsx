import { useTranslation } from 'react-i18next'

import { AlertSettings } from '@/components/admin/alert-settings'
import { AnnouncementSettings } from '@/components/admin/announcement-settings'
import { DefaultSettings } from '@/components/admin/default-settings'
import { FeatureSettings } from '@/components/admin/feature-settings'
import { MaintenanceSettings } from '@/components/admin/maintenance-settings'
import { RegistrationSettings } from '@/components/admin/registration-settings'
import { Page, Split, Stack } from '@/components/admin/shared/styled'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { PageSkeleton } from '@/components/global/page-skeleton'

import { useSettingsPage } from './helper'

export function AdminSettingsPage() {
  const { t } = useTranslation('admin')
  const query = useSettingsPage()
  const settings = query.data
  if (query.isLoading) return <PageSkeleton cards={4} />
  if (!settings) return <LoadError onRetry={() => void query.refetch()} />
  return (
    <Page>
      <PageHeader title={t('settings.title')} hint={t('settings.hint')} />
      <Split>
        <Stack>
          <RegistrationSettings settings={settings} />
          <MaintenanceSettings settings={settings} />
          <AnnouncementSettings settings={settings} />
        </Stack>
        <Stack>
          <FeatureSettings settings={settings} />
          <DefaultSettings settings={settings} />
          <AlertSettings />
        </Stack>
      </Split>
    </Page>
  )
}
