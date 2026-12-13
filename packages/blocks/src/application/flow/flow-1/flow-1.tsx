'use client'

import {
  ArrowUUpLeftIcon,
  ArrowUUpRightIcon,
  LockIcon,
  LockOpenIcon,
} from '@phosphor-icons/react'
import { Group } from '@tc96/primitives/group'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
} from '@tc96/primitives/menu'
import { FlowCanvas } from '@tc96/patterns/flow/canvas/composition/flow-canvas/flow-canvas'
import { FlowCanvasControls } from '@tc96/patterns/flow/canvas/composition/flow-canvas-controls/flow-canvas-controls'
import { FlowCanvasMinimap } from '@tc96/patterns/flow/canvas/composition/flow-canvas-minimap/flow-canvas-minimap'
import { flowRunSummary } from '@tc96/patterns/flow/canvas/core'
import { FlowRunCard } from '@tc96/patterns/flow/step-library/composition/flow-run-card/flow-run-card'
import { FlowStepLibrary } from '@tc96/patterns/flow/step-library/composition/step-library/step-library'
import { groupStepTypes } from '@tc96/patterns/flow/step-library/core'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { type ReactElement, useMemo } from 'react'
import { createFlowEditorHandlers } from '../shared/create-flow-editor-handlers'
import { FlowAssistant } from '../shared/flow-assistant'
import { FlowDeleteDialog } from '../shared/flow-delete-dialog'
import { FlowPageHeader } from '../shared/flow-page-header'
import { FlowPageLayout } from '../shared/flow-page-layout'
import { FlowStepInspector } from '../shared/flow-step-inspector'
import { FlowToolButton } from '../shared/flow-tool-button'
import { resolveFlowPageLabels, workflowPageLabels } from '../shared/labels'
import type { FlowEditorProps } from '../shared/types'
import { useFlowPageState } from '../shared/use-flow-page-state'

export interface Flow1Props extends FlowEditorProps {
  /** Enables the redo tool. */
  canRedo?: boolean
  /** Enables the undo tool. */
  canUndo?: boolean
  /** Called by the redo tool. */
  onRedo?: () => void
  /** Called by the undo tool. */
  onUndo?: () => void
}

/** Editor for automation workflows: a page header (breadcrumb, shortcuts, assistant, add step, run, actions menu), the step library on the left, a horizontal `FlowCanvas` with controls and minimap, the step inspector on the right and the assistant card over the canvas. Composes `FlowCanvas`, `FlowCanvasControls`, `FlowCanvasMinimap`, `FlowStepLibrary`, `FlowRunCard`, `Group` and the menu parts. It keeps only ephemeral state (inspector open, mode, tab, log filter, assistant, grid snapping, lock); steps, connections, selection and every result are props. It never fetches, persists or runs anything: the app handles each callback. Import `@xyflow/react/dist/base.css` once in the global CSS. */
export function Flow1(props: Readonly<Flow1Props>): ReactElement {
  const {
    assistant,
    breadcrumbs,
    canRedo = false,
    canUndo = false,
    className,
    connections,
    icons,
    labels: labelsProp,
    loading = false,
    logs,
    name,
    onConnect,
    onConnectionsChange,
    onCopyJson,
    onRedo,
    onRun,
    onSelectedStepChange,
    onStepsChange,
    onStepsChangeEnd,
    onUndo,
    owners,
    renderLink = renderAnchor,
    run,
    running = false,
    selectedStepId,
    stepStats,
    stepTypes,
    steps,
  } = props
  const labels = useMemo(
    () => resolveFlowPageLabels(workflowPageLabels, labelsProp),
    [labelsProp],
  )
  const state = useFlowPageState()
  const editor = createFlowEditorHandlers(props, state)
  const summary = run ?? flowRunSummary(steps)
  const groups = useMemo(() => groupStepTypes(stepTypes), [stepTypes])

  return (
    <>
      <FlowPageLayout
        canvas={
          <FlowCanvas
            connections={connections}
            direction="horizontal"
            icons={icons}
            labels={labels.canvas}
            loading={loading}
            locked={state.locked}
            onConnect={onConnect}
            onConnectionsChange={onConnectionsChange}
            onSelect={onSelectedStepChange}
            onStepAction={editor.onStepAction}
            onStepDrop={editor.onStepDrop}
            onStepsChange={onStepsChange}
            onStepsChangeEnd={onStepsChangeEnd}
            selectedStepId={selectedStepId}
            snapToGrid={state.snapToGrid}
            stepTypes={stepTypes}
            steps={steps}
          >
            <FlowCanvasControls>
              <Group>
                <FlowToolButton
                  disabled={!canUndo}
                  label={labels.undo}
                  onClick={onUndo}
                >
                  <ArrowUUpLeftIcon aria-hidden="true" />
                </FlowToolButton>
                <FlowToolButton
                  disabled={!canRedo}
                  label={labels.redo}
                  onClick={onRedo}
                >
                  <ArrowUUpRightIcon aria-hidden="true" />
                </FlowToolButton>
                <FlowToolButton
                  aria-pressed={state.locked}
                  label={labels.lock}
                  onClick={() => state.setLocked(!state.locked)}
                >
                  {state.locked ? (
                    <LockIcon aria-hidden="true" />
                  ) : (
                    <LockOpenIcon aria-hidden="true" />
                  )}
                </FlowToolButton>
              </Group>
            </FlowCanvasControls>
            <FlowCanvasMinimap />
          </FlowCanvas>
        }
        className={className}
        header={
          <FlowPageHeader
            breadcrumbs={breadcrumbs}
            labels={labels}
            name={name}
            addStepDisabled={state.locked}
            onAddStep={() => state.openInspector('create')}
            onAskAi={assistant ? () => state.setAssistantOpen(true) : undefined}
            onRun={onRun}
            renderLink={renderLink}
            running={running}
          >
            <MenuGroup>
              <MenuGroupLabel>{labels.canvasGroup}</MenuGroupLabel>
              <MenuCheckboxItem
                checked={state.snapToGrid}
                onCheckedChange={state.setSnapToGrid}
              >
                {labels.snapToGrid}
              </MenuCheckboxItem>
              <MenuItem
                disabled={state.locked}
                onClick={() => editor.tidy('horizontal')}
              >
                {labels.tidy}
              </MenuItem>
            </MenuGroup>
            {onCopyJson ? (
              <>
                <MenuSeparator />
                <MenuItem onClick={onCopyJson}>{labels.copyJson}</MenuItem>
              </>
            ) : null}
          </FlowPageHeader>
        }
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
            variant="owner"
          />
        }
        overlay={
          assistant ? (
            <FlowAssistant
              assistant={assistant}
              labels={labels}
              state={state}
            />
          ) : null
        }
        renderLibrary={(collapsed) => (
          <FlowStepLibrary
            collapsed={collapsed}
            groups={groups}
            icons={icons}
            labels={labels.library}
            loading={loading}
            disabled={state.locked}
            onAdd={editor.onLibraryAdd}
          >
            {steps.length > 0 ? (
              <FlowRunCard labels={labels.runCard} run={summary} />
            ) : null}
          </FlowStepLibrary>
        )}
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
