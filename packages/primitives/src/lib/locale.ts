'use client'

import type { DayPickerLocale } from '@daypicker/react'
import type { VocabularyLabels } from '@tc96/core/vocabulary'
import { primitives as defaultPrimitiveTexts } from '@tc96/locales/en/primitives'
import { vocabulary as enVocabularyLabels } from '@tc96/locales/en/vocabulary'
import {
  createContext,
  createElement,
  type ReactElement,
  type ReactNode,
  useContext,
  useMemo,
} from 'react'

export { defaultPrimitiveTexts }

export interface PrimitiveTexts {
  anchoredNotifications: string
  clearSelection: string
  close: string
  decrease: string
  increase: string
  loading: string
  next: string
  nextPage: string
  notifications: string
  numberField: string
  previous: string
  previousPage: string
  remove: string
  showOptions: string
  suggestions: string
  suggestionsAvailable: (count: number) => string
}

export interface LocaleData {
  /** Month and weekday names and the button names of the calendars; without it they are in English. */
  calendar?: DayPickerLocale
  /** The texts of the patterns, by pattern. */
  patterns?: object
  primitives: PrimitiveTexts
  /** The BCP 47 tag that formats dates, numbers and money, such as `pt-BR`. */
  tag: string
  vocabulary: VocabularyLabels
}

const LocaleContext = createContext<LocaleData | null>(null)

export interface LocaleProviderProps<L extends LocaleData = LocaleData> {
  children: ReactNode
  /** One language, such as `ptBR` of `@tc96/ui/locales/pt-BR`. Keep it outside the render, or memoize it: a new object draws every reader again. */
  locale: L
}

/**
 * Gives the texts of one language to every primitive and pattern inside it. Put it once, at the root of the app.
 *
 * A text prop of a component wins over the provider, and without a provider the texts are in English. The blocks take their texts by prop, since a screen uses few of them.
 */
export function LocaleProvider<L extends LocaleData>({
  children,
  locale,
}: LocaleProviderProps<L>): ReactElement {
  return createElement(LocaleContext, { value: locale }, children)
}

/** The language of the nearest `LocaleProvider`, or `null` without one. */
export function useLocale(): LocaleData | null {
  return useContext(LocaleContext)
}

export function usePrimitiveTexts(): PrimitiveTexts {
  return useLocale()?.primitives ?? defaultPrimitiveTexts
}

/** The vocabulary of the nearest `LocaleProvider`, or the English one. */
export function useVocabulary(): VocabularyLabels {
  return useLocale()?.vocabulary ?? enVocabularyLabels
}

/** The tag that formats dates and numbers: `locale`, or the one of the nearest `LocaleProvider`, or `en-US`. */
export function useLocaleTag(locale?: string): string {
  const provided = useLocale()?.tag
  return locale ?? provided ?? 'en-US'
}

/** `format` options with the tag of `useLocaleTag` when they name none. */
export function useLocaleFormat<T extends { locale?: string }>(
  format?: T,
): T & { locale: string } {
  const locale = useLocaleTag(format?.locale)
  return useMemo(() => ({ ...(format as T), locale }), [format, locale])
}
