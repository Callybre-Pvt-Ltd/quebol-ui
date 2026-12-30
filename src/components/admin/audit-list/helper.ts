import { useState } from 'react'

export function useAuditList() {
  const [openId, setOpenId] = useState<string | null>(null)
  return {
    openId,
    toggle: (id: string) => setOpenId((current) => (current === id ? null : id)),
  }
}
