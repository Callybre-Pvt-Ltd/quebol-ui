import { useTranslation } from 'react-i18next'

import { BrandMark } from '@/components/global/brand-mark'
import { CONTACT } from '@/constants/contact'

import { FOOTER_GROUPS, currentYear } from './helper'
import {
  Anchor,
  BrandBlock,
  BrandLink,
  Bottom,
  Group,
  GroupTitle,
  Groups,
  Inner,
  Item,
  Shell,
  Tagline,
  Top,
} from './styled'

export function SiteFooter() {
  const { t } = useTranslation(['landing', 'common'])

  return (
    <Shell>
      <Inner>
        <Top>
          <BrandBlock>
            <BrandLink to="/" aria-label={t('brandHome')}>
              <BrandMark variant="lockup" size={32} label={t('common:appName')} />
            </BrandLink>
            <Tagline>{t('footer.tagline')}</Tagline>
          </BrandBlock>
          <Groups aria-label={t('footer.label')}>
            {FOOTER_GROUPS.map((group) => (
              <Group key={group.title}>
                <GroupTitle>{t(group.title)}</GroupTitle>
                {group.links.map((link) => (
                  <Item key={link.to} to={link.to}>
                    {t(link.label)}
                  </Item>
                ))}
              </Group>
            ))}
            <Group>
              <GroupTitle>{t('footer.contact')}</GroupTitle>
              <Anchor href={CONTACT.emailHref}>{CONTACT.email}</Anchor>
              <Anchor href={CONTACT.phoneHref}>{CONTACT.phone}</Anchor>
            </Group>
          </Groups>
        </Top>
        <Bottom>{t('footer.rights', { year: currentYear() })}</Bottom>
      </Inner>
    </Shell>
  )
}
