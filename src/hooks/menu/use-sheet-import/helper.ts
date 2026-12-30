import { useEffect, useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { menuApi } from '@/lib/api/menu'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'
import { readImportJobId, writeImportJobId } from '@/utils/menu/job-persistence'

const MAX_BYTES = 5 * 1024 * 1024

/**
 * The plain Excel import, for venues without the reviewed one.
 *
 * It writes straight to the menu, so the file is held until somebody confirms it.
 */
export function useSheetImport(restaurantId: string, onImported: () => void) {
  const { t } = useTranslation('menuManager')
  const [jobId, setJobId] = useState<string | null>(() => readImportJobId(restaurantId))
  const [file, setFile] = useState<File | null>(null)
  const [problem, setProblem] = useState('')

  const start = useMutation({
    mutationFn: (chosen: File) => menuApi.importMenu(restaurantId, chosen),
    onSuccess: (job) => {
      writeImportJobId(restaurantId, job.jobId)
      setJobId(job.jobId)
      setFile(null)
    },
    onError: (error) => {
      setFile(null)
      setProblem(errorMessage(error, t('sheet.failed')))
    },
  })

  const query = useQuery({
    queryKey: queryKeys.menuImport(restaurantId, jobId ?? ''),
    queryFn: () => menuApi.getImportJob(restaurantId, jobId ?? ''),
    enabled: Boolean(jobId),
    retry: 1,
    refetchInterval: ({ state }) =>
      state.status === 'error' || state.data?.status === 'done' || state.data?.status === 'failed'
        ? false
        : 1000,
  })
  const job = jobId ? query.data : undefined
  const settled = query.isError || job?.status === 'done' || job?.status === 'failed'

  useEffect(() => {
    if (!settled) return
    writeImportJobId(restaurantId, null)
    onImported()
  }, [settled, restaurantId, onImported])

  return {
    file,
    choose: (chosen: File | undefined) => {
      if (!chosen) return
      setJobId(null)
      const reason = !/\.xlsx$/i.test(chosen.name)
        ? t('sheet.wrongType')
        : chosen.size > MAX_BYTES
          ? t('sheet.tooBig')
          : ''
      setProblem(reason)
      setFile(reason ? null : chosen)
    },
    confirm: () => file && start.mutate(file),
    abandon: () => setFile(null),
    sending: start.isPending,
    running: Boolean(jobId) && !settled,
    done: job?.status === 'done' ? { created: job.created, skipped: job.skipped } : null,
    problem:
      problem ||
      (job?.status === 'failed' || query.isError ? job?.error || t('sheet.failed') : ''),
    dismiss: () => {
      setJobId(null)
      setProblem('')
    },
  }
}

export type SheetImportState = ReturnType<typeof useSheetImport>

/** The example sheet, with the column names an import looks for. */
export function useSheetTemplate(restaurantId: string) {
  const { t } = useTranslation('menuManager')
  return useMutation({
    mutationFn: () => menuApi.downloadImportTemplate(restaurantId),
    onError: (error) => toast.error(errorMessage(error, t('sheet.templateFailed'))),
  })
}
