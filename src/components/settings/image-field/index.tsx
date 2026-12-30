import { ImageIcon } from 'lucide-react'

import { Button } from '@/components/global/button'
import type { Restaurant } from '@/types/restaurant'

import { useImageField } from './helper'
import type { ImageKind } from './helper'
import { Actions, Frame, HiddenInput, Hint, Label, Wrap } from './styled'

export function ImageField({ restaurant, kind }: { restaurant: Restaurant; kind: ImageKind }) {
  const { t, inputRef, url, busy, error, browse, pick, remove } = useImageField(restaurant, kind)

  return (
    <Wrap>
      <Label>{t(`profile.${kind}`)}</Label>
      <Frame $kind={kind}>{url ? <img src={url} alt={t(`profile.${kind}`)} /> : <ImageIcon aria-hidden />}</Frame>
      <Hint $error={Boolean(error)} role={error ? 'alert' : undefined}>
        {error || t(`profile.${kind}Hint`)}
      </Hint>
      <Actions>
        <Button type="button" variant="outline" size="sm" loading={busy} onClick={browse}>
          {url ? t('profile.replace') : t('profile.upload')}
        </Button>
        {url && (
          <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={remove}>
            {t('profile.remove')}
          </Button>
        )}
      </Actions>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => pick(event.target)}
      />
    </Wrap>
  )
}
