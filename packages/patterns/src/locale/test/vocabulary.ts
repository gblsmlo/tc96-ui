import {
  enVocabularyLabels,
  type VocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'

function marked(value: unknown): unknown {
  if (typeof value === 'string') return `[${value}]`
  if (typeof value === 'function')
    return (...values: unknown[]) => marked(value(...values))
  if (typeof value !== 'object' || value === null) return value
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, marked(child)]),
  )
}

/** The English vocabulary between brackets: another language for a test, which `packages/locales` cannot give to a lower layer. */
export const testVocabulary = marked(enVocabularyLabels) as VocabularyLabels
