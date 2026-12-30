import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { useSaveSettings } from '@/hooks/admin/use-save-settings/helper'
import type { AdminSettings } from '@/types/admin'
import type { PlatformAnnouncement } from '@/types/platform'

const TONES = ['INFO', 'WARNING'] as const

export function useAnnouncement({ announcement }: AdminSettings) {
  const { t } = useTranslation('admin')
  const { save, saving } = useSaveSettings()
  const [text, setText] = useState(announcement?.text ?? '')
  const [tone, setTone] = useState<PlatformAnnouncement['tone']>(announcement?.tone ?? 'INFO')
  const [asked, setAsked] = useState(false)
  const clean = text.trim()
  return {
    live: Boolean(announcement),
    text,
    setText,
    textError: asked && !clean ? t('settings.announcement.required') : undefined,
    preview: clean,
    tone,
    setTone,
    tones: TONES.map((value) => ({ value, label: t(`settings.announcement.${value}`) })),
    changed: clean !== (announcement?.text ?? '') || tone !== (announcement?.tone ?? 'INFO'),
    saving,
    submit: (event: FormEvent) => {
      event.preventDefault()
      setAsked(true)
      if (clean) {
        save({ announcement: { text: clean, tone } }, t('settings.announcement.published'))
      }
    },
    remove: () => {
      setText('')
      setAsked(false)
      save({ announcement: null }, t('settings.announcement.removed'))
    },
  }
}
