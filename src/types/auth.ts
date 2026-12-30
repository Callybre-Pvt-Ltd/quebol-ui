export const USER_ROLES = ['OWNER', 'MANAGER', 'RECEPTION', 'KITCHEN'] as const
export type UserRole = (typeof USER_ROLES)[number]

export const APPROVAL_STATUSES = ['WAITLIST', 'APPROVED'] as const
export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number]

export interface User {
  id: string
  tenantId: string
  email: string
  fullName: string
  phone: string | null
  role: UserRole
  approvalStatus: ApprovalStatus
  isSuperAdmin: boolean
  isActive: boolean
  hasRestaurant: boolean
}

export interface Tokens {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
}

export interface AuthResult {
  user: User
  tokens: Tokens
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  ownerName: string
  email: string
  phone: string
  password: string
}

export interface StaffMember extends User {
  invitedByEmail: string | null
  invitedAt: string | null
  /** False while an invited teammate has never signed in. */
  hasJoined: boolean
}

export interface PendingInvite {
  id: string
  email: string
  fullName: string
  role: UserRole
  invitedByEmail: string | null
  createdAt: string
  expiresAt: string
}

export interface InvitePreview {
  venueName: string
  /** Null unless the venue's owner has actually uploaded a logo. */
  venueLogoUrl: string | null
  role: UserRole
  invitedEmail: string
  invitedByEmail: string | null
  fullName: string
  emailMatches: boolean
  isAuthenticated: boolean
}

export interface AcceptedInvite {
  venueName: string
  /** The venue joined. A tenant can own several, so the id is what identifies it. */
  restaurantId: string | null
  role: UserRole
  tenantId: string
}

export interface InviteStaffPayload {
  email: string
  fullName: string
  role: UserRole
}

export interface UpdateStaffPayload {
  fullName?: string
  role?: UserRole
  isActive?: boolean
}

export interface WaitlistUser extends User {
  createdAt?: string | null
}
