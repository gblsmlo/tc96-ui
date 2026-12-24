import { formatRevenue } from './months'

export interface Channel {
  id: string
  name: string
  revenue: number
}

export const channels: readonly Channel[] = [
  { id: 'online', name: 'Online store', revenue: 212_500 },
  { id: 'store', name: 'Stores', revenue: 176_900 },
  { id: 'partners', name: 'Partners', revenue: 84_300 },
  { id: 'phone', name: 'Phone', revenue: 21_700 },
]

export const channelsArgs = {
  ariaLabel: 'Revenue by channel',
  data: channels,
  formatValue: formatRevenue,
  getKey: (channel: Channel) => channel.id,
  label: (channel: Channel) => channel.name,
  value: (channel: Channel) => channel.revenue,
}
