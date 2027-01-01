import { Camera, Check, ImagePlus, RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { LoadError } from '@/components/global/load-error'
import { Modal } from '@/components/global/modal'
import { Skeleton } from '@/components/global/skeleton'
import { hideBrokenImage } from '@/utils/image'
import { ACCEPTED_IMAGE_TYPES } from '@/utils/menu/photo-file'

import { usePhotoFill } from './helper'
import type { PhotoFillProps } from './helper'
import { Closest, Empty, Grid, HiddenInput, Name, Other, Own, Picture, Tick, Tile } from './styled'

/** One screen to give every bare dish a photo: take the suggestion, or add your own. */
export function PhotoFill(props: PhotoFillProps) {
  const { t } = useTranslation('menuManager')
  const fill = usePhotoFill(props)

  return (
    <Modal
      open
      size="xl"
      title={t('photos.title')}
      description={t(fill.matched > 0 ? 'photos.hint' : 'photos.hintOwn')}
      busy={fill.busy}
      onClose={props.onClose}
      footer={
        fill.count > 0 ? (
          <Button fullWidth loading={fill.saving} disabled={fill.busy} onClick={fill.save}>
            {t('photos.save', { count: fill.count })}
          </Button>
        ) : (
          <Button fullWidth variant="outline" disabled={fill.busy} onClick={props.onClose}>
            {t('photos.done')}
          </Button>
        )
      }
    >
      {fill.loading && <Skeleton height="320px" />}
      {fill.failed && <LoadError onRetry={fill.retry} />}
      {!fill.loading && !fill.failed && (
        <Grid>
          {fill.tiles.map(({ dish, src, own, on, sending, closest, hasMore }) => (
            <Tile key={dish.id}>
              {src ? (
                <Picture
                  type="button"
                  $on={on}
                  disabled={own || sending}
                  aria-pressed={on}
                  aria-label={t('photos.use', { name: dish.name })}
                  onClick={() => fill.toggle(dish.id, on)}
                >
                  <img src={src} alt="" loading="lazy" onError={hideBrokenImage} />
                  {on && (
                    <Tick>
                      <Check aria-hidden />
                    </Tick>
                  )}
                </Picture>
              ) : (
                <Empty aria-hidden>
                  <ImagePlus />
                </Empty>
              )}
              <Name>{dish.name}</Name>
              {closest && <Closest>{t('photos.closest')}</Closest>}
              {hasMore && (
                <Other type="button" onClick={() => fill.showNext(dish.id)}>
                  <RefreshCw aria-hidden />
                  {t('photos.other')}
                </Other>
              )}
              <Own $busy={sending}>
                <HiddenInput
                  type="file"
                  accept={ACCEPTED_IMAGE_TYPES}
                  disabled={sending}
                  aria-label={t('photos.ownFor', { name: dish.name })}
                  onChange={(event) => void fill.upload(dish.id, event)}
                />
                <Camera aria-hidden />
                {t(sending ? 'photos.sending' : own ? 'dish.photoReplace' : 'photos.own')}
              </Own>
            </Tile>
          ))}
        </Grid>
      )}
    </Modal>
  )
}
