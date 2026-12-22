import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  type ProgressPrimitive,
  ProgressTrack,
  ProgressValue,
} from '@tc96/primitives/progress'
import { useState } from 'react'

export const progressArgs = { value: 40 }

export const ProgressCanvas: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const LabeledProgress = ({
  label = 'Upload progress',
  valueText,
  ...props
}: ProgressPrimitive.Root.Props & {
  label?: string
  valueText?: ProgressPrimitive.Value.Props['children']
}) => (
  <Progress {...props}>
    <div className="flex items-center gap-2">
      <ProgressLabel>{label}</ProgressLabel>
      <ProgressValue className="ms-auto">{valueText}</ProgressValue>
    </div>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
)

export const ProgressWithoutValue = (props: ProgressPrimitive.Root.Props) => (
  <Progress {...props}>
    <ProgressLabel>Upload progress</ProgressLabel>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
)

export const ProgressWithValueBesideTrack = (
  props: ProgressPrimitive.Root.Props,
) => (
  <Progress {...props}>
    <ProgressLabel>Upload progress</ProgressLabel>
    <div className="flex items-center gap-3">
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
      <ProgressValue />
    </div>
  </Progress>
)

export const ProgressStatuses = (props: ProgressPrimitive.Root.Props) => (
  <div className="flex flex-col gap-4">
    <LabeledProgress {...props} label="Progressing" />
    <LabeledProgress {...props} label="Complete" value={100} />
    <LabeledProgress {...props} label="Indeterminate" value={null} />
  </div>
)

export const ProgressWithNextButton = (props: ProgressPrimitive.Root.Props) => {
  const [value, setValue] = useState(25)
  return (
    <div className="flex flex-col items-start gap-4">
      <LabeledProgress {...props} className="w-full" value={value} />
      <Button
        onClick={() => setValue((current) => Math.min(current + 25, 100))}
        size="sm"
        variant="outline"
      >
        Next step
      </Button>
    </div>
  )
}
