import {
  type FlowCanvasProps,
  type FlowConnection,
  type FlowConnectInput,
  type FlowDirection,
  type FlowInspectorTab,
  type FlowLogFilter,
  type FlowPosition,
  type FlowStep,
  type FlowStepAction,
  type FlowStepType,
  flowStepNodeSize,
  outgoingOf,
  tidyTree,
} from '@tc96/patterns'
import { useRef, useState } from 'react'

export interface FlowOwner {
  id: string
  name: string
}

export interface FlowStepValues {
  description: string
  name: string
  ownerId?: string
  path?: string
  type: string
}

export interface FlowStepPlace {
  branch?: boolean
  connection?: FlowConnection
  position?: FlowPosition
  stepId?: string
}

interface FlowEditorOptions extends Pick<
  FlowCanvasProps,
  'connections' | 'steps'
> {
  direction: FlowDirection
  owners?: readonly FlowOwner[]
  stepTypes: readonly FlowStepType[]
}

type InspectorMode = 'create' | 'edit' | 'view'

type Gap = readonly [number, number]

const addGap: Record<FlowDirection, Gap> = {
  horizontal: [64, 40],
  vertical: [48, 88],
}

const tidyGap: Record<FlowDirection, Gap> = {
  horizontal: [96, 48],
  vertical: [48, 88],
}

const touches = (stepId: string) => (connection: FlowConnection) =>
  connection.source === stepId || connection.target === stepId

const underEveryStep = (steps: readonly FlowStep[]): FlowPosition => ({
  x: Math.min(0, ...steps.map((step) => step.position.x)),
  y: Math.max(0, ...steps.map((step) => step.position.y + 160)),
})

export function useFlowEditor({
  direction,
  owners = [],
  stepTypes,
  ...initial
}: FlowEditorOptions) {
  const [steps, setSteps] = useState<FlowStep[]>(() => [...initial.steps])
  const [connections, setConnections] = useState<FlowConnection[]>(() => [
    ...initial.connections,
  ])
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null)
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const [mode, setMode] = useState<InspectorMode>('view')
  const [tab, setTab] = useState<FlowInspectorTab>('build')
  const [logFilter, setLogFilter] = useState<FlowLogFilter>('step')
  const [createPlace, setCreatePlace] = useState<FlowStepPlace>({})
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)
  const [locked, setLocked] = useState(false)
  const [snapToGrid, setSnapToGrid] = useState(false)
  const added = useRef(0)

  const selectedStep = steps.find((step) => step.id === selectedStepId)

  const openInspector = (next: InspectorMode, place: FlowStepPlace = {}) => {
    setMode(next)
    setCreatePlace(place)
    setTab('build')
    setInspectorOpen(true)
  }

  const closeInspector = () => {
    setInspectorOpen(false)
    setMode('view')
  }

  const addStep = (
    type: FlowStepType,
    { connection, position, stepId }: FlowStepPlace,
    values?: FlowStepValues,
  ) => {
    added.current += 1
    const owner = owners.find((item) => item.id === values?.ownerId)
    const step: FlowStep = {
      description: values?.description || type.description,
      id: `${type.id}-${added.current}`,
      kind: type.kind,
      name: values?.name || type.label,
      owner: owner && { name: owner.name },
      position: position ?? underEveryStep(steps),
      type: type.id,
    }
    setSelectedStepId(step.id)
    if (!stepId) {
      setSteps([...steps, step])
      return
    }
    const nextConnections: FlowConnection[] = [
      ...connections.filter((item) => item.id !== connection?.id),
      {
        id: `${stepId}-${step.id}`,
        label: connection?.label ?? (values?.path || undefined),
        source: stepId,
        target: step.id,
      },
    ]
    if (connection)
      nextConnections.push({
        id: `${step.id}-${connection.target}`,
        source: step.id,
        target: connection.target,
      })
    setConnections(nextConnections)
    setSteps(
      tidyTree([...steps, step], nextConnections, {
        direction,
        gap: addGap[direction],
        nodeSize: flowStepNodeSize,
      }),
    )
  }

  const insertStep = (type: FlowStepType, place: FlowStepPlace) => {
    if (locked) return
    if (!place.stepId || type.kind === 'trigger') {
      addStep(type, { position: place.position })
      return
    }
    const outgoing = place.branch ? [] : outgoingOf(place.stepId, connections)
    addStep(type, {
      ...place,
      connection:
        place.connection ?? (outgoing.length === 1 ? outgoing[0] : undefined),
    })
  }

  const changeStep = (stepId: string, values: FlowStepValues) => {
    const owner = owners.find((item) => item.id === values.ownerId)
    setSteps(
      steps.map((step) =>
        step.id === stepId
          ? {
              ...step,
              description: values.description,
              kind: stepTypes.find((item) => item.id === values.type)?.kind,
              name: values.name,
              owner: owner && { name: owner.name },
              type: values.type,
            }
          : step,
      ),
    )
    const incoming = connections.find((item) => item.target === stepId)
    setConnections(
      connections.map((item) =>
        item === incoming ? { ...item, label: values.path || undefined } : item,
      ),
    )
  }

  const deleteStep = (stepId: string) => {
    if (stepId === selectedStepId) closeInspector()
    setSteps(steps.filter((step) => step.id !== stepId))
    setConnections(connections.filter((item) => !touches(stepId)(item)))
    setSelectedStepId(null)
  }

  const requestDelete = (stepId: string) => {
    if (locked) return
    if (connections.some(touches(stepId))) setPendingDelete(stepId)
    else deleteStep(stepId)
  }

  return {
    closeInspector,
    connect: ({ source, target }: FlowConnectInput) =>
      setConnections([
        ...connections.filter(
          (item) => item.source !== source || item.target !== target,
        ),
        { id: `${source}-${target}`, source, target },
      ]),
    connections,
    deleteStep,
    dropStep: (
      type: FlowStepType,
      position: FlowPosition,
      connection?: FlowConnection,
    ) => insertStep(type, { connection, position, stepId: connection?.source }),
    insertStep,
    inspectorOpen,
    locked,
    logFilter,
    mode,
    pendingDelete,
    pendingDeleteConnections: pendingDelete
      ? connections.filter(touches(pendingDelete)).length
      : 0,
    pendingDeleteName:
      steps.find((step) => step.id === pendingDelete)?.name ?? '',
    requestDelete,
    runStepAction: (
      action: FlowStepAction,
      stepId: string,
      connection?: FlowConnection,
    ) => {
      if (action === 'view' || action === 'edit') {
        setSelectedStepId(stepId)
        openInspector(action)
      } else if (locked) return
      else if (action === 'add-after' || action === 'add-branch')
        openInspector('create', { connection, stepId })
      else if (action === 'delete') requestDelete(stepId)
    },
    saveStep: (values: FlowStepValues) => {
      if (mode !== 'create') {
        if (selectedStep) changeStep(selectedStep.id, values)
        setMode('view')
        return
      }
      const type = stepTypes.find((item) => item.id === values.type)
      if (locked || !type) return
      addStep(type, createPlace, values)
      closeInspector()
    },
    selectedStep,
    selectedStepId,
    setConnections,
    setLocked,
    setLogFilter,
    setMode,
    setPendingDelete,
    setSelectedStepId,
    setSnapToGrid,
    setSteps,
    setTab,
    snapToGrid,
    steps,
    tab,
    tidy: () => {
      if (locked) return
      setSteps(
        tidyTree(steps, connections, {
          direction,
          gap: tidyGap[direction],
          nodeSize: flowStepNodeSize,
        }),
      )
    },
  }
}

export type FlowEditor = ReturnType<typeof useFlowEditor>
