'use client'

import type {
  FlowRunSummary,
  FlowStepType,
} from '@tc96/ui/patterns/flow/canvas/core'
import { FlowRunCard } from '@tc96/ui/patterns/flow/step-library/composition/flow-run-card/flow-run-card'
import { FlowStepLibrary } from '@tc96/ui/patterns/flow/step-library/composition/step-library/step-library'
import { groupStepTypes } from '@tc96/ui/patterns/flow/step-library/core'
import { type ComponentProps, type ReactElement, useMemo } from 'react'
import type { FlowPageLabels } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2LibraryProps
  extends Omit<
    ComponentProps<typeof FlowStepLibrary>,
    'children' | 'groups' | 'labels'
  > {
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Last run summary; when set the run card shows under the library. */
  run?: FlowRunSummary
  /** Types listed, grouped by kind. */
  stepTypes: readonly FlowStepType[]
}

/** Step library of `Flow2`, with the run card under the groups when a run summary exists. Composes `FlowStepLibrary` and `FlowRunCard`. */
export function Flow2Library({
  labels = flow2Labels,
  run,
  stepTypes,
  ...library
}: Readonly<Flow2LibraryProps>): ReactElement {
  const groups = useMemo(() => groupStepTypes(stepTypes), [stepTypes])

  return (
    <FlowStepLibrary {...library} groups={groups} labels={labels.library}>
      {run ? <FlowRunCard labels={labels.runCard} run={run} /> : null}
    </FlowStepLibrary>
  )
}
