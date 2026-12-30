import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { FileDrop } from '@/components/global/file-drop'
import { IconButton } from '@/components/global/icon-button'
import { Notice } from '@/components/global/notice'
import type { MenuScanState } from '@/hooks/menu/use-menu-scan/helper'
import { fileSize, MAX_SCAN_FILES, SCAN_ACCEPT } from '@/utils/menu/scan-files'

import { KIND_ICONS, kindOrFile } from './helper'
import { Copy, FileList, FileName, FileNote, FileRow, Foot, Steps, Thumb } from './styled'

export interface ImportUploadProps {
  scan: MenuScanState
  /** False when this server has no reader for photos. Sheets work regardless. */
  readsPhotos: boolean
  templateBusy: boolean
  onTemplate: () => void
}

export function ImportUpload({ scan, readsPhotos, templateBusy, onTemplate }: ImportUploadProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const failed = scan.phase === 'failed'

  return (
    <Card title={t('import.uploadTitle')} hint={t('import.uploadHint')}>
      <Steps>
        {failed && (
          <Notice tone="danger" title={t('import.failedTitle')}>
            {scan.failure}
          </Notice>
        )}
        {!readsPhotos && (
          <Notice tone="warning" title={t('import.photosOffTitle')}>
            {t('import.photosOffHint')}
          </Notice>
        )}
        <FileDrop
          multiple
          title={t('import.drop')}
          hint={t('import.dropHint', { count: MAX_SCAN_FILES })}
          accept={SCAN_ACCEPT}
          onFiles={scan.addFiles}
        />
        {scan.uploads.length > 0 && (
          <FileList aria-label={t('import.files')}>
            {scan.uploads.map((upload) => {
              const Icon = KIND_ICONS[kindOrFile(upload)]
              return (
                <FileRow key={upload.key}>
                  <Thumb aria-hidden>
                    {upload.thumbnail ? <img src={upload.thumbnail} alt="" /> : <Icon />}
                  </Thumb>
                  <Copy>
                    <FileName>{upload.file.name}</FileName>
                    <FileNote $problem={Boolean(upload.problem)}>
                      {upload.problem
                        ? t(`import.fileProblem.${upload.problem}`, { count: MAX_SCAN_FILES })
                        : fileSize(upload.file.size)}
                    </FileNote>
                  </Copy>
                  <IconButton
                    size="sm"
                    tone="ghost"
                    label={t('import.removeFile', { name: upload.file.name })}
                    icon={<X aria-hidden />}
                    onClick={() => scan.removeFile(upload.key)}
                  />
                </FileRow>
              )
            })}
          </FileList>
        )}
        <Foot>
          <Button variant="ghost" loading={templateBusy} onClick={onTemplate}>
            {t('sheet.template')}
          </Button>
          <Button disabled={scan.ready === 0} onClick={scan.start}>
            {failed && scan.ready > 0
              ? t('common:actions.retry')
              : t('import.read', { count: scan.ready })}
          </Button>
        </Foot>
      </Steps>
    </Card>
  )
}
