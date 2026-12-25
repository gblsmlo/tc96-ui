'use client'

import type { FlowStepType } from '@tc96/patterns/flow/canvas/core'
import { FlowStepPicker } from '@tc96/patterns/flow/step-library/composition/step-picker/step-picker'
import { groupStepTypes } from '@tc96/patterns/flow/step-library/core'
import { type ComponentProps, type ReactElement, useMemo } from 'react'
import type { FlowPageLabels, FlowStepInsertion } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2PickerProps extends Pick<
  ComponentProps<typeof FlowStepPicker>,
  'icons' | 'onOpenChange' | 'onPick' | 'open'
> {
  /** Where the step will go; `null` before the first request. */
  insertion: FlowStepInsertion | null
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Name of the step the new one comes after. */
  stepName?: string
  /** Types the user can add; triggers are left out after a step. */
  stepTypes: readonly FlowStepType[]
}

/** Step picker of `Flow2`, beside the place the step will go. Composes `FlowStepPicker`. */
export function Flow2Picker({
  insertion,
  labels = flow2Labels,
  stepName,
  stepTypes,
  ...picker
}: Readonly<Flow2PickerProps>): ReactElement {
  const afterStep = insertion?.stepId !== undefined
  const groups = useMemo(
    () =>
      groupStepTypes(
        stepTypes.filter((type) => !afterStep || type.kind !== 'trigger'),
      ),
    [afterStep, stepTypes],
  )

  return (
    <FlowStepPicker
      {...picker}
      align="start"
      anchor={insertion?.anchor}
      groups={groups}
      labels={labels.picker}
      place={
        afterStep
          ? labels.insertAfter(stepName ?? '', insertion.connection?.label)
          : labels.insertFree
      }
      side={insertion?.fromControls ? 'top' : 'right'}
    />
  )
}
