export function saveDataUrl(url: string, filename: string) {
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  saveDataUrl(url, filename)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
