import type { Decorator } from '@storybook/react-vite'
import type { GaugeStackPart } from '@tc96/primitives/gauge'

const parts: GaugeStackPart[] = [
  { id: 'free', label: 'Free 58%', value: 58 },
  { id: 'pro', label: 'Pro 31%', value: 31 },
  { id: 'team', label: 'Team 11%', value: 11 },
]

export const gaugeStackArgs = { 'aria-label': 'Subscribers by plan', parts }

export const customColorParts: GaugeStackPart[] = [
  { color: 'var(--success)', id: 'active', label: 'Active 72%', value: 72 },
  { color: 'var(--warning)', id: 'paused', label: 'Paused 18%', value: 18 },
  { color: 'var(--foreground)', id: 'lost', label: 'Lost 10%', value: 10 },
]

export const emptyAndNegativeParts: GaugeStackPart[] = [
  ...parts,
  { id: 'none', label: 'Trial 0%', value: 0 },
  { id: 'lost', label: 'Lost 0%', value: -4 },
]

export const GaugeStackCanvas: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)
