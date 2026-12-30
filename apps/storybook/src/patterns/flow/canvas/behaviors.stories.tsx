import {
  FLOW_STEP_TRANSFER_TYPE,
  FlowCanvas,
  FlowCanvasControls,
  type FlowCanvasProps,
  type FlowPosition,
  FlowShortcutsPopover,
  type FlowStep,
  type FlowStepType,
  serializeStepTransfer,
} from '@tc96/patterns'
import { useState } from 'react'
import {
  expect,
  fireEvent,
  fn,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  flowCanvasPtBr,
  flowShortcutsPopoverPtBr,
} from '../fixtures/flow-texts.ts'
import {
  leadRoutingConnections,
  leadRoutingIn,
  leadRoutingSteps,
  leadRoutingStepTypes,
  twoSteps,
  twoStepsConnections,
  twoStepsTypes,
} from './canvas-data'
import { CanvasFrame, leadRoutingIcons, fullScreen } from './canvas-fixtures'
import { LockToggle } from './canvas-harness'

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

const verticalProps = {
  ...leadRoutingProps,
  direction: 'vertical' as const,
  steps: leadRoutingIn('vertical'),
}

const meta = preview.type<{ args: FlowCanvasProps }>().meta({
  args: {
    ...flowCanvasPtBr,
    ...twoStepsProps,
    onConnectionsChange: fn(),
    onSelect: fn(),
    onStepAction: fn(),
    onStepDrop: fn(),
    onStepsChange: fn(),
  },
  component: metaComponent<FlowCanvasProps>(FlowCanvas),
  decorators: [CanvasFrame],
  parameters: fullScreen,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Canvas/Behaviors',
})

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

