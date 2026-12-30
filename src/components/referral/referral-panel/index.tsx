import { Copy, MessageCircle, Trophy, Handshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'

import { formatJoined, useReferralPanel } from './helper'
import {
  Actions,
  BoardCount,
  BoardName,
  BoardRank,
  BoardRow,
  Card,
  CardTitle,
  Code,
  CodeLabel,
  CodeRow,
  CopyStatus,
  Grid,
  LinkText,
  List,
  Muted,
  Note,
  ShareLink,
  StatLine,
  Stats,
  StatValue,
  VenueName,
  VenueRow,
  YouTag,
} from './styled'

interface ReferralPanelProps {
  restaurantId: string
}

/** Share link, what it has earned, and where that puts this venue among owners. */
export function ReferralPanel({ restaurantId }: ReferralPanelProps) {
  const { t } = useTranslation('referral')
  const panel = useReferralPanel(restaurantId)

  if (panel.failed) {
    return <LoadError title={t('loadFailed')} onRetry={panel.retry} />
  }

  if (panel.loading || !panel.summary) {
    return (
      <Grid>
        <Skeleton height="220px" />
        <Skeleton height="220px" />
      </Grid>
    )
  }

  const { summary } = panel

  return (
    <Grid>
      <Card $wide>
        <CardTitle>{t('share.title')}</CardTitle>
        <CodeRow>
          <CodeLabel>{t('share.codeLabel')}</CodeLabel>
          <Code>{summary.code}</Code>
        </CodeRow>
        <LinkText>{panel.link}</LinkText>
        <Actions>
          <Button leftIcon={<Copy size={16} />} onClick={panel.copyLink}>
            {t('share.copy')}
          </Button>
          <ShareLink href={panel.whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} aria-hidden />
            {t('share.whatsapp')}
          </ShareLink>
        </Actions>
        <CopyStatus role="status" $tone={panel.copyState}>
          {panel.copyState === 'copied' && t('share.copied')}
          {panel.copyState === 'failed' && t('share.copyFailed')}
        </CopyStatus>
        <Stats>
          <StatLine>
            <StatValue>{t('stats.joined', { count: summary.referredCount })}</StatValue>
          </StatLine>
          <StatLine>
            <Trophy size={16} aria-hidden />
            <Muted>
              {panel.ownRank ? t('stats.rank', { rank: panel.ownRank }) : t('stats.unranked')}
            </Muted>
          </StatLine>
        </Stats>
        <Note>{t('share.guestNote')}</Note>
      </Card>

      <Card>
        <CardTitle>{t('leaderboard.title')}</CardTitle>
        {summary.leaderboard.length === 0 ? (
          <EmptyState bare icon={Trophy} title={t('leaderboard.empty')} />
        ) : (
          <List>
            {summary.leaderboard.map((entry) => (
              <BoardRow key={`${entry.rank}-${entry.name}`} $you={entry.isYou}>
                <BoardRank>{entry.rank}</BoardRank>
                <BoardName>{entry.name}</BoardName>
                {entry.isYou && <YouTag>{t('leaderboard.you')}</YouTag>}
                <BoardCount>{t('leaderboard.count', { count: entry.referredCount })}</BoardCount>
              </BoardRow>
            ))}
          </List>
        )}
      </Card>

      <Card>
        <CardTitle>{t('referred.title')}</CardTitle>
        {summary.referred.length === 0 ? (
          <EmptyState bare icon={Handshake} title={t('referred.empty')} />
        ) : (
          <List>
            {summary.referred.map((venue) => (
              <VenueRow key={`${venue.name}-${venue.joinedAt}`}>
                <VenueName>{venue.name}</VenueName>
                <Muted>{t('referred.joinedOn', { date: formatJoined(venue.joinedAt) })}</Muted>
              </VenueRow>
            ))}
          </List>
        )}
      </Card>
    </Grid>
  )
}
