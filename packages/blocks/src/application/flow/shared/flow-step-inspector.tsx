'use client'

import { TrashIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  type FlowConnection,
  type FlowRunSummary,
  type FlowStep,
  type FlowStepType,
  incomingOf,
  outgoingOf,
} from '@tc96/patterns/flow/canvas/core'
import { FlowInspector } from '@tc96/patterns/flow/inspector/composition/flow-inspector/flow-inspector'
import {
  type FlowInspectorDetail,
  FlowInspectorDetails,
} from '@tc96/patterns/flow/inspector/composition/flow-inspector-details/flow-inspector-details'
import { FlowInspectorLogs } from '@tc96/patterns/flow/inspector/composition/flow-inspector-logs/flow-inspector-logs'
import { FlowInspectorStatus } from '@tc96/patterns/flow/inspector/composition/flow-inspector-status/flow-inspector-status'
import type {
  FlowLogEntry,
  FlowStepStats,
} from '@tc96/patterns/flow/inspector/core'
import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultFlowRunCardLabels } from '@tc96/patterns/flow/step-library/core'
import { type ReactElement, type ReactNode, useId } from 'react'
import { StepForm } from './step-form'
import type { FlowOwner, FlowPageLabels, FlowStepValues } from './types'
import type { FlowPageState } from './use-flow-page-state'

export interface FlowStepInspectorProps {
  /** Edges, to list the incoming and outgoing steps. */
  connections: readonly FlowConnection[]
  /** Maps a step type id to its icon. */
  icons?: Record<string, ReactNode>
  /** Resolved page labels. */
  labels: FlowPageLabels
  /** Entries of the Logs tab. */
  logs?: readonly FlowLogEntry[]
  /** Called with the step id when Delete is pressed. */
  onDelete: (stepId: string) => void
  /** Called with the id of a next step to select it. */
  onNext: (stepId: string) => void
  /** Called by the run action of the empty Status tab. */
  onRun?: () => void
  /** Called with the form values of the create and edit modes. */
  onSubmit: (values: FlowStepValues) => void
  /** Options of the Owner select. */
  owners?: readonly FlowOwner[]
  /** Last run summary. */
  run?: FlowRunSummary
  /** Page state that holds the inspector mode, tab and log filter. */
  state: FlowPageState
  /** Selected step; without it only the create mode opens. */
  step?: FlowStep
  /** Counters of the selected step. */
  stats?: FlowStepStats
  /** Types the step form offers. */
  stepTypes: readonly FlowStepType[]
  /** All steps, to name the neighbours of the selected one. */
  steps: readonly FlowStep[]
  /** `owner` shows the Owner field, `path` shows the Path field. */
  variant: 'owner' | 'path'
}

