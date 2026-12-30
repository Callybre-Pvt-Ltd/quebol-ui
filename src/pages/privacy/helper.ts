/**
 * The policy as data, so the page stays a list of sections rather than a wall
 * of markup — and so a new section is one line here.
 */
export const PRIVACY_SECTIONS: ReadonlyArray<{
  heading: string
  body?: string
  parts?: ReadonlyArray<{ heading: string; body: string }>
}> = [
  {
    heading: 'privacy.collectTitle',
    parts: [
      { heading: 'privacy.guestTitle', body: 'privacy.guestBody' },
      { heading: 'privacy.staffTitle', body: 'privacy.staffBody' },
      { heading: 'privacy.venueTitle', body: 'privacy.venueBody' },
    ],
  },
  { heading: 'privacy.whyTitle', body: 'privacy.whyBody' },
  { heading: 'privacy.sharedTitle', body: 'privacy.sharedBody' },
  { heading: 'privacy.keepTitle', body: 'privacy.keepBody' },
  { heading: 'privacy.rightsTitle', body: 'privacy.rightsBody' },
  { heading: 'privacy.securityTitle', body: 'privacy.securityBody' },
  { heading: 'privacy.childrenTitle', body: 'privacy.childrenBody' },
  { heading: 'privacy.changesTitle', body: 'privacy.changesBody' },
]
