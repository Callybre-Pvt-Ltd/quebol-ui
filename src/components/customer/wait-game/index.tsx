import { useTranslation } from 'react-i18next'

import { WaitGameFrame } from '@/components/customer/wait-game-frame'

import { dishLeftPercent, dishTopPercent, useWaitGame } from './helper'
import { Dish, Pop } from './styled'

export function WaitGame({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('guest')
  const game = useWaitGame()

  return (
    <WaitGameFrame
      title={t('wait.catch.name')}
      hint={t('wait.catch.hint')}
      game={game}
      onClose={onClose}
    >
      {game.dishes.map((dish) => {
        const Icon = dish.icon
        const left = dishLeftPercent(dish, game.now)
        const top = dishTopPercent(dish, game.now)
        return (
          <Dish
            key={dish.id}
            type="button"
            aria-label={t('wait.catch.dish')}
            $left={left}
            $top={top}
            $kind={dish.kind}
            onPointerDown={() => game.tap(dish.id, left, top)}
          >
            <Icon aria-hidden />
          </Dish>
        )
      })}
      {game.pops.map((pop) => (
        <Pop key={pop.id} $left={pop.x} $top={pop.y} $bad={pop.tone === 'bad'}>
          {pop.label}
        </Pop>
      ))}
    </WaitGameFrame>
  )
}
