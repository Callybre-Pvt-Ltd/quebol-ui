import { useTranslation } from 'react-i18next'

import { PolicyShell } from '@/components/legal/policy-shell'
import { ROUTES } from '@/constants/site'
import { libraryPhotoUrl } from '@/utils/menu/dish-photo-match'

import { usePhotoCredits } from './helper'
import { Credit, Credits, Source } from './styled'

/** Who took each library photo, and the licence it is shared under. */
export function PhotoCreditsPage() {
  const { t } = useTranslation('legal')
  const photos = usePhotoCredits()

  return (
    <PolicyShell title={t('photos.title')} intro={t('photos.intro')} path={ROUTES.photoCredits}>
      <Credits>
        {photos.map((photo) => (
          <Credit key={photo.id} id={photo.id}>
            <img src={libraryPhotoUrl(photo.id)} alt="" width={64} height={48} loading="lazy" />
            <Source>
              <a href={photo.source} target="_blank" rel="noreferrer">
                {photo.title}
              </a>
              <span>
                {photo.artist},{' '}
                {photo.licenceUrl ? (
                  <a href={photo.licenceUrl} target="_blank" rel="noreferrer">
                    {photo.licence}
                  </a>
                ) : (
                  photo.licence
                )}
              </span>
            </Source>
          </Credit>
        ))}
      </Credits>
    </PolicyShell>
  )
}
