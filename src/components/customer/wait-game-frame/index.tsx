import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Modal } from '@/components/global/modal'

import type { WaitGameState } from './helper'
import { Arena, Message, Stat, Stats, Streak, TimerFill, TimerTrack } from './styled'

interface WaitGameFrameProps {
  title: string
  hint: string
  game: WaitGameState
  onClose: () => void
  children: ReactNode
}

/** The shell both waiting games play in: score, clock, field, and the way out. */
export function WaitGameFrame({ title, hint, game, onClose, children }: WaitGameFrameProps) {
  const { t } = useTranslation('guest')
  const stats = [
    { label: t('wait.score'), value: game.score },
    { label: t('wait.time'), value: game.playing ? game.remainingSec : t('wait.none') },
    { label: t('wait.level'), value: game.wave },
  ]

  return (
    <Modal
      open
      size="sm"
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            {t('wait.exit')}
          </Button>
          <Button type="button" disabled={game.playing} onClick={game.start}>
            {t(game.resultOpen ? 'wait.again' : 'wait.play')}
          </Button>
        </>
      }
    >
      <Stats>
        {stats.map((stat) => (
          <Stat key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </Stat>
        ))}
      </Stats>
      <TimerTrack aria-hidden>
        <TimerFill $progress={game.playing ? game.progress : 0} />
      </TimerTrack>
      <Arena>
        {!game.playing && (
          <Message role="status">
            {game.resultOpen ? (
              <>
                <strong>{t('wait.over')}</strong>
                {t('wait.result', { score: game.score, best: game.best })}
              </>
            ) : (
              hint
            )}
          </Message>
        )}
        {children}
        {game.playing && (game.waveFlash || game.streak >= 4) && (
          <Streak>
            {game.waveFlash
              ? t('wait.levelUp', { level: game.wave })
              : t('wait.streak', { count: game.streak })}
          </Streak>
        )}
      </Arena>
    </Modal>
  )
}
