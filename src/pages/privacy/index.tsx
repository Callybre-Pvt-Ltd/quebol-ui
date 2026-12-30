import { useTranslation } from 'react-i18next'

import { PolicyShell } from '@/components/legal/policy-shell'
import { ROUTES } from '@/constants/site'

import { PRIVACY_SECTIONS } from './helper'
import { Body, Heading, Section, SubHeading } from './styled'

export function PrivacyPage() {
  const { t } = useTranslation('legal')
  return (
    <PolicyShell title={t('privacy.title')} intro={t('privacy.intro')} path={ROUTES.privacy}>
      {PRIVACY_SECTIONS.map((section) => (
        <Section key={section.heading}>
          <Heading>{t(section.heading)}</Heading>
          {section.body && <Body>{t(section.body)}</Body>}
          {section.parts?.map((part) => (
            <div key={part.heading}>
              <SubHeading>{t(part.heading)}</SubHeading>
              <Body>{t(part.body)}</Body>
            </div>
          ))}
        </Section>
      ))}
    </PolicyShell>
  )
}
