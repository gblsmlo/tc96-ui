import {
  CalendarBlankIcon,
  ChatsCircleIcon,
  DatabaseIcon,
  GitBranchIcon,
  LightningIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowConnection,
  type FlowPosition,
  FlowShortcutsPopover,
  type FlowStep,
  FlowStepDock,
  type FlowStepType,
  groupStepTypes,
} from '@tc96/patterns'
import { type ReactNode, useRef, useState } from 'react'
import {
  leadRoutingConnections,
  leadRoutingIcons,
  leadRoutingSteps,
  leadRoutingStepTypes,
} from '../../../blocks/application/flow/fixtures/lead-routing'
import {
  flowCanvasPtBr,
  flowShortcutsPopoverPtBr,
  flowStepDockPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'

export interface StepDockStoryArgs {
  disabled: boolean
  onPick?: (type: FlowStepType) => void
  onStepDrop?: (
    type: FlowStepType,
    position: FlowPosition,
    connection?: FlowConnection,
  ) => void
}

export const stepDockArgs: StepDockStoryArgs = { disabled: false }

export const stepDockGroups = groupStepTypes(leadRoutingStepTypes)

const groupIcons: Record<string, ReactNode> = {
  Agenda: <CalendarBlankIcon aria-hidden="true" />,
  Comunicação: <ChatsCircleIcon aria-hidden="true" />,
  Dados: <UsersIcon aria-hidden="true" />,
  Database: <DatabaseIcon aria-hidden="true" />,
  Fluxo: <GitBranchIcon aria-hidden="true" />,
  Gatilhos: <LightningIcon aria-hidden="true" />,
}

function useDockFlow() {
  const [steps, setSteps] = useState<FlowStep[]>(leadRoutingSteps)
  const [connections, setConnections] = useState<FlowConnection[]>(
    leadRoutingConnections,
  )
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null)
  const added = useRef(0)

  const addStep = (
    type: FlowStepType,
    position: FlowPosition,
    connection?: FlowConnection,
  ) => {
    added.current += 1
    const id = `${type.id}-${added.current}`
    setSteps((current) => [
      ...current,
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
      setConnections((current) => [
        ...current.filter((item) => item.id !== connection.id),
        { ...connection, id: `${connection.source}-${id}`, target: id },
        {
          id: `${id}-${connection.target}`,
          source: id,
          target: connection.target,
        },
      ])
    setSelectedStepId(id)
  }

  return {
    addStep,
    connections,
    selectedStepId,
    setConnections,
    setSelectedStepId,
    setSteps,
    steps,
  }
}

export const ComposedStepDock = ({
  disabled,
  onPick,
  onStepDrop,
}: Readonly<StepDockStoryArgs>) => {
  const flow = useDockFlow()
  const [placing, setPlacing] = useState<FlowStepType | null>(null)

  return (
    <div className="h-dvh w-full overflow-hidden">
      <FlowCanvas
        {...flowCanvasPtBr}
        connections={flow.connections}
        icons={leadRoutingIcons}
        locked={disabled}
        onConnectionsChange={flow.setConnections}
        onPlacingChange={setPlacing}
        onSelect={flow.setSelectedStepId}
        onStepDrop={(...step) => {
          onStepDrop?.(...step)
          flow.addStep(...step)
        }}
        onStepsChange={flow.setSteps}
        placing={placing}
        selectedStepId={flow.selectedStepId}
        stepTypes={leadRoutingStepTypes}
        steps={flow.steps}
      >
        <FlowStepDock
          {...flowStepDockPtBr}
          disabled={disabled}
          groupIcons={groupIcons}
          groups={stepDockGroups}
          icons={leadRoutingIcons}
          onPick={(type) => {
            onPick?.(type)
            setPlacing(type)
          }}
        />
        <FlowCanvasControls>
          <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />
        </FlowCanvasControls>
        <FlowCanvasMinimap />
      </FlowCanvas>
    </div>
  )
}
