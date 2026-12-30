import { ExternalLink, RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import { ConnectForm } from '@/components/payments/connect-form'
import { TonePill } from '@/components/payments/tone-pill'
import { MERCHANT_TONE } from '@/constants/payment'
import { formatDate, timeAgo } from '@/utils/format'

import { useMerchantCard } from './helper'
import { Actions, Card, ErrorText, Fact, Facts, Head, Hint, Key, Title, Value } from './styled'

/** Where this venue stands with Cashfree, and the one thing to do next. */
export function MerchantCard({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation('payments')
  const card = useMerchantCard(restaurantId)
  const { merchant } = card

  if (card.failed && !merchant) return <LoadError title={t('loadFailed')} onRetry={card.retry} />
  if (!merchant) return <Skeleton height="180px" />

  if (!card.usable) {
    return (
      <Card>
        <Title>{t('merchant.title')}</Title>
        <Hint>{merchant.available ? t('merchant.currency') : t('merchant.unavailable')}</Hint>
      </Card>
    )
  }

  return (
    <Card>
      <Head>
        <Title>{t('merchant.title')}</Title>
        <TonePill
          tone={MERCHANT_TONE[merchant.status]}
          label={t(`merchant.status.${merchant.status}`)}
        />
        {merchant.environment === 'sandbox' && (
          <TonePill tone="wait" label={t('merchant.sandbox')} />
        )}
      </Head>
      <Hint>{t(`merchant.hint.${merchant.status}`)}</Hint>
      {merchant.environment === 'sandbox' && <Hint>{t('merchant.sandboxHint')}</Hint>}

      {card.connected ? (
        <>
          <Facts>
            {merchant.merchantIdMasked && (
              <Fact>
                <Key>{t('merchant.accountId')}</Key>
                <Value>{merchant.merchantIdMasked}</Value>
              </Fact>
            )}
            {merchant.merchantEmailMasked && (
              <Fact>
                <Key>{t('merchant.email')}</Key>
                <Value>{merchant.merchantEmailMasked}</Value>
              </Fact>
            )}
            {merchant.status === 'ACTIVE' && merchant.activatedAt && (
              <Fact>
                <Key>{t('merchant.activeSince')}</Key>
                <Value>{formatDate(merchant.activatedAt)}</Value>
              </Fact>
            )}
            {merchant.lastSyncedAt && (
              <Fact>
                <Key>{t('merchant.lastChecked')}</Key>
                <Value>{timeAgo(merchant.lastSyncedAt)}</Value>
              </Fact>
            )}
          </Facts>
          {card.error && <ErrorText role="alert">{card.error}</ErrorText>}
          <Actions>
            {card.canResume && (
              <Button
                leftIcon={<ExternalLink aria-hidden />}
                loading={card.resuming}
                onClick={card.resume}
              >
                {t('merchant.continue')}
              </Button>
            )}
            <Button
              variant="outline"
              leftIcon={<RefreshCw aria-hidden />}
              loading={card.refreshing}
              onClick={card.refresh}
            >
              {t('merchant.refresh')}
            </Button>
          </Actions>
        </>
      ) : card.isOwner ? (
        <ConnectForm restaurantId={restaurantId} />
      ) : (
        <Hint>{t('merchant.ownerOnly')}</Hint>
      )}
    </Card>
  )
}
