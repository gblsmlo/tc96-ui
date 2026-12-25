import {
  FLOW_STEP_TRANSFER_TYPE,
  type FlowStepGroup,
  FlowStepLibrary,
  FlowStepPicker,
  type FlowStepLibraryProps,
  type FlowStepType,
  parseStepTransfer,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  flowStepLibraryPtBr,
  flowStepPickerPtBr,
} from '../../../vocabulary/pt-br/patterns/flow.ts'
import { EditorFrame, fullScreen } from './step-library-fixtures'

const sendEmail: FlowStepType = {
  description: 'Envia uma mensagem por e-mail',
  group: 'Mensagens',
  id: 'send-email',
  kind: 'action',
  label: 'Enviar e-mail',
}

const readRecord: FlowStepType = {
  group: 'Dados',
  id: 'read-record',
  kind: 'trigger',
  label: 'Ler registro',
}

const groups: FlowStepGroup[] = [
  { label: 'Mensagens', types: [sendEmail] },
  { label: 'Dados', types: [readRecord] },
]

const meta = preview.type<{ args: FlowStepLibraryProps }>().meta({
  args: { ...flowStepLibraryPtBr, groups, onAdd: fn() },
  component: metaComponent<FlowStepLibraryProps>(FlowStepLibrary),
  decorators: [EditorFrame],
  parameters: fullScreen,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/Behaviors',
})

const item = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Enviar e-mail' })

export const ClickCallsOnAdd = meta.story({
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Ler registro' }),
    )
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
})

export const KeyboardAddsStep = meta.story({
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const tabTo = async (target: Element) => {
      for (
        let step = 0;
        step < 10 && document.activeElement !== target;
        step += 1
      )
        await userEvent.tab()
      await expect(target).toHaveFocus()
    }

    await tabTo(canvas.getByRole('button', { name: 'Enviar e-mail' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(sendEmail)

    await tabTo(canvas.getByRole('button', { name: 'Ler registro' }))
    await userEvent.keyboard(' ')
    await expect(args.onAdd).toHaveBeenCalledTimes(2)
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
})

export const DragStartWritesStepType = meta.story({
  play: async ({ args, canvasElement }) => {
    const dataTransfer = new DataTransfer()
    let effectAllowed = 'all'
    Object.defineProperty(dataTransfer, 'effectAllowed', {
      get: () => effectAllowed,
      set: (value: string) => {
        effectAllowed = value
      },
    })
    item(canvasElement).dispatchEvent(
      new DragEvent('dragstart', {
        bubbles: true,
        cancelable: true,
        dataTransfer,
      }),
    )
    await expect(
      parseStepTransfer(dataTransfer.getData(FLOW_STEP_TRANSFER_TYPE)),
    ).toEqual(sendEmail)
    await expect(dataTransfer.getData('text/plain')).toBe('Enviar e-mail')
    await expect(effectAllowed).toBe('copy')
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
})

export const DisabledBlocksClickAndDrag = meta.story({
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = item(canvasElement)
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('draggable', 'false')
    button.click()
    await expect(args.onAdd).not.toHaveBeenCalled()
  },
})

export const SwitchesToListAndBack = meta.story({
  args: { onLayoutChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const display = within(canvas.getByRole('group', { name: 'Exibição' }))
    const list = display.getByRole('button', { name: 'Lista' })
    const grid = display.getByRole('button', { name: 'Grade' })
    const email = canvas.getByRole('button', { name: 'Enviar e-mail' })
    const width = email.offsetWidth
    await expect(grid).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(list)
    await expect(args.onLayoutChange).toHaveBeenLastCalledWith('list')
    await expect(email.offsetWidth).toBeGreaterThan(width)
    await expect(list).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(list)
    await expect(list).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(grid)
    await expect(args.onLayoutChange).toHaveBeenLastCalledWith('grid')
    await expect(email.offsetWidth).toBe(width)
  },
})

export const FilterKeepsTheChosenGroup = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Filtrar passos' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Grupo' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: readRecord.group }),
    )
    await waitFor(() =>
      expect(canvasElement.querySelectorAll('fieldset')).toHaveLength(1),
    )
    await expect(
      canvasElement.querySelector('fieldset > legend'),
    ).toHaveTextContent(readRecord.group)
    await expect(
      canvasElement.querySelector('[data-slot="record-group-filter-trigger"]'),
    ).toHaveAccessibleName('Filtrar passos (1)')
  },
})

export const PickerAddsTheFirstMatchOnEnter = meta.story({
  render: ({ onAdd }) => (
    <FlowStepPicker
      {...flowStepPickerPtBr}
      anchor={{ getBoundingClientRect: () => new DOMRect(40, 40, 0, 0) }}
      groups={groups}
      onOpenChange={() => {}}
      onPick={onAdd}
      open
      place="Depois de Novo lead"
    />
  ),
  play: async ({ args }) => {
    const search = await screen.findByRole('combobox', { name: 'Buscar passo' })
    await expect(screen.getByText('Depois de Novo lead')).toBeInTheDocument()
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.type(search, 'registro')
    await waitFor(() =>
      expect(screen.queryByRole('option', { name: /Enviar/ })).toBeNull(),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onAdd).toHaveBeenCalledOnce()
    await expect(args.onAdd).toHaveBeenLastCalledWith(readRecord)
  },
})
