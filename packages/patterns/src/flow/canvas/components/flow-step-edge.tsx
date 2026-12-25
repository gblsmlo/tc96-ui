import { cn } from '@tc96/utils'
import { Badge } from '@tc96/primitives/badge'
import {
  BaseEdge,
  EdgeLabelRenderer,
  type EdgeProps,
  getSmoothStepPath,
} from '@xyflow/react'
import type { ReactElement } from 'react'
import {
  flowEdgeLabelClassName,
  flowEdgePathVariants,
  flowEdgeSurfaceClassName,
} from '../lib/variants'
import { useFlowCanvasContext } from '../store/flow-canvas-context'
import type { FlowEdgeType } from '../types'
import { FlowEdgeControls } from './flow-edge-controls'
import { FlowInsertPoint } from './flow-insert-point'

export function FlowStepEdge({
  data,
  id,
  markerEnd,
  sourcePosition,
  sourceX,
  sourceY,
  targetPosition,
  targetX,
  targetY,
}: Readonly<EdgeProps<FlowEdgeType>>): ReactElement {
  const { dragged, edgeControls } = useFlowCanvasContext('FlowStepEdge')
  const connection = data?.connection
  const [path, labelX, labelY] = getSmoothStepPath({
    borderRadius: 12,
    sourcePosition,
    sourceX,
    sourceY,
    targetPosition,
    targetX,
    targetY,
  })
  const label = connection?.label
  const insertable = dragged !== null && dragged.type.kind !== 'trigger'
  return (
    <>
      <BaseEdge
        className={flowEdgePathVariants({ taken: connection?.taken === true })}
        id={id}
        interactionWidth={20}
        markerEnd={markerEnd}
        path={path}
      />
      {connection && (label || edgeControls || insertable) ? (
        <EdgeLabelRenderer>
          <div
            className={cn(
              flowEdgeLabelClassName,
              dragged && 'pointer-events-none',
            )}
            data-connection={connection.id}
            data-slot="flow-step-edge-label"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            }}
          >
            {label ? (
              <Badge
                className={cn('max-w-32 truncate', flowEdgeSurfaceClassName)}
                variant="outline"
              >
                {label}
              </Badge>
            ) : null}
            {edgeControls ? <FlowEdgeControls connection={connection} /> : null}
            {insertable ? (
              <FlowInsertPoint
                active={dragged.connectionId === connection.id}
                beside={Boolean(label || edgeControls)}
              />
            ) : null}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  )
}
