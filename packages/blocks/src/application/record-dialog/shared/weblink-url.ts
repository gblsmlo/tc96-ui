import type { RecordDialogWeblinkPreview } from './weblink-types'

const schemePattern = /^[a-z][a-z\d+.-]*:\/\//i

export function normalizeWeblinkUrl(value: string): string {
  const trimmed = value.trim()
  if (trimmed === '') return ''
  return schemePattern.test(trimmed) ? trimmed : `https://${trimmed}`
}

export function isWeblinkUrl(value: string): boolean {
  if (!URL.canParse(value)) return false
  const { hostname, protocol } = new URL(value)
  return (
    (protocol === 'http:' || protocol === 'https:') && hostname.includes('.')
  )
}

export function weblinkSiteOf(url: string): string {
  if (!URL.canParse(url)) return url
  return new URL(url).hostname.replace(/^www\./, '')
}

export function weblinkNameOf(
  name: string,
  preview: RecordDialogWeblinkPreview | null,
  url: string,
): string {
  return name.trim() || preview?.title?.trim() || weblinkSiteOf(url)
}
