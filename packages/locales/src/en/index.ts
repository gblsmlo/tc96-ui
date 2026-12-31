import { enVocabularyLabels } from '@tc96/core/vocabulary'
import { defaultPatternTexts } from '@tc96/patterns/locale/default-texts'
import type { Locale } from '@tc96/patterns/locale/types'
import { defaultPrimitiveTexts } from '@tc96/primitives/lib/locale'

/** English, the language the library has without a `LocaleProvider`. Pass it to switch back from another one. */
export const en: Locale = {
  patterns: defaultPatternTexts,
  primitives: defaultPrimitiveTexts,
  tag: 'en-US',
  vocabulary: enVocabularyLabels,
}
