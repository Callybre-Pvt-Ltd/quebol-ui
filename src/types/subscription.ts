/** One plan. BASIC and PRO linger only for subscriptions written before it. */
export type PlanTier = 'STANDARD' | 'BASIC' | 'PRO'

export type SubscriptionStatus =
  | 'TRIALING'
  | 'ACTIVE'
  | 'GRACE'
  | 'SUSPENDED'
  | 'CANCELLED'

export type PlanFeature =
  | 'MENU_SCAN'
  | 'BRAND_THEME'
  | 'ADVANCED_ANALYTICS'
  | 'DISH_PERFORMANCE'
  | 'UPSELL_ENGINE'
  | 'ALL_OFFER_TYPES'
  | 'UNLIMITED_TABLES'

/** Sell-sheet keys the plan screen translates into plain language. */
export type PlanInclude = string

/**
 * The one value a screen should branch on.
 *
 * Server-derived (`app/models/enums.py::PlanState`). Every dashboard surface used
 * to reconstruct this from `status` plus five nullable dates, slightly
 * differently each time, which is how the plan page ended up telling an owner
 * they were on Pro while the API was serving them Basic.
 */
export type PlanState =
  | 'TRIALING'
  | 'TRIAL_ENDING'
  | 'ACTIVE'
  | 'UPGRADE_PENDING'
  | 'DOWNGRADE_SCHEDULED'
  | 'ENDING'
  | 'GRACE'
  | 'SUSPENDED'
  | 'CANCELLED'

export interface Subscription {
  id: string
  restaurantId: string
  plan: PlanTier
  effectivePlan: PlanTier
  status: SubscriptionStatus
  monthlyPrice: number
  trialEndsAt: string | null
  currentPeriodEnd: string | null
  graceEndsAt: string | null
  proTrialUsed: boolean
  scheduledPlan: PlanTier | null
  cancelAtPeriodEnd: boolean
  cancelReason: string | null
  hasPaymentMethod: boolean
    daysLeft: number | null
    tableLimit: number | null
    features: PlanFeature[]
    pendingPlan: PlanTier | null
    pendingRequestId: string | null
    /** True when the API has GEMINI_API_KEY — show AI scan in the menu UI. */
    menuScanEnabled: boolean
    /** What to say on screen, in one value. Prefer this over `status`. */
    state: PlanState
    /** Paid for Pro, not currently getting Pro: explain, do not upsell. */
    lapsedFromPro: boolean
    /** The date the on-screen sentence is about, whichever field it came from. */
    renewsAt: string | null
    /** Pro capabilities about to be lost. Empty when nothing is at stake. */
    atRiskFeatures: PlanInclude[]
  }
