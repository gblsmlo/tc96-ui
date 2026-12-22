import type { Decorator } from '@storybook/react-vite'
import { Gauge, type GaugeProps, gaugeTones } from '@tc96/primitives/gauge'

export const gaugeArgs = { 'aria-label': 'Storage used', value: 64 }

export const GaugeCanvas: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)

export const GaugeTones = (props: GaugeProps) => (
  <div className="grid gap-3">
    {gaugeTones.map((tone) => (
      <Gauge {...props} aria-label={tone} key={tone} tone={tone} />
    ))}
  </div>
)

export const GaugeSizeSamples = (props: GaugeProps) => (
  <div className="grid gap-4">
    <Gauge {...props} aria-label="Small" size="sm" />
    <Gauge {...props} aria-label="Large" size="lg" />
    <Gauge {...props} aria-label="Small ring" size="sm" variant="ring" />
    <Gauge {...props} aria-label="Large ring" size="lg" variant="ring" />
  </div>
)

export const GaugeSizeSteps = (props: GaugeProps) => (
  <div className="grid gap-4">
    <Gauge {...props} aria-label="Small" size="sm" />
    <Gauge {...props} aria-label="Default" />
    <Gauge {...props} aria-label="Large" size="lg" />
  </div>
)

export const GaugesPastTheRange = (props: GaugeProps) => (
  <div className="grid gap-4">
    <Gauge {...props} aria-label="Over" value={140} />
    <Gauge {...props} aria-label="Under" value={-20} />
  </div>
)

export const ZeroAndEmptyGauges = (props: GaugeProps) => (
  <div className="grid gap-4">
    <Gauge {...props} aria-label="Zero" value={0} />
    <Gauge {...props} aria-label="Empty" empty value={0} />
  </div>
)
