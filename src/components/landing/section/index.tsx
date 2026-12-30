import type { ReactNode } from 'react'

import { Container, Head, Lead, Shell, Title } from './styled'

export interface SectionProps {
  id?: string
  title?: string
  lead?: string
  /** A slightly deeper band, to separate it from its neighbours. */
  tinted?: boolean
  children: ReactNode
}

export function Section({ id, title, lead, tinted = false, children }: SectionProps) {
  return (
    <Shell id={id} $tinted={tinted} tabIndex={id ? -1 : undefined}>
      <Container>
        {title && (
          <Head>
            <Title>{title}</Title>
            {lead && <Lead>{lead}</Lead>}
          </Head>
        )}
        {children}
      </Container>
    </Shell>
  )
}
