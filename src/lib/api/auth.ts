import axios from 'axios'

import { api, API_BASE } from '@/lib/api/client'
import type {
  AcceptedInvite,
  AuthResult,
  InvitePreview,
  InviteStaffPayload,
  LoginPayload,
  PendingInvite,
  RegisterPayload,
  StaffMember,
  Tokens,
  UpdateStaffPayload,
  User,
} from '@/types/auth'

export const authApi = {
  async syncClerk(clerkToken: string): Promise<AuthResult> {
    const { data } = await axios.post<AuthResult>(
      `${API_BASE}/auth/clerk/sync`,
      {},
      { headers: { Authorization: `Bearer ${clerkToken}` }, timeout: 15_000 },
    )
    return data
  },
  async login(payload: LoginPayload): Promise<AuthResult> {
    const { data } = await api.post<AuthResult>('/auth/login', payload)
    return data
  },
  async register(payload: RegisterPayload): Promise<AuthResult> {
    const { data } = await api.post<AuthResult>('/auth/register', payload)
    return data
  },
  async me(): Promise<User> {
    const { data } = await api.get<User>('/auth/me')
    return data
  },
  async updateMe(payload: { phone?: string; fullName?: string }): Promise<User> {
    const { data } = await api.patch<User>('/auth/me', payload)
    return data
  },
  async deleteAccount(): Promise<void> {
    await api.delete('/auth/me')
  },
  async logout(refreshToken: string): Promise<void> {
    await api.post('/auth/logout', { refreshToken })
  },
  async refresh(refreshToken: string): Promise<Tokens> {
    const { data } = await api.post<Tokens>('/auth/refresh', { refreshToken })
    return data
  },
  async listStaff(restaurantId?: string): Promise<StaffMember[]> {
    const { data } = await api.get<StaffMember[]>('/auth/staff', {
      params: restaurantId ? { restaurantId } : undefined,
    })
    return data
  },
  async inviteStaff(payload: InviteStaffPayload, restaurantId?: string): Promise<PendingInvite> {
    const { data } = await api.post<PendingInvite>('/auth/staff/invite', payload, {
      params: restaurantId ? { restaurantId } : undefined,
    })
    return data
  },
  async listPendingInvites(restaurantId?: string): Promise<PendingInvite[]> {
    const { data } = await api.get<PendingInvite[]>('/auth/staff/invites', {
      params: restaurantId ? { restaurantId } : undefined,
    })
    return data
  },
  async revokeInvite(inviteId: string, restaurantId?: string): Promise<void> {
    await api.delete(`/auth/staff/invites/${inviteId}`, {
      params: restaurantId ? { restaurantId } : undefined,
    })
  },
  async updateStaff(userId: string, payload: UpdateStaffPayload, restaurantId?: string): Promise<User> {
    const { data } = await api.patch<User>(`/auth/staff/${userId}`, payload, {
      params: restaurantId ? { restaurantId } : undefined,
    })
    return data
  },
  async removeStaff(userId: string, restaurantId?: string): Promise<void> {
    await api.delete(`/auth/staff/${userId}`, {
      params: restaurantId ? { restaurantId } : undefined,
    })
  },
  /** Describe an invitation link. Works signed in or not. */
  async previewInvite(token: string): Promise<InvitePreview> {
    const { data } = await api.get<InvitePreview>(`/invites/${token}`)
    return data
  },
  async acceptInvite(token: string): Promise<AcceptedInvite> {
    const { data } = await api.post<AcceptedInvite>(`/invites/${token}/accept`)
    return data
  },
}
