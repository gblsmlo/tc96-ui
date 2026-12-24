import { PhoneProperty } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPhoneCountries, ptBRPropertyLabels } from '../../properties-labels'
import { PhoneCanvas } from './phone-fixtures'

const PHONE = '+5511987654321'
const OTHER = '+5511912345678'
const PHONE_LABEL = '+55 11 98765 4321'

const meta = preview.meta({
  args: {
    ...ptBRPhoneCountries,
    action: fn(),
    ariaLabel: 'Telefones',
    labels: ptBRPropertyLabels.phone,
    placeholder: 'Sem telefone',
    value: [],
  },
  component: PhoneProperty,
  decorators: [PhoneCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PhoneProperty/Behaviors',
})

const openEditor = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Adicionar telefone' }),
  )
  return within(
    await screen.findByRole('dialog', { name: 'Adicionar telefone' }),
  )
}

const dialogClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const closeDialog = async () => {
  await userEvent.keyboard('{Escape}')
  await dialogClosed()
}

type Editor = Awaited<ReturnType<typeof openEditor>>

const entry = (editor: Editor, name: string) =>
  editor.getByRole('textbox', { name })

const save = (editor: Editor) =>
  userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

export const NationalNumberIsReportedAsE164 = meta.story({
  args: { value: [PHONE] },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await expect(entry(editor, 'Principal')).toHaveValue('(11) 98765-4321')

    await userEvent.click(
      editor.getByRole('button', { name: 'Adicionar outro' }),
    )
    await userEvent.type(entry(editor, 'Secundário'), '(11) 91234-5678')
    await save(editor)
    await dialogClosed()

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([PHONE, OTHER], {
      added: OTHER,
      previousValue: [PHONE],
      removed: null,
    })
  },
})

export const DefaultCountryReachesTheFields = meta.story({
  args: { defaultCountry: 'PT' },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await userEvent.type(entry(editor, 'Principal'), '912 345 678')

    await expect(
      editor.getByRole('combobox', { name: 'País: Portugal' }),
    ).toBeInTheDocument()
    await save(editor)
    await dialogClosed()
    await expect(args.action).toHaveBeenCalledWith(['+351912345678'], {
      added: '+351912345678',
      previousValue: [],
      removed: null,
    })
  },
})

export const IncompleteNumberIsRefusedInTheField = meta.story({
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await userEvent.type(entry(editor, 'Principal'), '+55119876')
    await userEvent.keyboard('{Enter}')

    await expect(await editor.findByRole('alert')).toHaveTextContent(
      'Informe um telefone válido.',
    )
    await expect(entry(editor, 'Principal')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
})

export const DuplicateNumberIsRefused = meta.story({
  args: { value: [PHONE] },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await userEvent.click(
      editor.getByRole('button', { name: 'Adicionar outro' }),
    )
    await userEvent.type(entry(editor, 'Secundário'), PHONE)
    await save(editor)

    await expect(await editor.findByRole('alert')).toHaveTextContent(
      'Este telefone já está na lista.',
    )
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
})

export const RemoveReportsTheNumber = meta.story({
  args: { value: [PHONE, OTHER] },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Remover telefone ${PHONE_LABEL}` }),
    )

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([OTHER], {
      added: null,
      previousValue: [PHONE, OTHER],
      removed: PHONE,
    })
  },
})

export const ListTriggerOpensTheEntries = meta.story({
  args: { display: 'trigger', value: [PHONE, OTHER] },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Telefones: ${PHONE_LABEL} +1` }),
    )

    const editor = within(await screen.findByRole('dialog'))
    await expect(entry(editor, 'Principal')).toHaveValue('(11) 98765-4321')
    await expect(entry(editor, 'Secundário')).toHaveValue('(11) 91234-5678')
    await closeDialog()
  },
})
