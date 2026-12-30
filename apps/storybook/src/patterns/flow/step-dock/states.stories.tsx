import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowConnection,
  FlowShortcutsPopover,
  type FlowStep,
  FlowStepDock,
  type FlowStepType,
} from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  leadRoutingConnections,
  leadRoutingIcons,
  leadRoutingSteps,
  leadRoutingStepTypes,
} from '../../../blocks/application/flow/fixtures/lead-routing'
import { CanvasFrame, fullScreen } from '../canvas/canvas-fixtures'
import {
  flowCanvasLabels,
  flowShortcutsLabels,
  flowStepDockLabels,
} from '../fixtures/flow-texts.ts'
import {
  stepDockControls,
  stepDockGroupIcons,
  stepDockGroups,
} from './step-dock-fixtures'

const meta = preview.meta({
  args: {
    groupIcons: stepDockGroupIcons,
    groups: stepDockGroups,
    icons: leadRoutingIcons,
    labels: flowStepDockLabels,
    onPick: fn(),
  },
  component: FlowStepDock,
  decorators: [CanvasFrame],
  parameters: {
    ...fullScreen,
    controls: stepDockControls,
  },
  render: function Render({ onPick, ...args }) {
    const [steps, setSteps] = useState<readonly FlowStep[]>(leadRoutingSteps)
    const [connections, setConnections] = useState<readonly FlowConnection[]>(
      leadRoutingConnections,
    )
    const [selectedStepId, setSelectedStepId] = useState<string | null>(null)
    const [placing, setPlacing] = useState<FlowStepType | null>(null)
    return (
      <FlowCanvas
        connections={connections}
        icons={args.icons}
        labels={flowCanvasLabels}
        locked={args.disabled}
        onConnectionsChange={setConnections}
        onPlacingChange={setPlacing}
        onSelect={setSelectedStepId}
        onStepDrop={(type, position, connection) => {
          const id = `${type.id}-${steps.length + 1}`
          setSteps([
            ...steps,
            {
              description: type.description,
              id,
              kind: type.kind,
              name: type.label,
              position,
              type: type.id,
            },
          ])
          if (connection)
            setConnections([
              ...connections.filter((item) => item.id !== connection.id),
              { ...connection, id: `${connection.source}-${id}`, target: id },
              {
                id: `${id}-${connection.target}`,
                source: id,
                target: connection.target,
              },
            ])
          setSelectedStepId(id)
        }}
        onStepsChange={setSteps}
        placing={placing}
        selectedStepId={selectedStepId}
        stepTypes={leadRoutingStepTypes}
        steps={steps}
      >
        <FlowStepDock
          {...args}
          onPick={(type) => {
            setPlacing(type)
            onPick(type)
          }}
        />
        <FlowCanvasControls>
          <FlowShortcutsPopover labels={flowShortcutsLabels} />
        </FlowCanvasControls>
        <FlowCanvasMinimap />
      </FlowCanvas>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Dock/States',
})

/** For a flow the user may see and not change. */
export const Disabled = meta.story({ args: { disabled: true } })
