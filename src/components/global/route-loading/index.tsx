import { BrandMark } from '@/components/global/brand-mark'

import { Label, Page, Panel } from './styled'

/**
 * Full-screen hold for a route that cannot decide yet.
 *
 * Used while a sign-in is being exchanged for a session: the alternative is
 * bouncing to the login screen and back, which reads as a bug. It fades in after
 * a beat, so a screen that loads quickly never flashes it.
 */
export function RouteLoading({ label }: { label?: string }) {
  return (
    <Page aria-busy="true">
      <Panel>
        <BrandMark size={48} label="" />
        {label && <Label role="status">{label}</Label>}
      </Panel>
    </Page>
  )
}
