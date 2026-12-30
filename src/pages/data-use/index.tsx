import { useTranslation } from 'react-i18next'

import { PolicyShell } from '@/components/legal/policy-shell'
import { Button } from '@/components/global/button'
import { ROUTES } from '@/constants/site'

import { ESSENTIAL_KEYS, useConsentChoice } from './helper'
import { Actions, Body, Callout, Heading, Item, List, Section } from './styled'

export function DataUsePage() {
  const { t } = useTranslation('legal')
  const consent = useConsentChoice()

  return (
    <PolicyShell title={t('cookies.title')} intro={t('cookies.intro')} path={ROUTES.cookies}>
      <Section>
        <Heading>{t('cookies.essentialTitle')}</Heading>
        <Body>{t('cookies.essentialBody')}</Body>
        <List>
          {ESSENTIAL_KEYS.map((entry) => (
            <Item key={entry}>{t(entry)}</Item>
          ))}
        </List>
      </Section>

      <Section>
        <Heading>{t('cookies.optionalTitle')}</Heading>
        <Body>{t('cookies.optionalBody')}</Body>
      </Section>

      <Section>
        <Heading>{t('cookies.choiceTitle')}</Heading>
        <Body>{t('cookies.choiceBody')}</Body>
        <Callout>
          <Body>{t('cookies.current', { state: t(consent.stateKey) })}</Body>
          <Actions>
            <Button
              variant="outline"
              aria-pressed={consent.choice === 'all'}
              onClick={consent.allowAll}
            >
              {t('cookies.allowAll')}
            </Button>
            <Button
              variant="outline"
              aria-pressed={consent.choice === 'essential'}
              onClick={consent.onlyEssential}
            >
              {t('cookies.onlyEssential')}
            </Button>
          </Actions>
        </Callout>
      </Section>

      <Section>
        <Heading>{t('cookies.clearTitle')}</Heading>
        <Body>{t('cookies.clearBody')}</Body>
      </Section>
    </PolicyShell>
  )
}