/** Inspector sheet of a flow page with the view, edit and create modes of a step and the Build, Status and Logs tabs. Composes `FlowInspector` and `StepForm`. It never saves anything: the caller handles `onSubmit` and `onDelete`. */
export function FlowStepInspector({
  connections,
  icons,
  labels,
  logs = [],
  onDelete,
  onNext,
  onRun,
  onSubmit,
  owners,
  run,
  state,
  step,
  stats,
  stepTypes,
  steps,
  variant,
}: Readonly<FlowStepInspectorProps>): ReactElement {
  const formId = useId()
  const runCardTexts = usePatternTexts('flowRunCard', defaultFlowRunCardLabels)
  const { closeInspector, mode, setMode } = state
  const creating = mode === 'create'
  const open = state.inspectorOpen && (creating || step !== undefined)
  const type = stepTypes.find((item) => item.id === step?.type)
  const kind = step?.kind ?? type?.kind
  const typeLabel = type?.label ?? step?.type ?? ''
  const incoming = step ? incomingOf(step.id, connections) : []
  const outgoing = step ? outgoingOf(step.id, connections) : []
  const nameOf = (id: string) =>
    steps.find((item) => item.id === id)?.name ?? id

  const owner = owners?.find((item) => item.name === step?.owner?.name)
  const values: FlowStepValues =
    creating || !step
      ? {
          description: '',
          name: '',
          ownerId: undefined,
          path: '',
          type:
            (stepTypes.find((item) => item.kind !== 'trigger') ?? stepTypes[0])
              ?.id ?? '',
        }
      : {
          description: step.description ?? '',
          name: step.name,
          ownerId: owner?.id,
          path: incoming[0]?.label ?? '',
          type: step.type,
        }

  const runStatuses = {
    ...runCardTexts.statuses,
    ...labels.runCard?.statuses,
  }
  const details: FlowInspectorDetail[] = [
    { id: 'type', label: labels.detailType, value: typeLabel },
    { id: 'name', label: labels.detailName, value: step?.name },
    {
      id: 'description',
      label: labels.detailDescription,
      value: step?.description,
    },
  ]
  if (variant === 'owner') {
    details.push(
      { id: 'owner', label: labels.detailOwner, owner: step?.owner },
      {
        id: 'inputs',
        label: labels.detailInputs,
        value: labels.stepCount(incoming.length),
      },
      {
        id: 'outputs',
        label: labels.detailOutputs,
        value: labels.stepCount(outgoing.length),
      },
    )
  } else {
    details.push(
      { id: 'path', label: labels.detailPath, value: incoming[0]?.label },
      {
        id: 'next',
        label: labels.detailNext,
        value: outgoing
          .map((connection) => nameOf(connection.target))
          .join(', '),
      },
      {
        id: 'last-run',
        label: labels.detailLastRun,
        value: step?.run ? runStatuses[step.run.status] : undefined,
      },
      { id: 'id', label: labels.detailId, value: step?.id },
    )
  }

  const entries =
    state.logFilter === 'step' && step
      ? logs.filter((entry) => entry.stepId === step.id)
      : logs

  const footer = (() => {
    if (mode === 'view')
      return (
        <>
          <Button onClick={() => setMode('edit')} variant="outline">
            {labels.edit}
          </Button>
          {outgoing[0] ? (
            <Button onClick={() => onNext(outgoing[0].target)}>
              {labels.next}
            </Button>
          ) : null}
        </>
      )
    return (
      <>
        <Button
          onClick={() => (creating ? closeInspector() : setMode('view'))}
          variant="outline"
        >
          {labels.cancel}
        </Button>
        <Button disabled={creating && state.locked} form={formId} type="submit">
          {creating ? labels.add : labels.save}
        </Button>
      </>
    )
  })()

  const build =
    mode === 'view' ? (
      <FlowInspectorDetails items={details} />
    ) : (
      <StepForm
        autoFocus
        formId={formId}
        icons={icons}
        key={`${mode}-${step?.id ?? 'new'}`}
        labels={labels}
        onSubmit={onSubmit}
        owners={owners}
        stepTypes={stepTypes}
        values={values}
        variant={variant}
      />
    )

  const badge = (() => {
    if (creating) return labels.notAdded
    if (mode === 'edit') return `${typeLabel} · ${step?.id}`
    return labels.viewing
  })()

  return (
    <FlowInspector
      badge={badge}
      build={build}
      disabledTabs={creating ? ['status', 'logs'] : []}
      labels={labels.inspector}
      logs={
        <FlowInspectorLogs
          emptyActionLabel={labels.runEmptyAction}
          entries={entries}
          filter={state.logFilter}
          onEmptyAction={onRun}
          onFilterChange={state.setLogFilter}
        />
      }
      onClose={closeInspector}
      onTabChange={state.setTab}
      open={open}
      status={
        <FlowInspectorStatus
          durationMs={step?.run?.durationMs}
          runId={run?.id}
          stats={stats}
          status={step?.run?.status}
        />
      }
      tab={creating ? 'build' : state.tab}
      title={creating ? labels.newStep : (step?.name ?? '')}
      unconnected={
        mode !== 'create' &&
        step !== undefined &&
        kind !== 'trigger' &&
        incoming.length === 0
      }
    >
      {step && !creating && kind !== 'trigger' ? (
        <Button
          aria-label={labels.delete}
          className="me-auto"
          disabled={state.locked}
          onClick={() => onDelete(step.id)}
          size="icon"
          variant="ghost"
        >
          <TrashIcon aria-hidden="true" />
        </Button>
      ) : null}
      {footer}
    </FlowInspector>
  )
}
