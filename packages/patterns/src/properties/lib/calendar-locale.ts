import type { DayPickerLocale } from '@daypicker/react'
import { ptBR } from '@daypicker/react/locale'

/** The DayPicker locale of a BCP 47 tag, since DayPicker does not accept a tag. Without a match the calendar stays in English. */
export const calendarLocaleOf = (
  locale: string | undefined,
): DayPickerLocale | undefined =>
  locale?.toLowerCase().split('-')[0] === 'pt' ? ptBR : undefined
