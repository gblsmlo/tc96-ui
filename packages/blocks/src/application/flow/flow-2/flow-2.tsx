'use client'

import { flowRunSummary } from '@tc96/patterns/flow/canvas/core'
import { FlowRunCard } from '@tc96/patterns/flow/step-library/composition/flow-run-card/flow-run-card'
import { type ReactElement, useMemo, useState } from 'react'
import { createFlowEditorHandlers } from '../shared/create-flow-editor-handlers'
import { FlowAssistant } from '../shared/flow-assistant'
import { FlowDeleteDialog } from '../shared/flow-delete-dialog'
import { FlowPageLayout } from '../shared/flow-page-layout'
import { FlowStepInspector } from '../shared/flow-step-inspector'
import { agentPageLabels, resolveFlowPageLabels } from '../shared/labels'
import type { FlowEditorProps, FlowStepInsertion } from '../shared/types'
import { useFlowPageState } from '../shared/use-flow-page-state'
import { Flow2Canvas, Flow2Picker } from './partials'

export type Flow2Props = FlowEditorProps

/** Builder for AI agents as a tree of steps: the page of `Flow1` with a vertical `FlowCanvas` (edge controls and a node menu), Add step and Arrange tree in the canvas controls, no minimap, no step library and Path in place of Owner in the step form. A step is added where it goes: the "+" of a connection or a leaf, the node actions, Add step and a double click on the canvas open a search beside that place. Composes `Flow2Canvas` and `Flow2Picker` over the shared layout and inspector. The name of the agent and its actions belong to the page that mounts it. It keeps only ephemeral state; steps, connections, selection and every result are props. It never fetches, persists or runs anything. Import `@xyflow/react/dist/base.css` once in the global CSS. */
export function Flow2(props: Readonly<Flow2Props>): ReactElement {
  const {
    assistant,
    className,
    connections,
    icons,
    labels: labelsProp,
    loading = false,
    logs,
    onConnect,
    onConnectionsChange,
    onRun,
    onSelectedStepChange,
    onStepsChange,
    onStepsChangeEnd,
    owners,
    run,
    selectedStepId,
    stepStats,
    stepTypes,
    steps,
  } = props
  const labels = useMemo(
    () => resolveFlowPageLabels(agentPageLabels, labelsProp),
    [labelsProp],
  )
  const state = useFlowPageState()
  const editor = createFlowEditorHandlers(props, state)
  const summary = run ?? flowRunSummary(steps)
  const [insertion, setInsertion] = useState<FlowStepInsertion | null>(null)
  const [picking, setPicking] = useState(false)

  const requestStep = (next: FlowStepInsertion) => {
    if (state.locked) return
    setInsertion(next)
    setPicking(true)
  }

  return (
    <>
      <FlowPageLayout
        canvas={
          <Flow2Canvas
            connections={connections}
            icons={icons}
            labels={labels}
            loading={loading}
            locked={state.locked}
            onConnect={onConnect}
            onConnectionsChange={onConnectionsChange}
            onInsert={requestStep}
            onSelect={onSelectedStepChange}
            onStepAction={editor.onStepAction}
            onStepDrop={editor.onStepDrop}
            onStepsChange={onStepsChange}
            onStepsChangeEnd={onStepsChangeEnd}
            onTidy={() => editor.tidy('vertical')}
            selectedStepId={selectedStepId}
            stepTypes={stepTypes}
            steps={steps}
          />
        }
        className={className}
        inspector={
          <FlowStepInspector
            connections={connections}
            icons={icons}
            labels={labels}
            logs={logs}
            onDelete={editor.requestDelete}
            onNext={(stepId) => onSelectedStepChange?.(stepId)}
            onRun={onRun}
            onSubmit={editor.onSubmit}
            owners={owners}
            run={summary}
            state={state}
            stats={editor.selectedStep && stepStats?.[editor.selectedStep.id]}
            step={editor.selectedStep}
            stepTypes={stepTypes}
            steps={steps}
            variant="path"
          />
        }
        overlay={
          <>
            {steps.length > 0 && !assistant?.open ? (
              <FlowRunCard
                className="absolute end-4 top-4 z-10 w-72 max-md:hidden"
                labels={labels.runCard}
                run={summary}
              />
            ) : null}
            {assistant ? (
              <FlowAssistant
                assistant={assistant}
                labels={labels}
                state={state}
              />
            ) : null}
          </>
        }
      />
      <Flow2Picker
        icons={icons}
        insertion={insertion}
        labels={labels}
        onOpenChange={setPicking}
        onPick={(type) => {
          if (insertion) editor.insertStep(type, insertion)
          setPicking(false)
        }}
        open={picking}
        stepName={steps.find((step) => step.id === insertion?.stepId)?.name}
        stepTypes={stepTypes}
      />
      <FlowDeleteDialog
        connections={connections}
        labels={labels}
        onDelete={editor.deleteStep}
        onPendingDeleteChange={state.setPendingDelete}
        pendingDelete={state.pendingDelete}
        stepName={editor.pendingDeleteName}
      />
    </>
  )
}
