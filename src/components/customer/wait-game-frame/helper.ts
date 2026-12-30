/** What the shell needs to know about a game. Both game hooks answer this. */
export interface WaitGameState {
  playing: boolean
  resultOpen: boolean
  score: number
  best: number
  streak: number
  wave: number
  waveFlash: boolean
  remainingSec: number
  progress: number
  start: () => void
}
