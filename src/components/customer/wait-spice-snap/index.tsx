import { useTranslation } from 'react-i18next'

import { WaitGameFrame } from '@/components/customer/wait-game-frame'
import { Button } from '@/components/global/button'

import { useSpiceSnap } from './helper'
import { Board, Gauge, Needle, Pop, Zone } from './styled'

export function WaitSpiceSnap({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('guest')
  const game = useSpiceSnap()

  return (
    <WaitGameFrame
      title={t('wait.spice.name')}
      hint={t('wait.spice.hint')}
      game={game}
      onClose={onClose}
    >
      {game.playing && (
        <Board>
          <Pop key={game.pops.at(-1)?.id} $bad={game.pops.at(-1)?.tone === 'bad'}>
            {game.pops.at(-1)?.label}
          </Pop>
          <Gauge aria-hidden>
            <Zone $width={game.zoneWidth} />
            <Needle $left={game.needle} />
          </Gauge>
          <Button type="button" variant="secondary" size="lg" onPointerDown={game.snap}>
            {t('wait.spice.snap')}
          </Button>
        </Board>
      )}
    </WaitGameFrame>
  )
}
