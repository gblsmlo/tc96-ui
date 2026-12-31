'use client'

import { useLocale } from '@tc96/primitives/lib/locale'
import type { PatternTexts } from './types'

/** The texts of one pattern from the nearest `LocaleProvider`, or `defaults`, which are in English. */
export function usePatternTexts<K extends keyof PatternTexts>(
  pattern: K,
  defaults: PatternTexts[K],
): PatternTexts[K] {
  const provided = useLocale()?.patterns as PatternTexts | undefined
  return provided?.[pattern] ?? defaults
}
