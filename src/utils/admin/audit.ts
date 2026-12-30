import type { TFunction } from 'i18next'
import {
  Ban,
  CircleCheck,
  CircleMinus,
  CirclePlus,
  Clock,
  DoorClosed,
  DoorOpen,
  Eye,
  EyeOff,
  LifeBuoy,
  Lock,
  LockOpen,
  Pencil,
  RotateCcw,
  Settings,
  ShieldCheck,
  UserMinus,
  UserPlus,
  UserRoundPen,
  type LucideIcon,
} from 'lucide-react'

import type { Tone } from '@/styles/theme'
import type { AuditLog } from '@/types/admin'
import { formatMoment } from '@/utils/admin/format'

export const AUDIT_ACTIONS: Record<string, { icon: LucideIcon; tone: Tone }> = {
  VENUE_CREATED: { icon: CirclePlus, tone: 'success' },
  VENUE_UPDATED: { icon: Pencil, tone: 'neutral' },
  VENUE_ACTIVATED: { icon: CircleCheck, tone: 'success' },
  VENUE_SUSPENDED: { icon: Ban, tone: 'danger' },
  VENUE_PUBLISHED: { icon: Eye, tone: 'success' },
  VENUE_UNPUBLISHED: { icon: EyeOff, tone: 'neutral' },
  VENUE_RETIRED: { icon: CircleMinus, tone: 'danger' },
  VENUE_RESTORED: { icon: RotateCcw, tone: 'success' },
  VENUE_ACCESS_CHANGED: { icon: Clock, tone: 'info' },
  VENUE_PLAN_CHANGED: { icon: Pencil, tone: 'neutral' },
  USER_ACTIVATED: { icon: LockOpen, tone: 'success' },
  USER_LOCKED: { icon: Lock, tone: 'danger' },
  USER_APPROVED: { icon: CircleCheck, tone: 'success' },
  USER_REJECTED: { icon: Ban, tone: 'danger' },
  PLATFORM_ROLE_CHANGED: { icon: ShieldCheck, tone: 'warning' },
  STAFF_INVITED: { icon: UserPlus, tone: 'info' },
  STAFF_ROLE_CHANGED: { icon: UserRoundPen, tone: 'neutral' },
  STAFF_REMOVED: { icon: UserMinus, tone: 'neutral' },
  SETTINGS_CHANGED: { icon: Settings, tone: 'warning' },
  SUPPORT_SESSION_STARTED: { icon: DoorOpen, tone: 'warning' },
  SUPPORT_SESSION_CHANGE: { icon: UserRoundPen, tone: 'warning' },
  SUPPORT_SESSION_ENDED: { icon: DoorClosed, tone: 'neutral' },
  SUPPORT_REQUEST_UPDATED: { icon: LifeBuoy, tone: 'info' },
}

export interface AuditChange {
  key: string
  label: string
  before: string
  after: string
}

export interface AuditFact {
  key: string
  label: string
  value: string
}

const ISO_MOMENT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/

/** `serviceArea` to "Service area", for a field that has no wording of its own yet. */
export function humanise(key: string): string {
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replaceAll('_', ' ')
    .toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function openDays(value: Record<string, unknown>): number | null {
  const days = Object.values(value).filter(isRecord)
  if (days.length === 0 || !days.every((day) => 'closed' in day)) return null
  return days.filter((day) => day.closed !== true).length
}

/** Any logged value in words a person would use. */
export function auditValue(value: unknown, t: TFunction): string {
  if (value === null || value === undefined || value === '') return t('admin:audit.value.none')
  if (typeof value === 'boolean') return value ? t('admin:audit.value.yes') : t('admin:audit.value.no')
  if (typeof value === 'number') return value.toLocaleString('en-IN')
  if (typeof value === 'string') {
    if (ISO_MOMENT.test(value)) return formatMoment(value)
    return t(`admin:audit.known.${value}`, { defaultValue: value })
  }
  if (Array.isArray(value)) {
    return value.length === 0
      ? t('admin:audit.value.none')
      : value.map((item) => auditValue(item, t)).join(', ')
  }
  if (isRecord(value)) {
    if (typeof value.text === 'string') return value.text
    const open = openDays(value)
    if (open !== null) return t('admin:audit.value.days', { open })
  }
  return t('admin:audit.value.changed')
}

function fieldLabel(key: string, t: TFunction): string {
  return t(`admin:audit.field.${key}`, { defaultValue: humanise(key) })
}

/** Splits an entry's metadata into what moved and what was simply noted. */
export function auditDetails(
  metadata: Record<string, unknown>,
  t: TFunction,
): { changes: AuditChange[]; facts: AuditFact[] } {
  const changes: AuditChange[] = []
  const facts: AuditFact[] = []
  for (const [key, value] of Object.entries(metadata)) {
    const label = fieldLabel(key, t)
    if (isRecord(value) && 'before' in value && 'after' in value) {
      changes.push({
        key,
        label,
        before: auditValue(value.before, t),
        after: auditValue(value.after, t),
      })
    } else if (key === 'replyChanged') {
      facts.push({ key, label, value: t('admin:audit.value.changed') })
    } else {
      facts.push({ key, label, value: auditValue(value, t) })
    }
  }
  return { changes, facts }
}

/** People are logged as `Name <email>`. The sentence needs only the name. */
export function targetName(entry: AuditLog): string | null {
  return entry.targetLabel?.replace(/\s*<[^>]*>$/, '') || null
}

export function auditSentence(entry: AuditLog, t: TFunction): string {
  const actor = entry.actorName ?? t('admin:audit.someone')
  const target = targetName(entry) ?? t('admin:audit.something')
  return t(`admin:audit.sentence.${entry.action}`, {
    actor,
    target,
    defaultValue: t('admin:audit.unknown', { actor, target, action: humanise(entry.action) }),
  })
}
