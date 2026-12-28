import type {
  RecordDialogLegal2Count,
  RecordDialogLegal2CountRequest,
  RecordDialogLegal2Deadline,
  RecordDialogLegal2Kind,
  RecordDialogLegal2Lawsuit,
  RecordDialogLegal2Regime,
} from './types'

export const CUSTOM_KIND = 'custom'

export interface DeadlineDraft {
  availableOn: string | null
  customDays: number | null
  doubled: boolean
  doublingReason: string | null
  fatalDate: string | null
  internalDate: string | null
  internalOffsetDays: number
  /** `null` until a kind is picked: the first one of the lawsuit stands in for it. */
  kindId: string | null
  manual: boolean
  manualReason: string | null
  /** `null` until it is typed: the label of the kind stands in for it. */
  name: string | null
  ownerId: string | null
  regime: RecordDialogLegal2Regime
}

export interface DeadlineOrigin {
  lawsuitId: string
  publicationId: string | null
}

export const kindOf = (
  draft: DeadlineDraft,
  kinds: readonly RecordDialogLegal2Kind[],
): RecordDialogLegal2Kind | null => {
  if (draft.kindId === CUSTOM_KIND) return null
  return kinds.find(({ id }) => id === draft.kindId) ?? kinds[0] ?? null
}

export const nameOf = (
  draft: DeadlineDraft,
  kinds: readonly RecordDialogLegal2Kind[],
): string =>
  draft.name ?? (draft.manual ? '' : (kindOf(draft, kinds)?.label ?? ''))

export function countRequestOf(
  draft: DeadlineDraft,
  kinds: readonly RecordDialogLegal2Kind[],
  lawsuitId: string,
): RecordDialogLegal2CountRequest | null {
  if (draft.manual || draft.availableOn === null) return null
  const base = {
    availableOn: draft.availableOn,
    doubled: draft.doubled,
    lawsuitId,
  }
  const kind = kindOf(draft, kinds)
  if (kind) return { ...base, custom: null, kindId: kind.id }
  if (!draft.customDays || draft.customDays < 1) return null
  return {
    ...base,
    custom: {
      days: draft.customDays,
      internalOffsetDays: draft.internalOffsetDays,
      regime: draft.regime,
    },
    kindId: null,
  }
}

export const isSameRequest = (
  a: RecordDialogLegal2CountRequest,
  b: RecordDialogLegal2CountRequest,
) =>
  a.availableOn === b.availableOn &&
  a.doubled === b.doubled &&
  a.kindId === b.kindId &&
  a.lawsuitId === b.lawsuitId &&
  a.custom?.days === b.custom?.days &&
  a.custom?.internalOffsetDays === b.custom?.internalOffsetDays &&
  a.custom?.regime === b.custom?.regime

/** The deadline to create, or `null` while something it needs is missing. */
export function deadlineOf(
  draft: DeadlineDraft,
  kinds: readonly RecordDialogLegal2Kind[],
  origin: DeadlineOrigin,
  count: RecordDialogLegal2Count | undefined,
): RecordDialogLegal2Deadline | null {
  const name = nameOf(draft, kinds).trim()
  if (name === '' || draft.ownerId === null) return null
  const base = { ...origin, name, ownerId: draft.ownerId }

  if (draft.manual) {
    const reason = draft.manualReason?.trim()
    if (draft.fatalDate === null || !reason) return null
    return {
      ...base,
      fatalDate: draft.fatalDate,
      internalDate: draft.internalDate,
      mode: 'manual',
      reason,
    }
  }

  const request = countRequestOf(draft, kinds, origin.lawsuitId)
  const doublingReason = draft.doublingReason?.trim() || null
  if (request === null || count?.status !== 'counted') return null
  if (!isSameRequest(count.request, request)) return null
  if (draft.doubled && doublingReason === null) return null
  return {
    ...base,
    count: request,
    doublingReason: draft.doubled ? doublingReason : null,
    mode: 'counted',
  }
}

const folded = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const digitsOf = (text: string) => text.replace(/\D/g, '')

export function matchesLawsuit(
  lawsuit: RecordDialogLegal2Lawsuit,
  query: string,
): boolean {
  const text = folded(query.trim())
  if (folded(lawsuit.title).includes(text)) return true
  if (!lawsuit.number) return false
  const digits = digitsOf(text)
  return (
    lawsuit.number.includes(text) ||
    (/^[\d.\-\s]+$/.test(text) &&
      digits !== '' &&
      digitsOf(lawsuit.number).includes(digits))
  )
}
