import { PlusIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import {
  FlowCard,
  FlowCardAction,
  FlowCardDescription,
  FlowCardFooter,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardTitle,
} from '@tc96/patterns/flow-card/components/flow-card'
import { Handle, type NodeProps } from '@xyflow/react'
import { memo, type ReactElement } from 'react'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { type FlowRunStatus, flowStatusTypes } from '../core'
import { formatStepDuration, resolveStepKind } from '../lib/steps'
import { handlePositions } from '../lib/to-react-flow'
import {
  flowHandleClassName,
  flowNodeAddLeafClassName,
  flowStepNodeClassName,
} from '../lib/variants'
import { useFlowCanvasContext } from '../store/flow-canvas-context'
import type { FlowNodeType } from '../types'
import { FlowControlButton } from './flow-control-button'
import { FlowStepContextMenu } from './flow-step-context-menu'
import { FlowStepIcon } from './flow-step-icon'
import { FlowStepMenu } from './flow-step-menu'
import { FlowStepToolbar } from './flow-step-toolbar'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function FlowStepNodeView({
  data,
  selected,
}: Readonly<NodeProps<FlowNodeType>>): ReactElement {
  const { step, leaf } = data
  const { direction, labels, locked, onStepAction, stepMenu, stepTypes } =
    useFlowCanvasContext('FlowStepNode')
  const kind = resolveStepKind(step, stepTypes)
  const status: FlowRunStatus = step.run?.status ?? 'not-run'
  const positions = handlePositions(direction)
  const vertical = direction === 'vertical'
  const duration =
    step.run?.durationMs === undefined
      ? undefined
      : formatStepDuration(step.run.durationMs)
  const measure = vertical
    ? (step.run?.metrics?.join(' · ') ?? duration)
    : duration

  return (
    <>
      <FlowStepToolbar step={step} visible={selected} />
      <FlowStepContextMenu
        className="w-64"
        data-kind={kind}
        data-slot="flow-step-node"
        data-status={status}
        step={step}
      >
        <FlowCard className={flowStepNodeClassName} selected={selected}>
          <FlowCardHeader>
            <FlowStepIcon aria-hidden="true" kind={kind} step={step} />
            <FlowCardHeading>
              <FlowCardTitle>{step.name}</FlowCardTitle>
              {step.description ? (
                <FlowCardDescription>{step.description}</FlowCardDescription>
              ) : null}
            </FlowCardHeading>
            {stepMenu ? (
              <FlowCardAction>
                <FlowStepMenu step={step} />
              </FlowCardAction>
            ) : null}
          </FlowCardHeader>
          <FlowCardFooter>
            <StatusBadge status={flowStatusTypes[status]}>
              {labels.statuses[status]}
            </StatusBadge>
            {measure ? (
              <span className="min-w-0 truncate text-muted-foreground tabular-nums">
                {measure}
              </span>
            ) : null}
            {step.owner ? (
              <Avatar className="ms-auto" size="sm">
                {step.owner.avatarUrl ? (
                  <AvatarImage alt="" src={step.owner.avatarUrl} />
                ) : null}
                <AvatarFallback>{initials(step.owner.name)}</AvatarFallback>
              </Avatar>
            ) : null}
          </FlowCardFooter>
        </FlowCard>
      </FlowStepContextMenu>
      {kind === 'trigger' ? null : (
        <Handle
          role="button"
          aria-label={labels.targetHandle(step.name)}
          className={flowHandleClassName}
          position={positions.target}
          type="target"
        />
      )}
      <Handle
        role="button"
        aria-label={labels.sourceHandle(step.name)}
        className={flowHandleClassName}
        position={positions.source}
        type="source"
      />
      {vertical && leaf ? (
        <div className={flowNodeAddLeafClassName}>
          <FlowControlButton
            disabled={locked}
            label={labels.addAfterLeaf(step.name)}
            onClick={() => onStepAction?.('add-after', step.id)}
            size="icon-sm"
            tooltip={labels.menuActions['add-after']}
            variant="outline"
          >
            <PlusIcon aria-hidden="true" />
          </FlowControlButton>
        </div>
      ) : null}
    </>
  )
}

export const FlowStepNode = memo(FlowStepNodeView)
