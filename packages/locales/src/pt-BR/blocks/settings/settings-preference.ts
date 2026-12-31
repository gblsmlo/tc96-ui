import { settingsLoadLabels } from './shared/settings'

export const settingsPreference1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as preferências',
  loading: 'Carregando preferências',
  displayNames: 'Nomes de exibição',
  displayNamesDescription: 'Como os nomes das pessoas aparecem na interface',
  fontSize: 'Tamanho da fonte',
  fontSizeDescription: 'Ajusta o tamanho do texto em todo o app',
  generalTitle: 'Geral',
  interfaceTitle: 'Interface e tema',
  theme: 'Tema da interface',
  themeDescription: 'Escolha o esquema de cores da interface',
  underlineLinks: 'Sublinhar links',
  underlineLinksDescription: 'Sempre sublinha os títulos das listas',
}

export const settingsPreference2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as configurações',
  loading: 'Carregando configurações',
  emailNotifications: 'Notificações por e-mail',
  emailNotificationsDescription: 'Envia um resumo da atividade do dia',
  fontSize: 'Tamanho da fonte',
  fontSizeDescription: 'Ajusta o tamanho do texto em todo o app',
  language: 'Idioma',
  languageDescription: 'O idioma dos menus e das mensagens',
  title: 'Interface e tema',
}

export const settingsPreference3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a aparência',
  loading: 'Carregando aparência',
  mode: 'Modo',
  modeDescription: 'Claro, escuro ou a configuração do seu sistema',
  theme: 'Tema',
  themeDescription: 'Cores, raio e fontes da interface',
  title: 'Aparência',
}

const dateFormats = {
  date: 'Mês abreviado',
  dateLong: 'Mês por extenso',
  dateNumeric: 'Só números',
}

const weekStarts = {
  monday: 'Segunda-feira',
  sunday: 'Domingo',
}

export const settingsPreference4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as preferências de dinheiro',
  loading: 'Carregando preferências de dinheiro',
  amountFormat: 'Formato dos valores',
  amountFormatSample: (sample: string) =>
    `Um valor alto aparece como ${sample}`,
  calendarTitle: 'Calendário',
  currency: 'Moeda',
  currencySample: (sample: string) => `Todo valor fica nela, como ${sample}`,
  dateFormat: 'Formato das datas',
  dateFormatOption: (format: 'date' | 'dateLong' | 'dateNumeric') =>
    dateFormats[format],
  dateFormatSample: (sample: string) => `Uma data aparece como ${sample}`,
  moneyTitle: 'Dinheiro',
  monthStartDay: 'Dia em que o mês começa',
  monthStartDayOption: (day: number) => `Dia ${day}`,
  monthStartDaySample: (month: string, from: string, to: string) =>
    `O mês de ${month} vai de ${from} a ${to}`,
  weekStart: 'Primeiro dia da semana',
  weekStartOption: (weekStart: 'monday' | 'sunday') => weekStarts[weekStart],
  weekStartSample: (from: string, to: string) =>
    `Uma semana vai de ${from} a ${to}`,
}
