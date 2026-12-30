import { ImportProgress } from '@/components/menu/import-progress'
import { ImportReview } from '@/components/menu/import-review'
import type { ImportReviewProps } from '@/components/menu/import-review/helper'
import { ImportUpload } from '@/components/menu/import-upload'
import type { ImportUploadProps } from '@/components/menu/import-upload'

export type ImportViewProps = Omit<ImportReviewProps, 'job'> & ImportUploadProps

/** The import, at whichever step it has reached. */
export function ImportView({ scan, readsPhotos, templateBusy, onTemplate, ...review }: ImportViewProps) {
  if (scan.phase === 'uploading' || scan.phase === 'reading') return <ImportProgress scan={scan} />
  if (scan.phase === 'review' && scan.job) {
    return <ImportReview key={scan.job.jobId} job={scan.job} {...review} />
  }
  return (
    <ImportUpload
      scan={scan}
      readsPhotos={readsPhotos}
      templateBusy={templateBusy}
      onTemplate={onTemplate}
    />
  )
}
