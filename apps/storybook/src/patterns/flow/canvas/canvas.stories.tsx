import { LockIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FLOW_STEP_TRANSFER_TYPE,
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  type FlowPosition,
  FlowShortcutsPopover,
  type FlowStepType,
  serializeStepTransfer,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Toggle } from '@tc96/primitives/toggle'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { canvasControlArgs } from './canvas-controls.ts'
import { tidy } from './canvas-data.ts'
import { CanvasFrame } from './canvas-frame.tsx'
import { ComposedFlowCanvas, LockToggle } from './canvas-layouts.tsx'
import {
  collectionsConnections,
  collectionsSteps,
  collectionsStepTypes,
} from './fixtures/collections-agent'
import { collectionsIcons, leadRoutingIcons } from './fixtures/icons'
import {
  leadRoutingConnections,
  leadRoutingSteps,
  leadRoutingStepTypes,
} from './fixtures/lead-routing'
import {
  twoSteps,
  twoStepsConnections,
  twoStepsTypes,
} from './fixtures/two-steps'
import { useFlowState } from './fixtures/use-flow-state'
import {
  flowCanvasPtBr,
  flowShortcutsPopoverPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'

const meta = {
  args: {
    ...flowCanvasPtBr,
    connections: leadRoutingConnections,
    icons: leadRoutingIcons,
    onConnectionsChange: fn(),
    onSelect: fn(),
    onStepAction: fn(),
    onStepDrop: fn(),
    stepTypes: leadRoutingStepTypes,
    steps: leadRoutingSteps,
  },
  component: FlowCanvas,
  decorators: [CanvasFrame],
  parameters: { layout: 'padded' },
  subcomponents: {
    FlowCanvasControls,
    FlowCanvasMinimap,
    FlowShortcutsPopover,
  },
  title: 'Patterns/Flow/Canvas',
} satisfies Meta<typeof FlowCanvas>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: { docs: { source: { inlineLimit: 400 } } },
  render: function DefaultCanvas() {
    const flow = useFlowState(
      tidy(leadRoutingSteps, leadRoutingConnections, 'horizontal'),
      leadRoutingConnections,
    )
    const [locked, setLocked] = useState(false)
    return (
      <FlowCanvas
        {...flowCanvasPtBr}
        connections={flow.connections}
        icons={leadRoutingIcons}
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
        stepTypes={leadRoutingStepTypes}
        steps={flow.steps}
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
          <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />
        </FlowCanvasControls>
        <FlowCanvasMinimap />
      </FlowCanvas>
    )
  },
}

export const Vertical: Story = {
  render: () => (
    <ComposedFlowCanvas {...canvasControlArgs} direction="vertical" />
  ),
}

export const Selected: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} selected />,
}

export const Succeeded: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} run="success" />,
}

export const Running: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} run="running" />,
}

export const NotRun: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} run="not-run" />,
}

export const Empty: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} empty />,
}

export const Loading: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} loading />,
}

export const CanvasOnly: Story = {
  render: () => (
    <ComposedFlowCanvas
      {...canvasControlArgs}
      controls={false}
      minimap={false}
    />
  ),
}

export const WithStepMenu: Story = {
  render: () => <ComposedFlowCanvas {...canvasControlArgs} stepMenu />,
}

const timeout = 5000

const mail: FlowStepType = { group: 'g', id: 'mail', label: 'E-mail' }

const twoStepsProps = {
  connections: twoStepsConnections,
  stepTypes: twoStepsTypes,
  steps: twoSteps,
}

const leadRoutingProps = {
  connections: leadRoutingConnections,
  icons: leadRoutingIcons,
  stepTypes: leadRoutingStepTypes,
  steps: leadRoutingSteps,
}

const collectionsProps = {
  connections: collectionsConnections,
  direction: 'vertical',
  icons: collectionsIcons,
  stepTypes: collectionsStepTypes,
  steps: collectionsSteps,
} as const

const canvasRegion = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('region', { name: 'Canvas do fluxo' })

const mailStep = (canvasElement: HTMLElement) =>
  within(canvasElement).findByRole('group', {
    name: 'Enviar e-mail, E-mail, Não executado',
  })

const pane = async (canvasElement: HTMLElement): Promise<Element> => {
  await mailStep(canvasElement)
  return canvasElement.querySelector('.react-flow') as Element
}

const drop = (target: Element, payload: Record<string, string>) => {
  const dataTransfer = new DataTransfer()
  for (const [format, value] of Object.entries(payload))
    dataTransfer.setData(format, value)
  target.dispatchEvent(
    new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: 123,
      clientY: 87,
      dataTransfer,
    }),
  )
}

