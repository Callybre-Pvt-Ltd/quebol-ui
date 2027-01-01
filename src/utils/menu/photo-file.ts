import { prepareScanUpload } from '@/utils/menu/prepare-scan-upload'

/** Matches the server's ceiling, so an oversized file is refused before any upload. */
const MAX_DISH_BYTES = 4 * 1024 * 1024
export const ACCEPTED_IMAGE_TYPES = 'image/png,image/jpeg,image/webp'

export type PhotoProblem = 'photoTooBig' | 'photoWrongType'

/** A dish photo small enough to send, straight from a phone camera or not. */
export async function readyPhoto(
  picked: File,
): Promise<{ file: File; problem: null } | { file: null; problem: PhotoProblem }> {
  const file = await prepareScanUpload(picked)
  if (!ACCEPTED_IMAGE_TYPES.split(',').includes(file.type)) return { file: null, problem: 'photoWrongType' }
  if (file.size > MAX_DISH_BYTES) return { file: null, problem: 'photoTooBig' }
  return { file, problem: null }
}
