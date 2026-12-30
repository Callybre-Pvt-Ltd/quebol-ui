import { useState } from 'react'
import type { FormEvent } from 'react'

import { useSaveSettings } from '@/hooks/admin/use-save-settings/helper'
import type { AdminSettings } from '@/types/admin'

export const EFFECTS = ['guests', 'staff', 'admins'] as const

export function useMaintenance({ maintenanceMessage }: AdminSettings) {
  const { save, saving } = useSaveSettings()
  const [message, setMessage] = useState(maintenanceMessage)
  const [asking, setAsking] = useState(false)
  return {
    message,
    setMessage,
    changed: message.trim() !== maintenanceMessage,
    saving,
    submit: (event: FormEvent) => {
      event.preventDefault()
      save({ maintenanceMessage: message.trim() })
    },
    asking,
    ask: () => setAsking(true),
    close: () => setAsking(false),
  }
}
