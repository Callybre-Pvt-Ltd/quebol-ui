import { useEffect, useRef, useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { ApiRequestError } from '@/lib/api/client'
import { menuApi } from '@/lib/api/menu'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage, jobErrorMessage } from '@/utils/error-message'
import { clearScanDraft, readScanJobId, writeScanJobId } from '@/utils/menu/job-persistence'
import { prepareScanUpload } from '@/utils/menu/prepare-scan-upload'
import { checkUploads, toUpload } from '@/utils/menu/scan-files'
import type { ScanUpload } from '@/utils/menu/scan-files'

export type ScanPhase = 'pick' | 'uploading' | 'reading' | 'review' | 'failed'

const POLL_MS = 1500

/** The server answered and will keep answering the same, so asking again is pointless. */
function isFinal(error: unknown): boolean {
  return error instanceof ApiRequestError && error.status >= 400 && error.status < 500
}

function drop(uploads: ScanUpload[]) {
  uploads.forEach((upload) => upload.thumbnail && URL.revokeObjectURL(upload.thumbnail))
}

/**
 * One menu import, from chosen files to rows ready for review.
 *
 * The job id is kept on the device, so leaving the page or closing the tab while
 * the menu is being read loses nothing.
 */
export function useMenuScan(restaurantId: string) {
  const { t } = useTranslation('menuManager')
  const [uploads, setUploads] = useState<ScanUpload[]>([])
  const [jobId, setJobId] = useState<string | null>(() => readScanJobId(restaurantId))
  const [progress, setProgress] = useState(0)
  const [sendError, setSendError] = useState('')
  const controllerRef = useRef<AbortController | null>(null)
  const uploadsRef = useRef(uploads)

  useEffect(() => {
    uploadsRef.current = uploads
  }, [uploads])
  useEffect(() => () => drop(uploadsRef.current), [])

  const track = (id: string | null) => {
    writeScanJobId(restaurantId, id)
    if (!id) clearScanDraft(restaurantId)
    setJobId(id)
  }

  const send = useMutation({
    mutationFn: async (controller: AbortController) => {
      const ready = uploads.filter((upload) => !upload.problem)
      const files = await Promise.all(ready.map((upload) => prepareScanUpload(upload.file)))
      return menuApi.scanMenu(restaurantId, files, {
        onProgress: setProgress,
        signal: controller.signal,
      })
    },
    onSuccess: (job) => track(job.jobId),
    onError: (error, controller) => {
      if (!controller.signal.aborted) setSendError(errorMessage(error, t('import.failedHint')))
    },
  })

  const query = useQuery({
    queryKey: queryKeys.menuScan(restaurantId, jobId ?? ''),
    queryFn: () => menuApi.getScanJob(restaurantId, jobId ?? ''),
    enabled: Boolean(jobId),
    staleTime: ({ state }) => (state.data?.status === 'done' ? Infinity : 0),
    retry: (count, error) => !isFinal(error) && count < 3,
    refetchInterval: ({ state }) => {
      const settled = state.data?.status === 'done' || state.data?.status === 'failed'
      return settled || isFinal(state.error) ? false : POLL_MS
    },
  })

  const job = jobId ? (query.data ?? null) : null
  const lost = Boolean(jobId) && query.isError && isFinal(query.error)
  const failure = lost
    ? query.error instanceof ApiRequestError && query.error.status === 404
      ? t('import.lost')
      : errorMessage(query.error, t('import.failedHint'))
    : job?.status === 'failed'
      ? jobErrorMessage(job.errorCode, job.error, t('import.failedHint'))
      : job?.status === 'done' && job.result?.rows.length === 0
        ? (job.result.notes ?? t('import.nothingFound'))
        : sendError

  const phase: ScanPhase = send.isPending
    ? 'uploading'
    : failure
      ? 'failed'
      : !jobId
        ? 'pick'
        : job?.status === 'done'
          ? 'review'
          : 'reading'

  const start = () => {
    const controller = new AbortController()
    controllerRef.current = controller
    setSendError('')
    setProgress(0)
    track(null)
    send.mutate(controller)
  }

  return {
    phase,
    uploads,
    job,
    failure,
    progress: Math.round(progress * 100),
    ready: uploads.filter((upload) => !upload.problem).length,
    addFiles: (files: File[]) =>
      setUploads((current) => checkUploads([...current, ...files.map(toUpload)])),
    removeFile: (key: string) =>
      setUploads((current) => {
        drop(current.filter((upload) => upload.key === key))
        return checkUploads(current.filter((upload) => upload.key !== key))
      }),
    start,
    /** Stops the upload or the reading. The chosen files stay, ready to go again. */
    cancel: () => {
      controllerRef.current?.abort()
      if (jobId) void menuApi.cancelScanJob(restaurantId, jobId).catch(() => undefined)
      track(null)
    },
    /** Back to choosing files. */
    dismiss: () => {
      setSendError('')
      track(null)
    },
    /** The import is finished with: forget the job and the files. */
    finish: () => {
      drop(uploads)
      setUploads([])
      setSendError('')
      track(null)
    },
  }
}

export type MenuScanState = ReturnType<typeof useMenuScan>
