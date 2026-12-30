import { useTranslation } from 'react-i18next'

import { WAIT_GAMES } from './helper'
import type { WaitGameId } from './helper'
import { Blurb, Copy, Game, List, Name } from './styled'

export interface WaitGamesRowProps {
  onPick: (id: WaitGameId) => void
}

export function WaitGamesRow({ onPick }: WaitGamesRowProps) {
  const { t } = useTranslation('guest')

  return (
    <List>
      {WAIT_GAMES.map(({ id, icon: Icon }) => (
        <Game key={id} type="button" onClick={() => onPick(id)}>
          <Icon aria-hidden />
          <Copy>
            <Name>{t(`wait.${id}.name`)}</Name>
            <Blurb>{t(`wait.${id}.blurb`)}</Blurb>
          </Copy>
        </Game>
      ))}
    </List>
  )
}
