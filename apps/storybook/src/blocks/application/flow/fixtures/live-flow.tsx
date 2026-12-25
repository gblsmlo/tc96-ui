import type {
  FlowConnection,
  FlowStep,
} from '@tc96/blocks/application/flow/flow-1'
import type {
  FlowEditorProps,
  FlowStepAddOptions,
} from '@tc96/blocks/application/flow/shared/types'
import {
  type FlowDirection,
  type FlowStepType,
  flowStepNodeSize,
  tidyTree,
} from '@tc96/patterns/flow/canvas/core'
import { type ComponentType, useRef, useState } from 'react'

const gaps = {
  horizontal: [64, 40],
  vertical: [48, 88],
} as const satisfies Record<FlowDirection, readonly [number, number]>

const underEveryStep = (steps: readonly FlowStep[]) => ({
  x: Math.min(0, ...steps.map((step) => step.position.x)),
  y: Math.max(0, ...steps.map((step) => step.position.y + 160)),
})

function useLiveFlow(
  props: Pick<FlowEditorProps, 'connections' | 'steps'>,
  direction: FlowDirection,
) {
  const [steps, setSteps] = useState<FlowStep[]>([...props.steps])
  const [connections, setConnections] = useState<FlowConnection[]>([
    ...props.connections,
  ])
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null)
  const added = useRef(0)

  const addStep = (
    type: FlowStepType,
    { after, connection, position, values }: FlowStepAddOptions = {},
  ) => {
    added.current += 1
    const step: FlowStep = {
      description: values?.description || type.description,
      id: `${type.id}-${added.current}`,
      kind: type.kind,
      name: values?.name || type.label,
      position: position ?? underEveryStep(steps),
      type: type.id,
    }
    const next = after
      ? [
          ...connections.filter((item) => item.id !== connection?.id),
          {
            id: `${after}-${step.id}`,
            label: connection?.label,
            source: after,
            target: step.id,
          },
          ...(connection
            ? [
                {
                  id: `${step.id}-${connection.target}`,
                  source: step.id,
                  target: connection.target,
                },
              ]
            : []),
        ]
      : connections
    setConnections(next)
    setSteps(
      after
        ? tidyTree([...steps, step], next, {
            direction,
            gap: gaps[direction],
            nodeSize: flowStepNodeSize,
          })
        : [...steps, step],
    )
    setSelectedStepId(step.id)
  }

  const deleteStep = (stepId: string) => {
    setSteps(steps.filter((step) => step.id !== stepId))
    setConnections(
      connections.filter(
        (item) => item.source !== stepId && item.target !== stepId,
      ),
    )
    setSelectedStepId(null)
  }

  return {
    connections,
    onConnect: ({ source, target }: { source: string; target: string }) =>
      setConnections([
        ...connections.filter(
          (item) => item.source !== source || item.target !== target,
        ),
        { id: `${source}-${target}`, source, target },
      ]),
    onConnectionsChange: setConnections,
    onSelectedStepChange: setSelectedStepId,
    onStepAdd: addStep,
    onStepDelete: deleteStep,
    onStepsChange: setSteps,
    selectedStepId,
    steps,
  }
}

/** Holds the steps, the connections and the selection the block leaves to the app. */
export function LiveFlow<TProps extends FlowEditorProps>({
  block: Block,
  blockProps,
  direction,
}: Readonly<{
  block: ComponentType<TProps>
  blockProps: TProps
  direction: FlowDirection
}>) {
  const live = useLiveFlow(blockProps, direction)
  return (
    <Block
      {...blockProps}
      {...live}
      onStepAdd={(type, options) => {
        blockProps.onStepAdd?.(type, options)
        live.onStepAdd(type, options)
      }}
    />
  )
}
