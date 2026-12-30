import { useState } from 'react'

export function useHelpPage() {
  const [asking, setAsking] = useState(false)
  return { asking, ask: () => setAsking(true), close: () => setAsking(false) }
}
