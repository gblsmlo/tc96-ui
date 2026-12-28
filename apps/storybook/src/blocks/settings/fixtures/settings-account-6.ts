import type {
  SettingsAccount6Day,
  SettingsAccount6Period,
  SettingsAccount6Row,
  SettingsAccount6Series,
} from '@tc96/blocks/settings/settings-account/settings-account-6'

export const settingsAccount6Periods: SettingsAccount6Period[] = [
  { current: true, label: 'Dez 2026', value: '2026-12' },
  { label: 'Nov 2026', value: '2026-11' },
  { label: 'Out 2026', value: '2026-10' },
]

export const settingsAccount6GroupByOptions = [
  { label: 'Produto', value: 'product' },
  { label: 'Projeto', value: 'project' },
]

export const settingsAccount6Series: SettingsAccount6Series[] = [
  { id: 'traces', label: 'Traces' },
  { id: 'logs', label: 'Logs' },
  { id: 'sandboxes', label: 'Sandboxes' },
]

const dailyCosts = [
  [18.2, 6.4, 3.1],
  [21.5, 7.0, 2.8],
  [19.8, 6.1, 4.6],
  [9.4, 3.2, 1.0],
  [8.7, 2.9, 0.8],
  [24.1, 7.9, 5.2],
  [26.3, 8.4, 4.9],
  [23.7, 7.2, 6.3],
  [25.9, 8.8, 5.5],
  [22.4, 7.5, 3.9],
  [10.1, 3.6, 1.2],
  [9.2, 3.1, 0.9],
  [27.8, 9.3, 6.8],
  [29.4, 9.9, 7.1],
]

export const settingsAccount6Days: SettingsAccount6Day[] = dailyCosts.map(
  ([traces = 0, logs = 0, sandboxes = 0], index) => ({
    label: `${index + 1} dez`,
    values: { logs, sandboxes, traces },
  }),
)

export const settingsAccount6Rows: SettingsAccount6Row[] = [
  {
    id: 'traces',
    included: 100_000,
    name: 'Traces',
    onDemandCost: 276.5,
    quantity: 412_300,
    unit: 'traces',
  },
  {
    id: 'logs',
    included: 50,
    name: 'Logs',
    onDemandCost: 91.3,
    quantity: 138,
    unit: 'GB',
  },
  {
    id: 'sandboxes',
    included: 20,
    name: 'Sandboxes',
    onDemandCost: 54.1,
    quantity: 71,
    unit: 'horas',
  },
]

export const settingsAccount6Total = 421.9
