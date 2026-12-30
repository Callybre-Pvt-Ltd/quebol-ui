import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { Skeleton } from '@/components/global/skeleton'
import { Switch } from '@/components/global/switch'
import { Fields } from '@/components/settings/section-form/styled'
import type { Restaurant } from '@/types/restaurant'

import { useParcelSection } from './helper'
import { Code, Hint, Stack } from './styled'

export function ParcelSection({ restaurant }: { restaurant: Restaurant }) {
  const { t, values, qr, qrQuery, ...page } = useParcelSection(restaurant)

  if (page.query.isLoading) return <Skeleton height="160px" />
  if (!values) return <LoadError onRetry={() => void page.query.refetch()} />

  return (
    <Stack>
      {!values.platformEnabled && <Notice tone="warning">{t('parcel.platformOff')}</Notice>}
      <Card title={t('parcel.title')}>
        <Fields>
          <Switch
            checked={values.enabled}
            disabled={page.saving}
            label={t('parcel.enabled')}
            hint={t('parcel.enabledHint')}
            onChange={page.setEnabled}
          />
        </Fields>
      </Card>
      {values.enabled && (
        <Card title={t('parcel.code')}>
          {qrQuery.isLoading && <Skeleton height="160px" />}
          {qrQuery.isError && <LoadError onRetry={() => void qrQuery.refetch()} />}
          {qr && (
            <>
              <Code>
                <img src={qr.imageDataUrl} alt={t('parcel.code')} />
                <Button size="sm" variant="outline" onClick={page.copyLink}>
                  {t('parcel.copy')}
                </Button>
              </Code>
              <Hint>{t('parcel.codeHint')}</Hint>
            </>
          )}
        </Card>
      )}
    </Stack>
  )
}
