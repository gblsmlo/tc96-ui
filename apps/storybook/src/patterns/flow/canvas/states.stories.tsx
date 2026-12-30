import { LockIcon } from '@phosphor-icons/react'
import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowConnection,
  FlowShortcutsPopover,
  type FlowStep,
} from '@tc96/patterns'
import { Toggle } from '@tc96/primitives/toggle'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  flowCanvasLabels,
  flowShortcutsLabels,
} from '../fixtures/flow-texts.ts'
import {
  leadRoutingConnections,
  leadRoutingIn,
  leadRoutingStepTypes,
} from './canvas-data'
import {
  CanvasFrame,
  flowCanvasControls,
  fullScreen,
  leadRoutingIcons,
} from './canvas-fixtures'

const meta = preview.meta({
  args: {
    connections: leadRoutingConnections,
    icons: leadRoutingIcons,
    labels: flowCanvasLabels,
    stepTypes: leadRoutingStepTypes,
    steps: leadRoutingIn('horizontal'),
  },
  component: FlowCanvas,
  decorators: [CanvasFrame],
  parameters: {
    ...fullScreen,
    controls: flowCanvasControls,
  },
  render: function Render(args) {
    const [steps, setSteps] = useState<readonly FlowStep[]>(args.steps)
    const [connections, setConnections] = useState<readonly FlowConnection[]>(
      args.connections,
    )
    const [selectedStepId, setSelectedStepId] = useState<string | null>(null)
    const [locked, setLocked] = useState(false)
    return (
      <FlowCanvas
        {...args}
        connections={connections}
        locked={locked}
        onConnect={({ source, target }) =>
          setConnections((current) =>
            current.some(
              (item) => item.source === source && item.target === target,
            )
              ? current
              : [...current, { id: `${source}-${target}`, source, target }],
          )
        }
        onConnectionsChange={setConnections}
        onSelect={setSelectedStepId}
        onStepAction={(action, stepId) => {
          if (action !== 'delete') return
          setSteps((current) => current.filter((step) => step.id !== stepId))
          setConnections((current) =>
            current.filter(
              (item) => item.source !== stepId && item.target !== stepId,
            ),
          )
          setSelectedStepId(null)
        }}
        onStepsChange={setSteps}
        selectedStepId={selectedStepId}
        steps={steps}
      >
        <FlowCanvasControls>
          <Toggle
            aria-label="Travar canvas"
            onPressedChange={setLocked}
            pressed={locked}
            size="sm"
            variant="outline"
          >
            <LockIcon aria-hidden="true" />
          </Toggle>
          <FlowShortcutsPopover labels={flowShortcutsLabels} />
        </FlowCanvasControls>
        <FlowCanvasMinimap />
      </FlowCanvas>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Canvas/States',
})

/** The flow is on its way; no step can be moved yet. */
export const Loading = meta.story({ args: { loading: true } })

/** The flow has no step; the message says how to add the first. */
export const Empty = meta.story({ args: { connections: [], steps: [] } })
