import {
  FlowCard,
  FlowCardDescription,
  FlowCardFooter,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardTitle,
} from '@tc96/patterns/flow-card/components/flow-card'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import type { ReactPortal, Ref } from 'react'
import { createPortal } from 'react-dom'
import { type FlowStepType, flowStatusTypes } from '../core'
import {
  flowDragPreviewClassName,
  flowDragPreviewLayerClassName,
} from '../lib/variants'
import { useFlowCanvasContext } from '../store/flow-canvas-context'
import { FlowStepIcon } from './flow-step-icon'

export function FlowDragPreview({
  ref,
  type,
}: Readonly<{ ref: Ref<HTMLDivElement>; type: FlowStepType }>): ReactPortal {
  const { labels } = useFlowCanvasContext('FlowDragPreview')
  return createPortal(
    <div
      aria-hidden="true"
      className={flowDragPreviewLayerClassName}
      data-slot="flow-drag-preview"
    >
      <div className={flowDragPreviewClassName} ref={ref}>
        <FlowCard selected>
          <FlowCardHeader>
            <FlowStepIcon
              kind={type.kind ?? 'action'}
              step={{
                id: type.id,
                name: type.label,
                position: { x: 0, y: 0 },
                type: type.id,
              }}
            />
            <FlowCardHeading>
              <FlowCardTitle>{type.label}</FlowCardTitle>
              {type.description ? (
                <FlowCardDescription>{type.description}</FlowCardDescription>
              ) : null}
            </FlowCardHeading>
          </FlowCardHeader>
          <FlowCardFooter>
            <StatusBadge status={flowStatusTypes['not-run']}>
              {labels.statuses['not-run']}
            </StatusBadge>
          </FlowCardFooter>
        </FlowCard>
      </div>
    </div>,
    document.body,
  )
}
