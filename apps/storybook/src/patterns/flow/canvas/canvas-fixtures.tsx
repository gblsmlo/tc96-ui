import {
  ChatIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  ListPlusIcon,
  LockIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowConnection,
  type FlowDirection,
  FlowShortcutsPopover,
  type FlowStep,
  type FlowStepType,
} from '@tc96/patterns'
import { Toggle } from '@tc96/primitives/toggle'
import { type ReactNode, useState } from 'react'
import {
  flowCanvasPtBr,
  flowShortcutsPopoverPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'
import {
  leadRoutingConnections,
  leadRoutingIn,
  leadRoutingStepTypes,
} from './canvas-data'

export interface FlowCanvasStoryArgs {
  controls: boolean
  direction: FlowDirection
  edgeControls: boolean
  empty: boolean
  loading: boolean
  locked: boolean
  minimap: boolean
  shortcuts: boolean
  stepMenu: boolean
  stepSelected: boolean
}

export const flowCanvasArgs: FlowCanvasStoryArgs = {
  controls: true,
  direction: 'horizontal',
  edgeControls: false,
  empty: false,
  loading: false,
  locked: false,
  minimap: true,
  shortcuts: true,
  stepMenu: false,
  stepSelected: false,
}

export const flowCanvasArgTypes = {
  direction: {
    control: 'inline-radio',
    options: ['horizontal', 'vertical'],
  },
} as const

export const fullScreen = {
  docs: { story: { height: '48rem', inline: false } },
  layout: 'fullscreen',
} as const

export const CanvasFrame: Decorator = (Story) => (
  <div className="h-dvh w-full overflow-hidden">
    <Story />
  </div>
)

export const leadRoutingIcons: Record<string, ReactNode> = {
  crm: <UserPlusIcon aria-hidden="true" />,
  email: <EnvelopeSimpleIcon aria-hidden="true" />,
  form: <FileTextIcon aria-hidden="true" />,
  list: <ListPlusIcon aria-hidden="true" />,
  slack: <ChatIcon aria-hidden="true" />,
}

function useFlowState(
  initialSteps: readonly FlowStep[],
  initialConnections: readonly FlowConnection[],
  initialSelectedStepId: string | null = null,
) {
  const [steps, setSteps] = useState<FlowStep[]>(() => [...initialSteps])
  const [connections, setConnections] = useState<FlowConnection[]>(() => [
    ...initialConnections,
  ])
  const [selectedStepId, setSelectedStepId] = useState<string | null>(
    initialSelectedStepId,
  )

  const addStep = (type: FlowStepType, position: { x: number; y: number }) => {
    const id = `${type.id}-${steps.length + 1}`
    setSteps([
      ...steps,
      { id, kind: type.kind, name: type.label, position, type: type.id },
    ])
    setSelectedStepId(id)
  }

  const connect = (source: string, target: string) => {
    if (
      connections.some(
        (item) => item.source === source && item.target === target,
      )
    )
      return
    setConnections([
      ...connections,
      { id: `${source}-${target}`, source, target },
    ])
  }

  const remove = (stepId: string) => {
    setSteps(steps.filter((step) => step.id !== stepId))
    setConnections(
      connections.filter(
        (item) => item.source !== stepId && item.target !== stepId,
      ),
    )
    setSelectedStepId(null)
  }

  return {
    addStep,
    connect,
    connections,
    remove,
    selectedStepId,
    setConnections,
    setSelectedStepId,
    setSteps,
    steps,
  }
}

export const LockToggle = ({
  locked,
  onLockedChange,
}: Readonly<{
  locked: boolean
  onLockedChange: (locked: boolean) => void
}>) => (
  <Toggle
    aria-label="Travar canvas"
    onPressedChange={onLockedChange}
    pressed={locked}
    size="sm"
    variant="outline"
  >
    <LockIcon aria-hidden="true" />
  </Toggle>
)

const SampleCanvas = ({
  controls,
  direction,
  edgeControls,
  empty,
  loading,
  locked: initialLocked,
  minimap,
  shortcuts,
  stepMenu,
  stepSelected,
}: Readonly<FlowCanvasStoryArgs>) => {
  const flow = useFlowState(
    empty ? [] : leadRoutingIn(direction),
    empty ? [] : leadRoutingConnections,
    stepSelected ? 'qualified' : null,
  )
  const [locked, setLocked] = useState(initialLocked)

  return (
    <FlowCanvas
      {...flowCanvasPtBr}
      connections={flow.connections}
      direction={direction}
      edgeControls={edgeControls || undefined}
      icons={leadRoutingIcons}
      loading={loading}
      locked={locked}
      onConnect={({ source, target }) => flow.connect(source, target)}
      onConnectionsChange={flow.setConnections}
      onSelect={flow.setSelectedStepId}
      onStepAction={(action, stepId) => {
        if (action === 'delete') flow.remove(stepId)
      }}
      onStepDrop={flow.addStep}
      onStepsChange={flow.setSteps}
      selectedStepId={flow.selectedStepId}
      stepMenu={stepMenu || undefined}
      stepTypes={leadRoutingStepTypes}
      steps={flow.steps}
    >
      {controls ? (
        <FlowCanvasControls>
          <LockToggle locked={locked} onLockedChange={setLocked} />
          {shortcuts ? (
            <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />
          ) : null}
        </FlowCanvasControls>
      ) : null}
      {minimap ? <FlowCanvasMinimap /> : null}
    </FlowCanvas>
  )
}

export const ComposedFlowCanvas = (args: Readonly<FlowCanvasStoryArgs>) => (
  <SampleCanvas
    key={[args.direction, args.empty, args.locked, args.stepSelected].join()}
    {...args}
  />
)
