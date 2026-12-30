import type { HTMLAttributes, ReactNode } from 'react'

import { Actions, Body, Head, Heading, Hint, StyledCard, Title } from './styled'

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  hint?: ReactNode
  /** Sits opposite the title. */
  actions?: ReactNode
  /** Lets a table or list run edge to edge. */
  flush?: boolean
}

export function Card({ title, hint, actions, flush = false, children, ...rest }: CardProps) {
  return (
    <StyledCard {...rest}>
      {(title || actions) && (
        <Head>
          <Heading>
            {title && <Title>{title}</Title>}
            {hint && <Hint>{hint}</Hint>}
          </Heading>
          {actions && <Actions>{actions}</Actions>}
        </Head>
      )}
      <Body $flush={flush}>{children}</Body>
    </StyledCard>
  )
}