const appendField = <T extends HTMLElement>(parent: HTMLElement, field: T) => {
  field.setAttribute('aria-label', 'Campo de teste')
  parent.append(field)
  return field
}

const tabTo = async (target: Element) => {
  for (let step = 0; step < 10 && document.activeElement !== target; step += 1)
    await userEvent.tab()
  await expect(target).toHaveFocus()
}

const closeTooltips = async (trigger: Element | null) => {
  if (trigger instanceof HTMLElement && trigger.isConnected)
    await userEvent.unhover(trigger)
  await waitFor(
    () =>
      expect(document.querySelector('[data-slot="tooltip-popup"]')).toBeNull(),
    { timeout },
  )
}

export const StepNamedByNameTypeAndState: Story = {
  render: () => <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps} />,
  play: async ({ canvasElement }) => {
    const step = await mailStep(canvasElement)
    await expect(step).toHaveAttribute('aria-roledescription', 'passo')
  },
  tags: ['!dev', '!autodocs'],
}

export const ClickSelectsStep: Story = {
  render: ({ onSelect }) => (
    <FlowCanvas {...flowCanvasPtBr} {...leadRoutingProps} onSelect={onSelect} />
  ),
  play: async ({ args, canvasElement }) => {
    const step = await within(canvasElement).findByRole('group', {
      name: 'Lead qualificado?, Condição, Sucesso',
    })
    await userEvent.click(step)
    await expect(args.onSelect).toHaveBeenCalledOnce()
    await expect(args.onSelect).toHaveBeenLastCalledWith('qualified')
  },
  tags: ['!dev', '!autodocs'],
}

