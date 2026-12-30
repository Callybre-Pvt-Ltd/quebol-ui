import { useTranslation } from 'react-i18next'

import { useRotatingWaitFact } from './helper'
import { Fact, Label } from './styled'

export function WaitFacts() {
  const { t } = useTranslation('guest')
  const fact = useRotatingWaitFact()

  return (
    <div>
      <Label>{t('wait.fact')}</Label>
      <Fact key={fact}>{fact}</Fact>
    </div>
  )
}
