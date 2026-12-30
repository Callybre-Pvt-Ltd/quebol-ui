import board from '@/assets/landing/board.webp'
import boardPhone from '@/assets/landing/board-phone.webp'
import guestCheckin from '@/assets/landing/guest-checkin.webp'
import guestMenu from '@/assets/landing/guest-menu.webp'
import importReview from '@/assets/landing/import.webp'
import importReviewPhone from '@/assets/landing/import-phone.webp'
import overview from '@/assets/landing/overview.webp'
import overviewPhone from '@/assets/landing/overview-phone.webp'
import tables from '@/assets/landing/tables.webp'
import tablesPhone from '@/assets/landing/tables-phone.webp'

export interface LandingImage {
  src: string
  width: number
  height: number
}

const screen = (src: string): LandingImage => ({ src, width: 1600, height: 1000 })
const phone = (src: string): LandingImage => ({ src, width: 640, height: 1280 })

/** Screenshots of the running product with a sample venue. */
export const SHOTS = {
  board: screen(board),
  boardPhone: phone(boardPhone),
  guestCheckin: phone(guestCheckin),
  guestMenu: phone(guestMenu),
  importReview: screen(importReview),
  importReviewPhone: phone(importReviewPhone),
  overview: screen(overview),
  overviewPhone: phone(overviewPhone),
  tables: screen(tables),
  tablesPhone: phone(tablesPhone),
} as const
