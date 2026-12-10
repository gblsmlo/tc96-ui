import type { VocabularyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  CollectionViewInput,
  CollectionViewPluralText,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'

export type CollectionViewVocabulary = Pick<
  VocabularyLabels,
  | 'collection'
  | 'collectionCount'
  | 'viewLayout'
  | 'viewSettings'
  | 'viewStatus'
  | 'viewSwitcher'
>

export function collectionViewDefaultTexts(
  labels: CollectionViewVocabulary,
): CollectionViewTexts {
  throw new Error('not implemented')
}

export function resolveCollectionViewTexts<const D extends CollectionViewInput>(
  definition: D,
  locale?: string,
): CollectionViewTextsOf<D> {
  throw new Error('not implemented')
}

export function formatCollectionViewText(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  throw new Error('not implemented')
}

export function pluralCollectionViewText(
  text: CollectionViewPluralText,
  count: number,
  locale?: string,
): string {
  throw new Error('not implemented')
}
