import {
  ArrowUUpLeftIcon,
  ArrowUUpRightIcon,
  GridFourIcon,
  LockIcon,
  LockOpenIcon,
  PlusIcon,
  TrashIcon,
  TreeStructureIcon,
} from '@phosphor-icons/react'
import {
  flow1Labels,
  flow2Labels,
} from '@tc96/locales/pt-BR/blocks/application/flow'
import { flowRunCard } from '@tc96/locales/pt-BR/patterns/flow'
import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowConnection,
  FlowInspector,
  type FlowInspectorDetail,
  FlowInspectorDetails,
  FlowInspectorLogs,
  FlowInspectorStatus,
  type FlowLogEntry,
  FlowRunCard,
  flowRunSummary,
  FlowShortcutsPopover,
  FlowStepLibrary,
  FlowStepPicker,
  type FlowStepPickerProps,
  type FlowStepStats,
  type FlowStepType,
  groupStepTypes,
  incomingOf,
  outgoingOf,
} from '@tc96/patterns'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@tc96/primitives/alert-dialog'
import { Button, type ButtonProps } from '@tc96/primitives/button'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Group } from '@tc96/primitives/group'
import { useMediaQuery } from '@tc96/primitives/hooks/use-media-query'
import { Input } from '@tc96/primitives/input'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Stack } from '@tc96/primitives/stack'
import { Textarea } from '@tc96/primitives/textarea'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { type ReactNode, useId, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  collectionsConnections,
  collectionsIcons,
  collectionsLogs,
  collectionsStats,
  collectionsSteps,
  collectionsStepTypes,
} from './fixtures/collections-agent.tsx'
import {
  leadRoutingConnections,
  leadRoutingIcons,
  leadRoutingLogs,
  leadRoutingOwners,
  leadRoutingStats,
  leadRoutingSteps,
  leadRoutingStepTypes,
} from './fixtures/lead-routing.tsx'
import {
  type FlowEditor,
  type FlowOwner,
  type FlowStepPlace,
  type FlowStepValues,
  useFlowEditor,
} from './use-flow-editor.ts'

/** The editor of a flow of steps: the canvas, the way to add a step and the inspector of the step a person opens. */
const meta = preview.meta({
  component: FlowCanvas,
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 1200 } },
    layout: 'fullscreen',
  },
  title: 'Blocks/Application/Flow',
})

type FlowLabels = typeof flow1Labels

function ToolButton({
  children,
  label,
  ...props
}: Readonly<ButtonProps & { label: string }>) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            size="icon-sm"
            variant="outline"
            {...props}
          >
            {children}
          </Button>
        }
      />
      <TooltipPopup>{label}</TooltipPopup>
    </Tooltip>
  )
}

interface StepFormProps {
  formId: string
  icons: Record<string, ReactNode>
  labels: FlowLabels
  onSubmit: (values: FlowStepValues) => void
  owners?: readonly FlowOwner[]
  stepTypes: readonly FlowStepType[]
  values: FlowStepValues
}