const drop = (
  target: Element,
  payload: Record<string, string>,
  point = { x: 123, y: 87 },
) => {
  const dataTransfer = new DataTransfer()
  for (const [format, value] of Object.entries(payload))
    dataTransfer.setData(format, value)
  target.dispatchEvent(
    new DragEvent('drop', {
      bubbles: true,
      cancelable: true,
      clientX: point.x,
      clientY: point.y,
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

const drag = (step: HTMLElement) => {
  const { left, top } = step.getBoundingClientRect()
  const at = (moved: number) => ({
    clientX: left + 20 + moved,
    clientY: top + 20 + moved,
    view: window,
  })
  fireEvent.mouseDown(step, at(0))
  fireEvent.mouseMove(window, at(20))
  fireEvent.mouseMove(window, at(60))
  fireEvent.mouseUp(window, at(60))
}

export const ClickSelectsStep = meta.story({
  args: { ...leadRoutingProps },
  play: async ({ args, canvasElement }) => {
    const step = await within(canvasElement).findByRole('group', {
      name: 'Lead qualificado?, Condição, Sucesso',
    })
    await userEvent.click(step)
    await expect(args.onSelect).toHaveBeenCalledOnce()
    await expect(args.onSelect).toHaveBeenLastCalledWith('qualified')
  },
})

export const KeyboardSelectsStep = meta.story({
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
})

export const ToolbarOfTheSelectedStepReportsTheAction = meta.story({
  args: { ...leadRoutingProps, selectedStepId: 'qualified' },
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
})

export const ContextMenuOfTrigger = meta.story({
  args: { ...leadRoutingProps },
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
})

export const EdgeAddsStepAfterSource = meta.story({
  args: { ...verticalProps },
  play: async ({ args, canvasElement }) => {
    const add = await within(canvasElement).findByRole('button', {
      name: 'Adicionar um passo no caminho Verdadeiro',
    })
    add.focus()
    await expect(add).toHaveFocus()
    await userEvent.click(add)
    await closeTooltips(add)
    await expect(args.onStepAction).toHaveBeenCalledOnce()
    await expect(args.onStepAction).toHaveBeenLastCalledWith(
      'add-after',
      'qualified',
      expect.objectContaining({ id: 'qualified-crm' }),
    )
  },
})

export const EdgeRemovesConnection = meta.story({
  args: { ...verticalProps },
  play: async ({ args, canvasElement }) => {
    const remove = await within(canvasElement).findByRole('button', {
      name: 'Remover a conexão do caminho Falso',
    })
    await userEvent.click(remove)
    await closeTooltips(remove)
    await expect(args.onConnectionsChange).toHaveBeenCalledOnce()
    await expect(args.onConnectionsChange).toHaveBeenLastCalledWith(
      leadRoutingConnections.filter(
        (item) => item.id !== 'qualified-newsletter',
      ),
    )
  },
})

export const StepMenuAddsBranch = meta.story({
  args: { ...verticalProps },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('button', {
        name: 'Ações de Lead qualificado?',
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
      'qualified',
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull(), {
      timeout,
    })
  },
})

export const LockForcesSelectMode = meta.story({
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
})

export const ControlsSwitchMode = meta.story({
  args: { children: <FlowCanvasControls /> },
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
})

export const DropCallsOnStepDrop = meta.story({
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
})

export const DragOverAnswersWithCopy = meta.story({
  play: async ({ canvasElement }) => {
    const target = await pane(canvasElement)
    const dataTransfer = new DataTransfer()
    dataTransfer.setData(FLOW_STEP_TRANSFER_TYPE, serializeStepTransfer(mail))
    let dropEffect = 'none'
    Object.defineProperty(dataTransfer, 'dropEffect', {
      get: () => dropEffect,
      set: (value: string) => {
        dropEffect = value
      },
    })
    const over = new DragEvent('dragover', {
      bubbles: true,
      cancelable: true,
      dataTransfer,
    })
    target.dispatchEvent(over)
    await expect(over.defaultPrevented).toBe(true)
    await expect(dropEffect).toBe('copy')
  },
})

export const DropOnConnectionReportsIt = meta.story({
  play: async ({ args, canvasElement }) => {
    const target = await pane(canvasElement)
    const [from, to] = [...canvasElement.querySelectorAll('.react-flow__node')]
      .map((node) => node.getBoundingClientRect())
      .sort((a, b) => a.x - b.x) as [DOMRect, DOMRect]
    drop(
      target,
      { [FLOW_STEP_TRANSFER_TYPE]: serializeStepTransfer(mail) },
      { x: (from.right + to.left) / 2, y: from.y + from.height / 2 },
    )
    await expect(args.onStepDrop).toHaveBeenLastCalledWith(
      mail,
      expect.anything(),
      expect.objectContaining({ id: 'form-mail' }),
    )
  },
})

export const DoubleClickOnTheEmptyCanvas = meta.story({
  args: { onPaneDoubleClick: fn() },
  play: async ({ args, canvasElement }) => {
    await mailStep(canvasElement)
    const empty = canvasElement.querySelector('.react-flow__pane') as Element
    await userEvent.dblClick(empty)
    await expect(args.onPaneDoubleClick).toHaveBeenCalledOnce()
  },
})

export const DropSnapsToGrid = meta.story({
  args: { snapToGrid: true },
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
})

export const DropIgnoresInvalidPayload = meta.story({
  play: async ({ args, canvasElement }) => {
    const target = await pane(canvasElement)
    drop(target, { 'text/plain': 'x' })
    drop(target, { [FLOW_STEP_TRANSFER_TYPE]: 'not json' })
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
})

export const DropIgnoredWhileLocked = meta.story({
  args: { locked: true },
  play: async ({ args, canvasElement }) => {
    drop(await pane(canvasElement), {
      [FLOW_STEP_TRANSFER_TYPE]: serializeStepTransfer(mail),
    })
    await expect(args.onStepDrop).not.toHaveBeenCalled()
  },
})

export const BackspaceDeletesSelectedStep = meta.story({
  args: { selectedStepId: 'mail' },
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
})

export const BackspaceKeepsTrigger = meta.story({
  args: { selectedStepId: 'form' },
  play: async ({ args, canvasElement }) => {
    await mailStep(canvasElement)
    canvasRegion(canvasElement).focus()
    await userEvent.keyboard('{Backspace}')
    await expect(args.onStepAction).not.toHaveBeenCalled()
  },
})

export const VAndHSwitchMode = meta.story({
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
})

export const IgnoresKeysFromOutsideCanvas = meta.story({
  args: {
    children: (
      <FlowCanvasControls>
        <FlowShortcutsPopover {...flowShortcutsPopoverPtBr} />
      </FlowCanvasControls>
    ),
  },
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
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const ShortcutsListed = meta.story({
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
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const DraggingAStepReportsItsPosition = meta.story({
  play: async ({ args, canvasElement }) => {
    drag(await mailStep(canvasElement))
    await waitFor(() => expect(args.onStepsChange).toHaveBeenCalled())
    const [steps] = (args.onStepsChange as ReturnType<typeof fn>).mock
      .lastCall as [FlowStep[]]
    await expect(steps.map(({ id }) => id)).toEqual(['form', 'mail'])
    await expect(steps[1]?.position.x).toBeGreaterThan(300)
  },
})

export const LockedStepDoesNotMove = meta.story({
  args: { locked: true },
  play: async ({ args, canvasElement }) => {
    drag(await mailStep(canvasElement))
    await expect(args.onStepsChange).not.toHaveBeenCalled()
  },
})

export const LockedStepCannotBeDeleted = meta.story({
  args: { locked: true, selectedStepId: 'mail' },
  play: async ({ args, canvas, canvasElement }) => {
    await expect(
      await canvas.findByRole('button', { name: 'Excluir Enviar e-mail' }),
    ).toBeDisabled()
    await expect(
      canvas.getByRole('button', { name: 'Duplicar Enviar e-mail' }),
    ).toBeDisabled()
    await expect(
      canvas.getByRole('button', { name: 'Editar Enviar e-mail' }),
    ).toBeEnabled()

    canvasRegion(canvasElement).focus()
    await userEvent.keyboard('{Backspace}')
    await expect(args.onStepAction).not.toHaveBeenCalled()
  },
})
