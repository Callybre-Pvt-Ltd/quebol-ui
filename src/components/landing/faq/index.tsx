import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Section } from '@/components/landing/section'
import { CONTACT } from '@/constants/contact'
import { SECTIONS } from '@/constants/site'
import { useFaqItems } from '@/hooks/landing/use-faq-items/helper'

import { Answer, Contact, Intro, Item, Layout, List, MailLink, Question, Title } from './styled'

export function Faq() {
  const { t } = useTranslation('landing')
  const items = useFaqItems()

  return (
    <Section id={SECTIONS.faq}>
      <Layout>
        <Intro>
          <Title>{t('faq.title')}</Title>
          <Contact>
            {t('faq.contact')} <MailLink href={CONTACT.emailHref}>{t('faq.contactAction')}</MailLink>
          </Contact>
        </Intro>
        <List>
          {items.map((item) => (
            <Item key={item.q}>
              <Question>
                {item.q}
                <ChevronDown aria-hidden />
              </Question>
              <Answer>{item.a}</Answer>
            </Item>
          ))}
        </List>
      </Layout>
    </Section>
  )
}
