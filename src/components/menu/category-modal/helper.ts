import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import type { MenuState } from '@/hooks/menu/use-menu/helper'
import { toast } from '@/lib/notify/toast'
import { errorMessage } from '@/utils/error-message'

export interface CategoryDraft {
  /** Null for a new category. */
  id: string | null
  name: string
}

export function useCategoryModal(
  draft: CategoryDraft,
  save: MenuState['saveCategory'],
  onSaved: (id: string) => void,
) {
  const { t } = useTranslation('menuManager')
  const [name, setName] = useState(draft.name)
  const [error, setError] = useState('')

  return {
    name,
    setName: (value: string) => {
      setName(value)
      setError('')
    },
    error,
    busy: save.isPending,
    submit: (event: FormEvent) => {
      event.preventDefault()
      const trimmed = name.trim()
      if (!trimmed) {
        setError(t('error.nameNeeded'))
        return
      }
      save.mutate(
        { id: draft.id, name: trimmed },
        {
          onSuccess: (category) => {
            toast.success(t(draft.id ? 'category.renamed' : 'category.created', { name: trimmed }))
            onSaved(category.id)
          },
          onError: (cause) => setError(errorMessage(cause, t('saveFailed'))),
        },
      )
    },
  }
}
