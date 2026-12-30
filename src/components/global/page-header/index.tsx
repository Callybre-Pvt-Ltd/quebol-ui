import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Actions, Copy, Crumbs, Hint, Title, Wrap } from './styled'

export interface Crumb {
  label: string
  to?: string
}

export interface PageHeaderProps {
  title: ReactNode
  hint?: ReactNode
  actions?: ReactNode
  /** Only for screens nested below a list, such as one venue's detail. */
  crumbs?: Crumb[]
}

export function PageHeader({ title, hint, actions, crumbs }: PageHeaderProps) {
  const { t } = useTranslation('common')
  return (
    <Wrap>
      <Copy>
        {crumbs && (
          <Crumbs aria-label={t('actions.breadcrumbs')}>
            {crumbs.map((crumb, index) => (
              <span key={crumb.label}>
                {index > 0 && <ChevronRight aria-hidden />}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
              </span>
            ))}
          </Crumbs>
        )}
        <Title>{title}</Title>
        {hint && <Hint>{hint}</Hint>}
      </Copy>
      {actions && <Actions>{actions}</Actions>}
    </Wrap>
  )
}
