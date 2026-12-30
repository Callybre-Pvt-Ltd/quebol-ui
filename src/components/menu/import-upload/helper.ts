import { File, FileSpreadsheet, FileText } from 'lucide-react'

import type { ScanUpload } from '@/utils/menu/scan-files'

export const KIND_ICONS = { sheet: FileSpreadsheet, pdf: FileText, image: File }

export const kindOrFile = (upload: ScanUpload) => upload.kind ?? 'image'
