import { useEffect, useState } from 'react'

import { WAIT_FACTS } from '@/constants/wait-facts'

const FACT_ROTATE_MS = 20_000

const randomIndex = () => Math.floor(Math.random() * WAIT_FACTS.length)

export function useRotatingWaitFact(): string {
  const [index, setIndex] = useState(randomIndex)

  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % WAIT_FACTS.length),
      FACT_ROTATE_MS,
    )
    return () => window.clearInterval(timer)
  }, [])

  return WAIT_FACTS[index]
}
