'use client'

import { cn } from '@tc96/utils'
import {
  Background,
  BackgroundVariant,
  type NodeChange,
  ReactFlow,
  type ReactFlowProps,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react'
import {
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { FlowCanvasEmpty } from '../../components/flow-canvas-empty'
import { FlowDragPreview } from '../../components/flow-drag-preview'
import { FlowPlacingBar } from '../../components/flow-placing-bar'
import { FlowStepEdge } from '../../components/flow-step-edge'
import { FlowStepNode } from '../../components/flow-step-node'
import type { FlowConnection, FlowStepAction, FlowStepType } from '../../core'
import { useFlowDrop } from '../../hooks/use-flow-drop'
import { useFlowPlacing } from '../../hooks/use-flow-placing'
import { useFlowShortcuts } from '../../hooks/use-flow-shortcuts'
import { useRevealAddedStep } from '../../hooks/use-reveal-added-step'
import { useStepPointer } from '../../hooks/use-step-pointer'
import { centeredStepPosition } from '../../lib/drop-target'
import { resolveStepKind, resolveStepTypeLabel } from '../../lib/steps'
import {
  connectionFromReactFlow,
  endsDrag,
  type MeasuredSizes,
  measuredFromChanges,
  moveSteps,
  selectionFromChanges,
  toEdges,
  toNodes,
} from '../../lib/to-react-flow'
import {
  flowCanvasClassName,
  flowCanvasFlowClassName,
} from '../../lib/variants'
import {
  FlowCanvasContext,
  type FlowCanvasContextValue,
} from '../../store/flow-canvas-context'
import type {
  FlowCanvasMode,
  FlowCanvasProps,
  FlowNodeType,
  FlowPosition,
} from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'
import { defaultFlowCanvasLabels } from '../../lib/labels'

const nodeTypes = { step: FlowStepNode }
const edgeTypes = { step: FlowStepEdge }
const gridSize: [number, number] = [16, 16]
const fitViewOptions = { padding: 0.2 }
const panOnDragButtons = [1, 2]
const emptyStepTypes: readonly FlowStepType[] = []
const emptyIcons: Record<string, ReactNode> = {}

function FlowCanvasContent({
  children,
  className,
  connections,
  direction = 'horizontal',
  edgeControls,
  icons,
  labels: labelsProp,
  loading = false,
  locked = false,
  onConnect,
  onConnectionsChange,
  onPaneDoubleClick,
  onPlacingChange,
  onSelect,
  onStepAction,
  onStepDrop,
  onStepsChange,
  onStepsChangeEnd,
  placing = null,
  selectedStepId = null,
  snapToGrid = false,
  stepMenu,
  stepTypes,
  steps,
}: Readonly<FlowCanvasProps>): ReactElement {
  const texts = usePatternTexts('flowCanvas', defaultFlowCanvasLabels)
  const [modeState, setMode] = useState<FlowCanvasMode>('select')
  const mode: FlowCanvasMode = locked ? 'select' : modeState
  const canvas = useRef<HTMLElement>(null)
  const { screenToFlowPosition } = useReactFlow()
  const [measured, setMeasured] = useState<MeasuredSizes>({})
  const labels = useMemo(
    () => ({ ...texts, ...labelsProp }),
    [labelsProp, texts],
  )
  const ariaLabelConfig = useMemo<ReactFlowProps['ariaLabelConfig']>(
    () => ({
      'edge.a11yDescription.default': labels.edgeInstructions,
      'node.a11yDescription.ariaLiveMessage': ({ direction, x, y }) =>
        labels.stepMoved(direction, x, y),
      'node.a11yDescription.default': labels.stepInstructions,
      'node.a11yDescription.keyboardDisabled': labels.stepLockedInstructions,
    }),
    [labels],
  )
  const types = stepTypes ?? emptyStepTypes
  const vertical = direction === 'vertical'
  const selected = useRef<string | null>(selectedStepId)
  const latest = useRef({
    onConnect,
    onConnectionsChange,
    onSelect,
    onStepAction,
    onStepDrop,
    onStepsChange,
    onStepsChangeEnd,
  })

  useLayoutEffect(() => {
    selected.current = selectedStepId
    latest.current = {
      onConnect,
      onConnectionsChange,
      onSelect,
      onStepAction,
      onStepDrop,
      onStepsChange,
      onStepsChangeEnd,
    }
  })

  const handleConnectionsChange = useCallback(
    (next: FlowConnection[]) => latest.current.onConnectionsChange?.(next),
    [],
  )
  const handleStepAction = useCallback(
    (action: FlowStepAction, stepId: string, connection?: FlowConnection) => {
      const { onStepAction: act } = latest.current
      if (connection) act?.(action, stepId, connection)
      else act?.(action, stepId)
    },
    [],
  )
  const handleStepDrop = useCallback(
    (
      type: FlowStepType,
      position: FlowPosition,
      connection?: FlowConnection,
    ) => {
      const { onStepDrop: drop } = latest.current
      if (connection) drop?.(type, position, connection)
      else drop?.(type, position)
    },
    [],
  )
  const emitSelect = useCallback((id: string | null) => {
    if (id === selected.current) return
    selected.current = id
    latest.current.onSelect?.(id)
  }, [])

  const nodes = useMemo(
    () =>
      loading
        ? []
        : toNodes(steps, {
            connections,
            describe: (step) =>
              labels.stepName(
                step.name,
                resolveStepTypeLabel(step, types),
                labels.statuses[step.run?.status ?? 'not-run'],
              ),
            direction,
            measured,
            roleDescription: labels.stepRoleDescription,
            selectedStepId,
          }),
    [
      connections,
      direction,
      labels,
      loading,
      measured,
      selectedStepId,
      steps,
      types,
    ],
  )
  const edges = useMemo(
    () => (loading ? [] : toEdges(connections)),
    [connections, loading],
  )

  const onNodesChange = useCallback(
    (changes: NodeChange<FlowNodeType>[]) => {
      setMeasured((current) => measuredFromChanges(current, changes))
      const moved = moveSteps(steps, changes)
      if (moved) latest.current.onStepsChange?.(moved)
      if (moved && endsDrag(changes)) latest.current.onStepsChangeEnd?.(moved)
      const selection = selectionFromChanges(changes, selected.current)
      if (selection.changed) emitSelect(selection.id)
    },
    [emitSelect, steps],
  )

  const selectedStep = steps.find((step) => step.id === selectedStepId)
  const onDelete = useCallback(() => {
    if (!selectedStep || locked) return
    if (resolveStepKind(selectedStep, types) === 'trigger') return
    handleStepAction('delete', selectedStep.id)
  }, [handleStepAction, locked, selectedStep, types])

  const onKeyDown = useFlowShortcuts({ onDelete, onMode: setMode })
  const pointer = useStepPointer({
    canvas,
    connections,
    direction,
    grid: snapToGrid ? gridSize : undefined,
    measured,
    onStepDrop: handleStepDrop,
    steps,
  })
  const {
    dragged: held,
    onDragOver,
    onDrop,
  } = useFlowDrop({ disabled: locked || loading, pointer })
  const { onClickCapture, onPressCapture, placeAtCenter, placed } =
    useFlowPlacing({
      canvas,
      onPlacingChange,
      pointer,
      type: locked || loading ? null : placing,
    })
  const dragged = held ?? placed
  useRevealAddedStep({ canvas, measured, steps })
  const onDoubleClick = (event: MouseEvent) => {
    if (!onPaneDoubleClick || locked || loading) return
    if (!(event.target as Element).matches('.react-flow__pane')) return
    const pointer = { x: event.clientX, y: event.clientY }
    onPaneDoubleClick(
      centeredStepPosition(
        screenToFlowPosition(pointer, { snapToGrid: false }),
        snapToGrid ? gridSize : undefined,
      ),
      pointer,
    )
  }

  const context = useMemo<FlowCanvasContextValue>(
    () => ({
      connections,
      direction,
      dragged,
      edgeControls: edgeControls ?? vertical,
      icons: icons ?? emptyIcons,
      labels,
      locked,
      mode,
      onConnectionsChange: handleConnectionsChange,
      onStepAction: handleStepAction,
      setMode,
      stepMenu: stepMenu ?? vertical,
      stepTypes: types,
    }),
    [
      connections,
      direction,
      dragged,
      edgeControls,
      icons,
      labels,
      locked,
      mode,
      handleConnectionsChange,
      handleStepAction,
      stepMenu,
      types,
      vertical,
    ],
  )

  return (
    <FlowCanvasContext.Provider value={context}>
      <section
        aria-busy={loading || undefined}
        aria-label={labels.canvas}
        className={cn(flowCanvasClassName, className)}
        data-direction={direction}
        data-locked={locked || undefined}
        data-mode={mode}
        data-placing={placed ? '' : undefined}
        data-slot="flow-canvas"
        onClickCapture={onClickCapture}
        onDoubleClick={onDoubleClick}
        onKeyDown={onKeyDown}
        onMouseDownCapture={onPressCapture}
        onPointerDownCapture={onPressCapture}
        ref={canvas}
        tabIndex={-1}
      >
        <ReactFlow<FlowNodeType>
          ariaLabelConfig={ariaLabelConfig}
          attributionPosition="bottom-center"
          className={flowCanvasFlowClassName}
          deleteKeyCode={null}
          edges={edges}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={fitViewOptions}
          isValidConnection={(connection) =>
            connection.source !== connection.target
          }
          maxZoom={2}
          minZoom={0.25}
          multiSelectionKeyCode={null}
          nodes={nodes}
          nodesConnectable={!locked}
          nodesDraggable={!locked && mode === 'select'}
          nodeTypes={nodeTypes}
          onConnect={(connection) =>
            latest.current.onConnect?.(connectionFromReactFlow(connection))
          }
          onDragEnter={onDragOver}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={(_, node) => emitSelect(node.id)}
          onNodesChange={onNodesChange}
          onPaneClick={() => emitSelect(null)}
          panOnDrag={mode === 'pan' ? true : panOnDragButtons}
          selectionOnDrag={mode === 'select'}
          snapGrid={gridSize}
          snapToGrid={snapToGrid}
          zoomOnDoubleClick={false}
        >
          <Background gap={16} size={1.5} variant={BackgroundVariant.Dots} />
          {children}
          {placed ? (
            <FlowPlacingBar
              canvas={canvas}
              name={placed.type.label}
              onCancel={() => onPlacingChange?.(null)}
              onPlaceAtCenter={placeAtCenter}
            />
          ) : null}
        </ReactFlow>
        {!loading && steps.length === 0 ? <FlowCanvasEmpty /> : null}
        {dragged ? (
          <FlowDragPreview ref={pointer.preview} type={dragged.type} />
        ) : null}
      </section>
    </FlowCanvasContext.Provider>
  )
}

/** Controlled graph editor: the consumer owns steps, connections and selection and handles every change callback. */
export function FlowCanvas(props: Readonly<FlowCanvasProps>): ReactElement {
  return (
    <ReactFlowProvider>
      <FlowCanvasContent {...props} />
    </ReactFlowProvider>
  )
}
