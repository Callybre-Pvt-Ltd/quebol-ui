import { ImagePlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'

import { ACCEPTED_IMAGE_TYPES } from '@/utils/menu/photo-file'

import { useDishImage } from './helper'
import { Actions, ErrorText, HiddenInput, Hint, PickLabel, Preview, Row } from './styled'

export interface DishImageProps {
  /** The photo as it will be once saved, whether stored already or only chosen. */
  src: string | null
  onPick: (file: File) => void
  onRemove: () => void
}

/** Choosing a dish photo. Nothing is uploaded here; it is saved with the dish. */
export function DishImage({ src, onPick, onRemove }: DishImageProps) {
  const { t } = useTranslation('menuManager')
  const image = useDishImage(onPick, onRemove)

  return (
    <Row>
      <Preview>{src ? <img src={src} alt="" /> : <ImagePlus aria-hidden />}</Preview>
      <Actions>
        <HiddenInput
          id={image.inputId}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES}
          onChange={(event) => void image.pick(event)}
        />
        <PickLabel htmlFor={image.inputId}>
          {src ? t('dish.photoReplace') : t('dish.photoAdd')}
        </PickLabel>
        {src && (
          <Button type="button" size="sm" variant="ghost" onClick={image.remove}>
            {t('dish.photoRemove')}
          </Button>
        )}
        {image.problem ? (
          <ErrorText role="alert">{t(`error.${image.problem}`)}</ErrorText>
        ) : (
          <Hint>{t('dish.photoHint')}</Hint>
        )}
      </Actions>
    </Row>
  )
}