function StepForm({
  formId,
  icons,
  labels,
  onSubmit,
  owners,
  stepTypes,
  values,
}: Readonly<StepFormProps>) {
  const [draft, setDraft] = useState(values)
  const [nameMissing, setNameMissing] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const change = (next: Partial<FlowStepValues>) =>
    setDraft((current) => ({ ...current, ...next }))
  const ownerOptions = [
    { label: labels.formOwnerNone, value: 'none' },
    ...(owners ?? []).map(({ id, name }) => ({ label: name, value: id })),
  ]

  return (
    <Stack
      gap="4"
      render={
        <form
          id={formId}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            const name = draft.name.trim()
            setNameMissing(!name)
            if (name) onSubmit({ ...draft, name })
            else nameRef.current?.focus()
          }}
        />
      }
    >
      <Field>
        <FieldLabel>{labels.formType}</FieldLabel>
        <Select
          items={stepTypes.map(({ id, label }) => ({ label, value: id }))}
          onValueChange={(type) => {
            if (type) change({ type })
          }}
          value={draft.type}
        >
          <SelectTrigger autoFocus>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup alignItemWithTrigger={false}>
            {stepTypes.map((type) => (
              <SelectItem key={type.id} value={type.id}>
                <Stack align="center" direction="row" render={<span />}>
                  {icons[type.id]}
                  {type.label}
                </Stack>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
      <Field invalid={nameMissing}>
        <FieldLabel>{labels.formName}</FieldLabel>
        <Input
          aria-invalid={nameMissing || undefined}
          onChange={(event) => {
            change({ name: event.target.value })
            setNameMissing(false)
          }}
          ref={nameRef}
          required
          value={draft.name}
        />
        {nameMissing ? (
          <FieldError match>{labels.formNameRequired}</FieldError>
        ) : null}
      </Field>
      <Field>
        <FieldLabel>{labels.formDescription}</FieldLabel>
        <Textarea
          onChange={(event) => change({ description: event.target.value })}
          value={draft.description}
        />
      </Field>
      {owners ? (
        <Field>
          <FieldLabel>{labels.formOwner}</FieldLabel>
          <Select
            items={ownerOptions}
            onValueChange={(owner) =>
              change({
                ownerId: owner && owner !== 'none' ? owner : undefined,
              })
            }
            value={draft.ownerId ?? 'none'}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup alignItemWithTrigger={false}>
              {ownerOptions.map(({ label, value }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Field>
      ) : (
        <Field>
          <FieldLabel>{labels.formPath}</FieldLabel>
          <Input
            onChange={(event) => change({ path: event.target.value })}
            value={draft.path ?? ''}
          />
        </Field>
      )}
    </Stack>
  )
}

interface StepInspectorProps {
  editor: FlowEditor
  icons: Record<string, ReactNode>
  labels: FlowLabels
  logs: readonly FlowLogEntry[]
  onRun: () => void
  owners?: readonly FlowOwner[]
  stats: Readonly<Record<string, FlowStepStats>>
  stepTypes: readonly FlowStepType[]
}

function StepInspector({
  editor,
  icons,
  labels,
  logs,
  onRun,
  owners,
  stats,
  stepTypes,
}: Readonly<StepInspectorProps>) {
  const formId = useId()
  const { connections, mode, selectedStep: step, steps } = editor
  const creating = mode === 'create'
  const type = stepTypes.find((item) => item.id === step?.type)
  const kind = step?.kind ?? type?.kind
  const incoming = step ? incomingOf(step.id, connections) : []
  const outgoing = step ? outgoingOf(step.id, connections) : []

  const details: FlowInspectorDetail[] = [
    { id: 'type', label: labels.detailType, value: type?.label },
    { id: 'name', label: labels.detailName, value: step?.name },
    {
      id: 'description',
      label: labels.detailDescription,
      value: step?.description,
    },
    ...(owners
      ? [
          { id: 'owner', label: labels.detailOwner, owner: step?.owner },
          {
            id: 'inputs',
            label: labels.detailInputs,
            value: labels.stepCount(incoming.length),
          },
          {
            id: 'outputs',
            label: labels.detailOutputs,
            value: labels.stepCount(outgoing.length),
          },
        ]
      : [
          { id: 'path', label: labels.detailPath, value: incoming[0]?.label },
          {
            id: 'next',
            label: labels.detailNext,
            value: outgoing
              .map(({ target }) => steps.find(({ id }) => id === target)?.name)
              .join(', '),
          },
          {
            id: 'last-run',
            label: labels.detailLastRun,
            value: step?.run && flowRunCard.statuses[step.run.status],
          },
          { id: 'id', label: labels.detailId, value: step?.id },
        ]),
  ]

  const values: FlowStepValues =
    creating || !step
      ? {
          description: '',
          name: '',
          type: stepTypes.find((item) => item.kind !== 'trigger')?.id ?? '',
        }
      : {
          description: step.description ?? '',
          name: step.name,
          ownerId: owners?.find(({ name }) => name === step.owner?.name)?.id,
          path: incoming[0]?.label,
          type: step.type,
        }

  const badges = {
    create: labels.notAdded,
    edit: `${type?.label} · ${step?.id}`,
    view: labels.viewing,
  }

  return (
    <FlowInspector
      badge={badges[mode]}
      build={
        mode === 'view' ? (
          <FlowInspectorDetails items={details} />
        ) : (
          <StepForm
            formId={formId}
            icons={icons}
            key={`${mode}-${step?.id}`}
            labels={labels}
            onSubmit={editor.saveStep}
            owners={owners}
            stepTypes={stepTypes}
            values={values}
          />
        )
      }
      disabledTabs={creating ? ['status', 'logs'] : []}
      logs={
        <FlowInspectorLogs
          emptyActionLabel={labels.runEmptyAction}
          entries={
            editor.logFilter === 'step' && step
              ? logs.filter((entry) => entry.stepId === step.id)
              : logs
          }
          filter={editor.logFilter}
          onEmptyAction={onRun}
          onFilterChange={editor.setLogFilter}
        />
      }
      onClose={editor.closeInspector}
      onTabChange={editor.setTab}
      open={editor.inspectorOpen && (creating || step !== undefined)}
      status={
        <FlowInspectorStatus
          durationMs={step?.run?.durationMs}
          stats={step && stats[step.id]}
          status={step?.run?.status}
        />
      }
      tab={creating ? 'build' : editor.tab}
      title={creating ? labels.newStep : step?.name}
      unconnected={
        !creating &&
        step !== undefined &&
        kind !== 'trigger' &&
        incoming.length === 0
      }
    >
      {step && !creating && kind !== 'trigger' ? (
        <Button
          aria-label={labels.delete}
          className="me-auto"
          disabled={editor.locked}
          onClick={() => editor.requestDelete(step.id)}
          size="icon"
          variant="ghost"
        >
          <TrashIcon aria-hidden="true" />
        </Button>
      ) : null}
      {mode === 'view' ? (
        <>
          <Button onClick={() => editor.setMode('edit')} variant="outline">
            {labels.edit}
          </Button>
          {outgoing[0] ? (
            <Button
              onClick={() => editor.setSelectedStepId(outgoing[0].target)}
            >
              {labels.next}
            </Button>
          ) : null}
        </>
      ) : (
        <>
          <Button
            onClick={() =>
              creating ? editor.closeInspector() : editor.setMode('view')
            }
            variant="outline"
          >
            {labels.cancel}
          </Button>
          <Button
            disabled={creating && editor.locked}
            form={formId}
            type="submit"
          >
            {creating ? labels.add : labels.save}
          </Button>
        </>
      )}
    </FlowInspector>
  )
}

function DeleteStepDialog({
  editor,
  labels,
}: Readonly<{ editor: FlowEditor; labels: FlowLabels }>) {
  const { pendingDelete, pendingDeleteName } = editor
  return (
    <AlertDialog
      onOpenChange={(open) => {
        if (!open) editor.setPendingDelete(null)
      }}
      open={pendingDelete !== null}
    >
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {labels.deleteDialogTitle(pendingDeleteName)}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {labels.deleteDialogDescription(
              pendingDeleteName,
              editor.pendingDeleteConnections,
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>
            {labels.cancel}
          </AlertDialogClose>
          <AlertDialogClose
            render={
              <Button
                onClick={() => {
                  if (pendingDelete) editor.deleteStep(pendingDelete)
                }}
                variant="destructive"
              />
            }
          >
            {labels.deleteConfirm}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}

/** For an automation built from a library of pieces, drawn from left to right. */
export const Flow1 = meta.type<{ args: { onRun: () => void } }>().story({
  args: {
    connections: leadRoutingConnections,
    icons: leadRoutingIcons,
    onRun: fn(),
    onStepAction: fn(),
    stepTypes: leadRoutingStepTypes,
    steps: leadRoutingSteps,
  },
  name: 'Flow1',
  parameters: { docs: { story: { height: '48rem', inline: false } } },
  render: function Render({ onRun, onStepAction, ...args }) {
    const wide = useMediaQuery('md')
    const editor = useFlowEditor({
      connections: leadRoutingConnections,
      direction: 'horizontal',
      owners: leadRoutingOwners,
      steps: leadRoutingSteps,
      stepTypes: leadRoutingStepTypes,
    })

    return (
      <Stack
        className="h-dvh overflow-hidden"
        direction="row"
        gap="0"
        render={<main />}
      >
        <FlowStepLibrary
          collapsed={!wide}
          disabled={editor.locked}
          groups={groupStepTypes(leadRoutingStepTypes)}
          icons={leadRoutingIcons}
          onAdd={(type) =>
            editor.insertStep(type, { stepId: editor.selectedStep?.id })
          }
        >
          {wide && editor.steps.length > 0 ? (
            <FlowRunCard run={flowRunSummary(editor.steps)} />
          ) : null}
        </FlowStepLibrary>
        <FlowCanvas
          {...args}
          className="flex-1"
          connections={editor.connections}
          locked={editor.locked}
          onConnect={editor.connect}
          onConnectionsChange={editor.setConnections}
          onSelect={editor.setSelectedStepId}
          onStepAction={(action, stepId, connection) => {
            editor.runStepAction(action, stepId, connection)
            onStepAction?.(action, stepId, connection)
          }}
          onStepDrop={editor.dropStep}
          onStepsChange={editor.setSteps}
          selectedStepId={editor.selectedStepId}
          snapToGrid={editor.snapToGrid}
          steps={editor.steps}
        >
          <FlowCanvasControls>
            <Group>
              <ToolButton disabled label={flow1Labels.undo}>
                <ArrowUUpLeftIcon aria-hidden="true" />
              </ToolButton>
              <ToolButton disabled label={flow1Labels.redo}>
                <ArrowUUpRightIcon aria-hidden="true" />
              </ToolButton>
              <ToolButton
                aria-pressed={editor.locked}
                label={flow1Labels.lock}
                onClick={() => editor.setLocked(!editor.locked)}
              >
                {editor.locked ? (
                  <LockIcon aria-hidden="true" />
                ) : (
                  <LockOpenIcon aria-hidden="true" />
                )}
              </ToolButton>
            </Group>
            <Group>
              <ToolButton
                aria-pressed={editor.snapToGrid}
                label={flow1Labels.snapToGrid}
                onClick={() => editor.setSnapToGrid(!editor.snapToGrid)}
              >
                <GridFourIcon aria-hidden="true" />
              </ToolButton>
              <ToolButton
                disabled={editor.locked}
                label={flow1Labels.tidy}
                onClick={editor.tidy}
              >
                <TreeStructureIcon aria-hidden="true" />
              </ToolButton>
            </Group>
            <FlowShortcutsPopover />
          </FlowCanvasControls>
          <FlowCanvasMinimap />
        </FlowCanvas>
        <StepInspector
          editor={editor}
          icons={leadRoutingIcons}
          labels={flow1Labels}
          logs={leadRoutingLogs}
          onRun={onRun}
          owners={leadRoutingOwners}
          stats={leadRoutingStats}
          stepTypes={leadRoutingStepTypes}
        />
        <DeleteStepDialog editor={editor} labels={flow1Labels} />
      </Stack>
    )
  },
})

interface StepInsertion extends FlowStepPlace {
  anchor: FlowStepPickerProps['anchor']
  side?: FlowStepPickerProps['side']
}

/** For an agent drawn as a tree, where each step is added at the place it goes. */
export const Flow2 = meta.type<{ args: { onRun: () => void } }>().story({
  args: {
    connections: collectionsConnections,
    direction: 'vertical',
    icons: collectionsIcons,
    onRun: fn(),
    onStepAction: fn(),
    stepTypes: collectionsStepTypes,
    steps: collectionsSteps,
  },
  name: 'Flow2',
  parameters: { docs: { story: { height: '56rem', inline: false } } },
  render: function Render({ onRun, onStepAction, ...args }) {
    const page = useRef<HTMLElement>(null)
    const [insertion, setInsertion] = useState<StepInsertion | null>(null)
    const [picking, setPicking] = useState(false)
    const editor = useFlowEditor({
      connections: collectionsConnections,
      direction: 'vertical',
      steps: collectionsSteps,
      stepTypes: collectionsStepTypes,
    })

    const askForStep = (next: StepInsertion) => {
      if (editor.locked) return
      setInsertion(next)
      setPicking(true)
    }
    const anchorOf = (stepId: string, connection?: FlowConnection) =>
      page.current?.querySelector(
        connection
          ? `[data-slot="flow-step-edge-label"][data-connection="${CSS.escape(connection.id)}"]`
          : `.react-flow__node[data-id="${CSS.escape(stepId)}"]`,
      ) ?? page.current

    return (
      <main className="relative h-dvh overflow-hidden" ref={page}>
        <FlowCanvas
          {...args}
          connections={editor.connections}
          locked={editor.locked}
          onConnect={editor.connect}
          onConnectionsChange={editor.setConnections}
          onPaneDoubleClick={(position, { x, y }) =>
            askForStep({
              anchor: { getBoundingClientRect: () => new DOMRect(x, y, 0, 0) },
              position,
            })
          }
          onSelect={editor.setSelectedStepId}
          onStepAction={(action, stepId, connection) => {
            if (action === 'add-after' || action === 'add-branch')
              askForStep({
                anchor: anchorOf(stepId, connection),
                branch: action === 'add-branch',
                connection,
                stepId,
              })
            else editor.runStepAction(action, stepId, connection)
            onStepAction?.(action, stepId, connection)
          }}
          onStepDrop={editor.dropStep}
          onStepsChange={editor.setSteps}
          selectedStepId={editor.selectedStepId}
          steps={editor.steps}
        >
          <FlowCanvasControls>
            <ToolButton
              disabled={editor.locked}
              label={flow2Labels.addStep}
              onClick={(event) =>
                askForStep({
                  anchor: event.currentTarget,
                  side: 'top',
                  stepId: editor.selectedStepId ?? undefined,
                })
              }
              size="sm"
            >
              <PlusIcon aria-hidden="true" />
              {flow2Labels.addStep}
            </ToolButton>
            <ToolButton
              disabled={editor.locked}
              label={flow2Labels.organizeTree}
              onClick={editor.tidy}
              size="sm"
            >
              <TreeStructureIcon aria-hidden="true" />
              {flow2Labels.organizeTree}
            </ToolButton>
            <FlowShortcutsPopover />
          </FlowCanvasControls>
        </FlowCanvas>
        {editor.steps.length > 0 ? (
          <FlowRunCard
            className="absolute end-4 top-4 z-10 w-72 max-md:hidden"
            run={flowRunSummary(editor.steps)}
          />
        ) : null}
        <FlowStepPicker
          anchor={insertion?.anchor}
          groups={groupStepTypes(
            collectionsStepTypes.filter(
              (type) => !insertion?.stepId || type.kind !== 'trigger',
            ),
          )}
          icons={collectionsIcons}
          onOpenChange={setPicking}
          onPick={(type) => {
            if (insertion) editor.insertStep(type, insertion)
            setPicking(false)
          }}
          open={picking}
          place={
            insertion?.stepId
              ? flow2Labels.insertAfter(
                  editor.steps.find((step) => step.id === insertion.stepId)
                    ?.name ?? '',
                  insertion.connection?.label,
                )
              : flow2Labels.insertFree
          }
          side={insertion?.side}
        />
        <StepInspector
          editor={editor}
          icons={collectionsIcons}
          labels={flow2Labels}
          logs={collectionsLogs}
          onRun={onRun}
          stats={collectionsStats}
          stepTypes={collectionsStepTypes}
        />
        <DeleteStepDialog editor={editor} labels={flow2Labels} />
      </main>
    )
  },
})
