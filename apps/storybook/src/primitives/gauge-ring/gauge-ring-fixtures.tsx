import { GaugeRing, type GaugeRingProps } from '@tc96/primitives/gauge'

export const gaugeRingArgs = { ratio: 0.3 }

export const RingBesideText = (props: GaugeRingProps) => (
  <div className="flex items-center gap-2">
    <GaugeRing {...props} />
    <span>30% complete</span>
  </div>
)

export const RingsPastTheTurn = (props: GaugeRingProps) => (
  <div className="flex items-center gap-4">
    <GaugeRing {...props} data-testid="over" ratio={1.4} />
    <GaugeRing {...props} data-testid="full" ratio={1} />
  </div>
)
