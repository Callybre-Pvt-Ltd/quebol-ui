export interface ReferredVenue {
  name: string
  joinedAt: string
}

export interface ReferralLeaderboardEntry {
  rank: number
  name: string
  referredCount: number
  isYou: boolean
}

export interface ReferralSummary {
  code: string
  referredCount: number
  referred: ReferredVenue[]
  leaderboard: ReferralLeaderboardEntry[]
}