export const KeyboardSelectsStep: Story = {
  render: function KeyboardCanvas({ onSelect }) {
    const [selected, setSelected] = useState<string | null>(null)
    return (
      <FlowCanvas
        {...flowCanvasPtBr}
        {...twoStepsProps}
        onSelect={(id) => {
          onSelect?.(id)
          setSelected(id)
        }}
        selectedStepId={selected}
      />
    )
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const mail = await mailStep(canvasElement)
    const trigger = canvas.getByRole('group', {
      name: 'Novo lead, Formulário, Não executado',
    })
    canvasRegion(canvasElement).focus()

    await tabTo(trigger)
    await userEvent.keyboard(' ')
    await expect(args.onSelect).toHaveBeenCalledOnce()
    await expect(args.onSelect).toHaveBeenLastCalledWith('form')

    await tabTo(mail)
    await userEvent.keyboard('{Enter}')
    await expect(args.onSelect).toHaveBeenCalledTimes(2)
    await expect(args.onSelect).toHaveBeenLastCalledWith('mail')
    await expect(
      await canvas.findByRole('group', { name: 'Ações de Enviar e-mail' }),
    ).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await expect(args.onSelect).toHaveBeenCalledTimes(3)
    await expect(args.onSelect).toHaveBeenLastCalledWith(null)
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectedStepToolbar: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...leadRoutingProps}
      onStepAction={onStepAction}
      selectedStepId="qualified"
    />
  ),
  play: async ({ args, canvasElement }) => {
    const toolbar = await within(canvasElement).findByRole('group', {
      name: 'Ações de Lead qualificado?',
    })
    await expect(
      within(toolbar)
        .getAllByRole('button')
        .map((button) => button.getAttribute('aria-label')),
    ).toEqual([
      'Adicionar um passo depois de Lead qualificado?',
      'Ver Lead qualificado?',
      'Editar Lead qualificado?',
      'Duplicar Lead qualificado?',
      'Excluir Lead qualificado?',
    ])
    const view = within(toolbar).getByRole('button', {
      name: 'Ver Lead qualificado?',
    })
    await userEvent.click(view)
    await closeTooltips(view)
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith(
      'view',
      'qualified',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ContextMenuOfTrigger: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...leadRoutingProps}
      onStepAction={onStepAction}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const trigger = await within(canvasElement).findByRole('group', {
      name: 'Novo lead, Formulário enviado, Sucesso',
    })
    await userEvent.pointer({
      keys: '[MouseRight]',
      target: trigger.querySelector('[data-slot="flow-step-node"]') as Element,
    })
    const menu = await screen.findByRole('menu')
    await expect(
      within(menu)
        .getAllByRole('menuitem')
        .map((item) => item.textContent),
    ).toEqual(['Adicionar passo depois', 'Ver', 'Editar'])
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Editar' }),
    )
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith('edit', 'form')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull(), {
      timeout,
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const EdgeAddsStepAfterSource: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...collectionsProps}
      onStepAction={onStepAction}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const add = await within(canvasElement).findByRole('button', {
      name: 'Adicionar um passo no caminho Sem resposta',
    })
    add.focus()
    await expect(add).toHaveFocus()
    await userEvent.click(add)
    await closeTooltips(add)
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith(
      'add-after',
      'decide',
      expect.objectContaining({ id: 'decide-reminder' }),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const EdgeRemovesConnection: Story = {
  render: ({ onConnectionsChange }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...collectionsProps}
      onConnectionsChange={onConnectionsChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const remove = await within(canvasElement).findByRole('button', {
      name: 'Remover a conexão do caminho Contestou',
    })
    await userEvent.click(remove)
    await closeTooltips(remove)
    await expect(args.onConnectionsChange).toHaveBeenCalledOnce()
    await expect(args.onConnectionsChange).toHaveBeenLastCalledWith(
      collectionsConnections.filter((item) => item.id !== 'decide-dispute'),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const StepMenuAddsBranch: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...collectionsProps}
      onStepAction={onStepAction}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('button', {
        name: 'Ações de Decidir abordagem',
      }),
    )
    const menu = await screen.findByRole('menu')
    await expect(
      within(menu)
        .getAllByRole('menuitem')
        .map((item) => item.textContent),
    ).toEqual(['Ver', 'Editar', 'Adicionar ramo', 'Excluir'])
    await userEvent.click(
      within(menu).getByRole('menuitem', { name: 'Adicionar ramo' }),
    )
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith(
      'add-branch',
      'decide',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull(), {
      timeout,
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const LockedBlocksDragging: Story = {
  render: () => (
    <FlowCanvas {...flowCanvasPtBr} {...leadRoutingProps} locked snapToGrid />
  ),
  play: async ({ canvasElement }) => {
    await within(canvasElement).findByRole('group', {
      name: 'Lead qualificado?, Condição, Sucesso',
    })
    await waitFor(() =>
      expect(canvasRegion(canvasElement)).toHaveAttribute(
        'data-locked',
        'true',
      ),
    )
    await expect(
      canvasElement.querySelectorAll('.react-flow__node.draggable'),
    ).toHaveLength(0)
  },
  tags: ['!dev', '!autodocs'],
}

export const LockedDisablesMutatingControls: Story = {
  render: () => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      direction="vertical"
      locked
      selectedStepId="mail"
    />
  ),
  play: async () => {
    const button = async (name: string) =>
      (await screen.findAllByRole('button', { name }))[0]

    await expect(await button('Excluir Enviar e-mail')).toBeDisabled()
    await expect(await button('Duplicar Enviar e-mail')).toBeDisabled()
    await expect(
      await button('Adicionar um passo depois de Enviar e-mail'),
    ).toBeDisabled()
    await expect(await button('Editar Enviar e-mail')).toBeEnabled()
    await expect(await button('Ver Enviar e-mail')).toBeEnabled()
    await expect(await button('Adicionar um passo aqui')).toBeDisabled()
    await expect(await button('Remover esta conexão')).toBeDisabled()
  },
  tags: ['!dev', '!autodocs'],
}

export const LockForcesSelectMode: Story = {
  render: function LockableCanvas() {
    const [locked, setLocked] = useState(false)
    return (
      <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps} locked={locked}>
        <FlowCanvasControls>
          <LockToggle locked={locked} onLockedChange={setLocked} />
        </FlowCanvasControls>
      </FlowCanvas>
    )
  },
  play: async ({ canvasElement }) => {
    await mailStep(canvasElement)
    const region = canvasRegion(canvasElement)

    region.focus()
    await userEvent.keyboard('h')
    await expect(region).toHaveAttribute('data-mode', 'pan')

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Travar canvas' }),
    )
    await expect(region).toHaveAttribute('data-mode', 'select')
  },
  tags: ['!dev', '!autodocs'],
}

export const ControlsSwitchMode: Story = {
  render: () => (
    <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps}>
      <FlowCanvasControls />
    </FlowCanvas>
  ),
  play: async ({ canvasElement }) => {
    await mailStep(canvasElement)
    const region = canvasRegion(canvasElement)
    const mode = within(canvasElement).getByRole('group', {
      name: 'Modo do cursor',
    })
    const select = within(mode).getByRole('button', { name: 'Selecionar' })
    const pan = within(mode).getByRole('button', { name: 'Mover' })
    await expect(select).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(pan)
    await expect(region).toHaveAttribute('data-mode', 'pan')
    await expect(pan).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(select)
    await expect(region).toHaveAttribute('data-mode', 'select')
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingIsBusy: Story = {
  render: () => <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps} loading />,
  play: async ({ canvasElement }) => {
    await expect(canvasRegion(canvasElement)).toHaveAttribute(
      'aria-busy',
      'true',
    )
    await expect(
      canvasElement.querySelectorAll('.react-flow__node'),
    ).toHaveLength(0)
    await expect(
      canvasElement.querySelector('[data-slot="flow-canvas-empty"]'),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyWithoutSteps: Story = {
  render: () => <FlowCanvas {...flowCanvasPtBr} connections={[]} steps={[]} />,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.react-flow')).not.toBeNull()
    await expect(
      within(canvasElement).getByText('Nenhum passo ainda'),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DropCallsOnStepDrop: Story = {
  render: ({ onStepDrop }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      onStepDrop={onStepDrop}
    />
  ),
  play: async ({ args, canvasElement }) => {
    drop(await pane(canvasElement), {
      [FLOW_STEP_TRANSFER_TYPE]: serializeStepTransfer(mail),
    })
    await expect(args.onStepDrop).toHaveBeenCalledOnce()
    await expect(args.onStepDrop).toHaveBeenLastCalledWith(mail, {
      x: expect.any(Number),
      y: expect.any(Number),
    })
    const [, position] = (args.onStepDrop as ReturnType<typeof fn>).mock
      .calls[0] as [FlowStepType, FlowPosition]
    await expect(Number.isFinite(position.x)).toBe(true)
    await expect(Number.isFinite(position.y)).toBe(true)
  },
  tags: ['!dev', '!autodocs'],
}

export const DropSnapsToGrid: Story = {
  render: ({ onStepDrop }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      onStepDrop={onStepDrop}
      snapToGrid
    />
  ),
  play: async ({ args, canvasElement }) => {
    drop(await pane(canvasElement), {
      [FLOW_STEP_TRANSFER_TYPE]: serializeStepTransfer(mail),
    })
    await expect(args.onStepDrop).toHaveBeenCalledOnce()
    const [, position] = (args.onStepDrop as ReturnType<typeof fn>).mock
      .calls[0] as [FlowStepType, FlowPosition]
    await expect(Math.abs(position.x % 16)).toBe(0)
    await expect(Math.abs(position.y % 16)).toBe(0)
  },
  tags: ['!dev', '!autodocs'],
}

export const DropIgnoresInvalidPayload: Story = {
  render: ({ onStepDrop }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      onStepDrop={onStepDrop}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const target = await pane(canvasElement)
    drop(target, { 'text/plain': 'x' })
    drop(target, { [FLOW_STEP_TRANSFER_TYPE]: 'not json' })
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const DropIgnoredWhileLocked: Story = {
  render: ({ onStepDrop }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      locked
      onStepDrop={onStepDrop}
    />
  ),
  play: async ({ args, canvasElement }) => {
    drop(await pane(canvasElement), {
      [FLOW_STEP_TRANSFER_TYPE]: serializeStepTransfer(mail),
    })
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const BackspaceDeletesSelectedStep: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      onStepAction={onStepAction}
      selectedStepId="mail"
    />
  ),
  play: async ({ args, canvasElement }) => {
    await mailStep(canvasElement)
    const region = canvasRegion(canvasElement)
    const input = appendField(region, document.createElement('input'))

    input.focus()
    await userEvent.keyboard('{Backspace}')
    await expect(args.onStepAction).not.toHaveBeenCalled()
    input.remove()

    region.focus()
    await userEvent.keyboard('{Backspace}')
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith('delete', 'mail')
  },
  tags: ['!dev', '!autodocs'],
}

export const BackspaceKeepsTrigger: Story = {
  render: ({ onStepAction }) => (
    <FlowCanvas
      {...flowCanvasPtBr}
      {...twoStepsProps}
      onStepAction={onStepAction}
      selectedStepId="form"
    />
  ),
  play: async ({ args, canvasElement }) => {
    await mailStep(canvasElement)
    canvasRegion(canvasElement).focus()
    await userEvent.keyboard('{Backspace}')
    await expect(args.onStepAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const VAndHSwitchMode: Story = {
  render: () => <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps} />,
  play: async ({ canvasElement }) => {
    await mailStep(canvasElement)
    const region = canvasRegion(canvasElement)
    const textarea = appendField(region, document.createElement('textarea'))

    textarea.focus()
    await userEvent.keyboard('h')
    await expect(region).toHaveAttribute('data-mode', 'select')
    textarea.remove()

    region.focus()
    await userEvent.keyboard('h')
    await expect(region).toHaveAttribute('data-mode', 'pan')
    await userEvent.keyboard('v')
    await expect(region).toHaveAttribute('data-mode', 'select')
  },
  tags: ['!dev', '!autodocs'],
}

export const IgnoresKeysFromOutsideCanvas: Story = {
  render: () => (
    <FlowCanvas {...flowCanvasPtBr} {...twoStepsProps}>
      <FlowCanvasControls>
        <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />
      </FlowCanvasControls>
    </FlowCanvas>
  ),
  play: async ({ canvasElement }) => {
    await mailStep(canvasElement)
    const region = canvasRegion(canvasElement)
    await userEvent.click(
      within(region).getByRole('button', { name: 'Atalhos de teclado' }),
    )
    const popup = await screen.findByRole('dialog', {
      name: 'Atalhos de teclado',
    })
    await waitFor(() =>
      expect(popup.contains(document.activeElement)).toBe(true),
    )
    await expect(region.contains(document.activeElement)).toBe(false)

    await userEvent.keyboard('h')
    await expect(region).toHaveAttribute('data-mode', 'select')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout,
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const ShortcutsListed: Story = {
  render: () => <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Atalhos de teclado',
      }),
    )
    const popup = await screen.findByRole('dialog', {
      name: 'Atalhos de teclado',
    })
    await expect(
      within(popup)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual([
      'SelecionarV',
      'MoverH',
      'Aumentar zoom+',
      'Diminuir zoom-',
      'Ajustar à telaShift1',
      'Tamanho realShift0',
      'Excluir passoBackspace',
    ])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout,
    })
  },
  tags: ['!dev', '!autodocs'],
}

function LeadRouting() {
  const flow = useFlowState(leadRoutingSteps, leadRoutingConnections)
  return (
    <FlowCanvas
      {...flowCanvasPtBr}
      connections={flow.connections}
      icons={leadRoutingIcons}
      onConnect={({ source, target }) => flow.connect(source, target)}
      onConnectionsChange={flow.setConnections}
      onSelect={flow.setSelectedStepId}
      onStepAction={(action, stepId) => {
        if (action === 'delete') flow.remove(stepId)
      }}
      onStepDrop={flow.addStep}
      onStepsChange={flow.setSteps}
      selectedStepId={flow.selectedStepId}
      snapToGrid
      stepTypes={leadRoutingStepTypes}
      steps={flow.steps}
    >
      <FlowCanvasControls>
        <Button
          onClick={() =>
            flow.setSteps(tidy(flow.steps, flow.connections, 'horizontal'))
          }
          size="sm"
          variant="outline"
        >
          Reorganizar
        </Button>
      </FlowCanvasControls>
      <FlowCanvasMinimap />
    </FlowCanvas>
  )
}

function CollectionsAgent() {
  const flow = useFlowState(collectionsSteps, collectionsConnections)
  return (
    <FlowCanvas
      {...flowCanvasPtBr}
      connections={flow.connections}
      direction="vertical"
      icons={collectionsIcons}
      onConnect={({ source, target }) => flow.connect(source, target)}
      onConnectionsChange={flow.setConnections}
      onSelect={flow.setSelectedStepId}
      onStepAction={(action, stepId) => {
        if (action === 'delete') flow.remove(stepId)
      }}
      onStepDrop={flow.addStep}
      onStepsChange={flow.setSteps}
      selectedStepId={flow.selectedStepId}
      stepTypes={collectionsStepTypes}
      steps={flow.steps}
    >
      <FlowCanvasControls>
        <Button
          onClick={() =>
            flow.setSteps(tidy(flow.steps, flow.connections, 'vertical'))
          }
          size="sm"
          variant="outline"
        >
          Organizar árvore
        </Button>
      </FlowCanvasControls>
    </FlowCanvas>
  )
}

export const LeadRoutingWorkflow: Story = {
  render: () => <LeadRouting />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('group', {
        name: 'Avisar o time de vendas, Mensagem no Slack, Falhou',
      }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('group', { name: 'Controles do canvas' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const CollectionsAgentRun: Story = {
  render: () => <CollectionsAgent />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('group', {
        name: 'Decidir abordagem, Decidir abordagem, Sucesso',
      }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Organizar árvore' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}
