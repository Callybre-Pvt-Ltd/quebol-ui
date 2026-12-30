import { api } from '@/lib/api/client'
import type {
  AdminAlertEvent,
  AdminMenuCategory,
  AdminOverview,
  AdminSettings,
  AdminSupportRequest,
  AdminUser,
  AdminUserDetail,
  AdminVenue,
  AdminVenueDetail,
  AdminVenueHistory,
  AdminVenueOrder,
  AuditListParams,
  AuditLog,
  CreateVenuePayload,
  EmailAlertSettings,
  FailureListParams,
  OpsFailure,
  PlatformRole,
  SetVenueAccessPayload,
  SupportListParams,
  SystemStatus,
  UpdateAdminSettings,
  UpdateVenuePayload,
  UserListParams,
  VenueListParams,
  VenueOrderParams,
} from '@/types/admin'
import type { User, WaitlistUser } from '@/types/auth'
import type { Page } from '@/types/common'
import type { SupportStatus } from '@/types/support'

async function get<T>(path: string, params?: object): Promise<T> {
  const { data } = await api.get<T>(`/admin${path}`, { params })
  return data
}

async function post<T>(path: string, body?: object): Promise<T> {
  const { data } = await api.post<T>(`/admin${path}`, body)
  return data
}

async function patch<T>(path: string, body: object): Promise<T> {
  const { data } = await api.patch<T>(`/admin${path}`, body)
  return data
}

/** The platform console. Every call here needs a super admin, and every change is logged. */
export const adminApi = {
  overview: (rangeDays: number) => get<AdminOverview>('/overview', { rangeDays }),

  venues: (params: VenueListParams) => get<Page<AdminVenue>>('/restaurants', params),
  venue: (id: string) => get<AdminVenueDetail>(`/restaurants/${id}`),
  venueOrders: (id: string, params: VenueOrderParams) =>
    get<Page<AdminVenueOrder>>(`/restaurants/${id}/orders`, params),
  venueMenu: (id: string) => get<{ categories: AdminMenuCategory[] }>(`/restaurants/${id}/menu`),
  venueHistory: (id: string) => get<AdminVenueHistory>(`/restaurants/${id}/history`),
  createVenue: (payload: CreateVenuePayload) => post<AdminVenue>('/restaurants', payload),
  updateVenue: (id: string, payload: UpdateVenuePayload) =>
    patch<AdminVenue>(`/restaurants/${id}`, payload),
  setPublished: (id: string, isPublished: boolean) =>
    post<AdminVenue>(`/restaurants/${id}/publish`, { isPublished }),
  setVenueActive: (id: string, isActive: boolean, reason?: string) =>
    post<AdminVenue>(`/restaurants/${id}/active`, { isActive, reason }),
  setVenueAccess: (id: string, payload: SetVenueAccessPayload) =>
    post<AdminVenue>(`/restaurants/${id}/access`, payload),
  retireVenue: async (id: string): Promise<AdminVenue> => {
    const { data } = await api.delete<AdminVenue>(`/admin/restaurants/${id}`)
    return data
  },
  restoreVenue: (id: string) => post<AdminVenue>(`/restaurants/${id}/restore`),

  users: (params: UserListParams) => get<Page<AdminUser>>('/users', params),
  user: (id: string) => get<AdminUserDetail>(`/users/${id}`),
  setUserActive: (id: string, isActive: boolean, reason?: string) =>
    post<AdminUser>(`/users/${id}/active`, { isActive, reason }),
  setPlatformRole: (id: string, role: PlatformRole) =>
    post<AdminUser>(`/users/${id}/platform-role`, { role }),

  waitlist: () => get<WaitlistUser[]>('/waitlist'),
  approve: (userId: string) => post<User>(`/waitlist/${userId}/approve`),
  rejectWaitlist: (userId: string) => post<{ ok: boolean }>(`/waitlist/${userId}/reject`),

  supportRequests: (params: SupportListParams) =>
    get<Page<AdminSupportRequest>>('/support-requests', params),
  updateSupportRequest: (id: string, payload: { status?: SupportStatus; reply?: string | null }) =>
    patch<AdminSupportRequest>(`/support-requests/${id}`, payload),

  auditLogs: (params: AuditListParams) => get<Page<AuditLog>>('/audit-logs', params),
  system: () => get<SystemStatus>('/system'),
  failures: (params: FailureListParams) => get<Page<OpsFailure>>('/failures', params),

  settings: () => get<AdminSettings>('/settings'),
  updateSettings: (payload: UpdateAdminSettings) => patch<AdminSettings>('/settings', payload),
  emailSettings: () => get<EmailAlertSettings>('/email-settings'),
  updateEmailSettings: (payload: { enabled?: boolean; events?: AdminAlertEvent[] }) =>
    patch<EmailAlertSettings>('/email-settings', payload),
}
