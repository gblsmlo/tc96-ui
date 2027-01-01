import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  type MeterPrimitive,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { type ComponentProps, useState } from 'react'

export const meterArgs = { value: 60 }

export const MeterCanvas: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const LabeledMeter = ({
  motionType,
  segments,
  valueText,
  variant,
  ...props
}: ComponentProps<typeof Meter> & {
  valueText?: MeterPrimitive.Value.Props['children']
}) => (
  <Meter {...props}>
    <div className="flex items-center gap-2">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue className="ms-auto">{valueText}</MeterValue>
    </div>
    <MeterTrack>
      <MeterIndicator
        motionType={motionType}
        segments={segments}
        variant={variant}
      />
    </MeterTrack>
  </Meter>
)

export const MeterWithoutTrack = (props: MeterPrimitive.Root.Props) => (
  <Meter {...props}>
    <MeterLabel>Storage used</MeterLabel>
    <MeterValue />
  </Meter>
)

export const MeterWithValueBesideTrack = (props: MeterPrimitive.Root.Props) => (
  <Meter {...props}>
    <MeterLabel>Storage used</MeterLabel>
    <div className="flex items-center gap-3">
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
      <MeterValue />
    </div>
  </Meter>
)

export const MeterWithFooter = (props: MeterPrimitive.Root.Props) => (
  <Meter {...props}>
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
    <MeterFooter>
      <MeterLabel variant="caption">Storage used</MeterLabel>
      <MeterValue variant="caption" />
    </MeterFooter>
  </Meter>
)

export const MetersPastTheRange = (props: MeterPrimitive.Root.Props) => (
  <div className="flex flex-col gap-4">
    <Meter {...props} aria-label="Above max" value={150} />
    <Meter {...props} aria-label="Below min" value={5} />
    <Meter {...props} aria-label="Not a number" value={Number.NaN} />
  </div>
)

export const MeterWithAddButton = (props: MeterPrimitive.Root.Props) => {
  const [value, setValue] = useState(0)
  return (
    <div className="flex flex-col items-start gap-4">
      <LabeledMeter {...props} value={value} />
      <Button
        onClick={() => setValue((current) => Math.min(current + 25, 100))}
        size="sm"
        variant="outline"
      >
        Add 25
      </Button>
    </div>
  )
}
