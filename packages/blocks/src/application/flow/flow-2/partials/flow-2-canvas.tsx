'use client'

import { PlusIcon, TreeStructureIcon } from '@phosphor-icons/react'
import { FlowShortcutsPopover } from '@tc96/patterns/flow/canvas/components/flow-shortcuts-popover'
import { FlowCanvas } from '@tc96/patterns/flow/canvas/composition/flow-canvas/flow-canvas'
import { FlowCanvasControls } from '@tc96/patterns/flow/canvas/composition/flow-canvas-controls/flow-canvas-controls'
import type { FlowConnection } from '@tc96/patterns/flow/canvas/core'
import { type ComponentProps, type ReactElement, useRef } from 'react'
import { FlowToolButton } from '../../shared/flow-tool-button'
import type { FlowPageLabels, FlowStepInsertion } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2CanvasProps extends Omit<
  ComponentProps<typeof FlowCanvas>,
  'children' | 'direction' | 'labels' | 'onPaneDoubleClick'
> {
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Disables Add step and Arrange tree. */
  locked?: boolean
  /** Called when the user asks for a step on a connection, after a step, on the empty canvas or from the controls, where it goes after the selected step. */
  onInsert: (insertion: FlowStepInsertion) => void
  /** Called by Arrange tree. */
  onTidy: () => void
}

/** Vertical `FlowCanvas` of `Flow2` with Add step, Arrange tree and the shortcuts in its controls; every way to add a step goes out by `onInsert` with the place it was asked from. */
export function Flow2Canvas({
  labels = flow2Labels,
  locked = false,
  onInsert,
  onStepAction,
  onTidy,
  selectedStepId,
  ...canvas
}: Readonly<Flow2CanvasProps>): ReactElement {
  const root = useRef<HTMLDivElement>(null)

  const anchorOf = (stepId: string, connection?: FlowConnection) =>
    root.current?.querySelector(
      connection
        ? `[data-slot="flow-step-edge-label"][data-connection="${CSS.escape(connection.id)}"]`
        : `.react-flow__node[data-id="${CSS.escape(stepId)}"]`,
    ) ?? root.current

  return (
    <div className="size-full" ref={root}>
      <FlowCanvas
        {...canvas}
        direction="vertical"
        labels={labels.canvas}
        locked={locked}
        selectedStepId={selectedStepId}
        onPaneDoubleClick={(position, { x, y }) =>
          onInsert({
            anchor: { getBoundingClientRect: () => new DOMRect(x, y, 0, 0) },
            position,
          })
        }
        onStepAction={(action, stepId, connection) => {
          if (action === 'add-after' || action === 'add-branch')
            onInsert({
              anchor: anchorOf(stepId, connection),
              branch: action === 'add-branch',
              connection,
              stepId,
            })
          else onStepAction?.(action, stepId, connection)
        }}
      >
        <FlowCanvasControls>
          <FlowToolButton
            disabled={locked}
            label={labels.addStep}
            onClick={(event) =>
              onInsert({
                anchor: event.currentTarget,
                fromControls: true,
                stepId: selectedStepId ?? undefined,
              })
            }
            size="sm"
          >
            <PlusIcon aria-hidden="true" />
            {labels.addStep}
          </FlowToolButton>
          <FlowToolButton
            disabled={locked}
            label={labels.organizeTree}
            onClick={onTidy}
            size="sm"
          >
            <TreeStructureIcon aria-hidden="true" />
            {labels.organizeTree}
          </FlowToolButton>
          <FlowShortcutsPopover labels={labels.shortcuts} />
        </FlowCanvasControls>
      </FlowCanvas>
    </div>
  )
}
