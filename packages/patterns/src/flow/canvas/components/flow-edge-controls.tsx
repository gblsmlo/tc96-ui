import { PlusIcon, XIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import type { FlowConnection } from '../core'
import {
  flowEdgeButtonClassName,
  flowEdgeControlsClassName,
  flowEdgeRemoveClassName,
} from '../lib/variants'
import { useFlowCanvasContext } from '../store/flow-canvas-context'
import { FlowControlButton } from './flow-control-button'

export function FlowEdgeControls({
  connection,
}: Readonly<{ connection: FlowConnection }>): ReactElement {
  const { connections, labels, locked, onConnectionsChange, onStepAction } =
    useFlowCanvasContext('FlowEdgeControls')
  return (
    <div className={flowEdgeControlsClassName} data-slot="flow-edge-controls">
      <span className={flowEdgeButtonClassName}>
        <FlowControlButton
          disabled={locked}
          label={labels.edgeAdd(connection.label)}
          onClick={() =>
            onStepAction?.('add-after', connection.source, connection)
          }
          size="icon-sm"
          variant="outline"
        >
          <PlusIcon aria-hidden="true" />
        </FlowControlButton>
      </span>
      <span className={flowEdgeRemoveClassName}>
        <span className={flowEdgeButtonClassName}>
          <FlowControlButton
            disabled={locked}
            label={labels.edgeRemove(connection.label)}
            onClick={() =>
              onConnectionsChange?.(
                connections.filter((item) => item.id !== connection.id),
              )
            }
            size="icon-sm"
            variant="outline"
          >
            <XIcon aria-hidden="true" />
          </FlowControlButton>
        </span>
      </span>
    </div>
  )
}
