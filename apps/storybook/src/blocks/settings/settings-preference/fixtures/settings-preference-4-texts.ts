import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type {
  SettingsPreference4DateFormat,
  SettingsPreference4Labels,
  SettingsPreference4WeekStart,
} from '@tc96/blocks/settings/settings-preference/settings-preference-4/types'

const dateFormats: Record<SettingsPreference4DateFormat, string> = {
  date: 'Mês abreviado',
  dateLong: 'Mês por extenso',
  dateNumeric: 'Só números',
}

const weekStarts: Record<SettingsPreference4WeekStart, string> = {
  monday: 'Segunda-feira',
  sunday: 'Domingo',
}

const labels: SettingsPreference4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as preferências de dinheiro',
  loading: 'Carregando preferências de dinheiro',
  amountFormat: 'Formato dos valores',
  amountFormatSample: (sample) => `Um valor alto aparece como ${sample}`,
  calendarTitle: 'Calendário',
  currency: 'Moeda',
  currencySample: (sample) => `Todo valor fica nela, como ${sample}`,
  dateFormat: 'Formato das datas',
  dateFormatOption: (format) => dateFormats[format],
  dateFormatSample: (sample) => `Uma data aparece como ${sample}`,
  moneyTitle: 'Dinheiro',
  monthStartDay: 'Dia em que o mês começa',
  monthStartDayOption: (day) => `Dia ${day}`,
  monthStartDaySample: (month, from, to) =>
    `O mês de ${month} vai de ${from} a ${to}`,
  weekStart: 'Primeiro dia da semana',
  weekStartOption: (weekStart) => weekStarts[weekStart],
  weekStartSample: (from, to) => `Uma semana vai de ${from} a ${to}`,
}

export const settingsPreference4PtBr = { labels }
