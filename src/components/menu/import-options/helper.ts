import type { ReviewOption } from '@/utils/menu/scan-rows'

export function replaceOption(
  options: ReviewOption[],
  key: string,
  patch: Partial<ReviewOption>,
): ReviewOption[] {
  return options.map((option) => (option.key === key ? { ...option, ...patch } : option))
}
