import { EmailProperty } from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { EmailCanvas } from './email-fixtures'

const ANA = 'ana@example.com'
const BIA = 'bia@example.com'
const CAIO = 'caio@example.com'
const INVALID = 'Informe um e-mail válido.'

const meta = preview.meta({
  args: {
    action: fn(),
    ariaLabel: 'E-mails',
    labels: ptBRPropertyLabels.email,
    placeholder: 'Sem e-mail',
    value: [],
  },
  component: EmailProperty,
  decorators: [EmailCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/EmailProperty/Behaviors',
})

const openEditor = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Adicionar e-mail' }),
  )
  return within(await screen.findByRole('dialog', { name: 'Adicionar e-mail' }))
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

const addAnother = (editor: Editor) =>
  editor.getByRole('button', { name: 'Adicionar outro' })

const save = (editor: Editor) =>
  userEvent.click(editor.getByRole('button', { name: 'Salvar' }))

const draftsOf = (editor: Editor) =>
  editor.getAllByRole<HTMLInputElement>('textbox').map((field) => field.value)

const alertsOf = (editor: Editor) =>
  editor.getAllByRole('alert').map((alert) => alert.textContent)

const replaceText = async (field: HTMLElement, text: string) => {
  await userEvent.clear(field)
  if (text) await userEvent.type(field, text)
}

export const AddButtonOpensItsPopup = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('button', { name: 'Adicionar e-mail' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')

    const editor = await openEditor(canvasElement)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(draftsOf(editor)).toEqual([''])
    await expect(editor.queryByRole('alert')).toBeNull()

    await closeDialog()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const SaveReportsTheTrimmedEntriesAndTheDiff = meta.story({
  args: {
    labels: {
      ...ptBRPropertyLabels.email,
      entries: ['Principal', 'Secundário', 'Terciário'],
    },
    value: [ANA, BIA],
  },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await expect(draftsOf(editor)).toEqual([ANA, BIA])

    await userEvent.click(addAnother(editor))
    await userEvent.type(entry(editor, 'Terciário'), CAIO)
    await replaceText(entry(editor, 'Principal'), `  ${ANA}  `)
    await replaceText(entry(editor, 'Secundário'), '')
    await save(editor)
    await dialogClosed()

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([ANA, CAIO], {
      added: CAIO,
      previousValue: [ANA, BIA],
      removed: BIA,
    })
  },
})

export const EnterSavesWithoutReachingTheDialogAround = meta.story({
  args: { action: undefined, onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    const outer = fn()
    await userEvent.type(entry(editor, 'Principal'), ANA)

    document.addEventListener('keydown', outer)
    await userEvent.keyboard('{Enter}')
    document.removeEventListener('keydown', outer)
    await dialogClosed()

    await expect(outer).not.toHaveBeenCalled()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith([ANA])
  },
})

export const AddAnotherNeedsAValidEntryUnderTheLimit = meta.story({
  args: { value: [ANA] },
  play: async ({ canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await expect(addAnother(editor)).toBeEnabled()

    await replaceText(entry(editor, 'Principal'), 'ab')
    await expect(addAnother(editor)).toBeDisabled()

    await replaceText(entry(editor, 'Principal'), ANA)
    await userEvent.click(addAnother(editor))
    await expect(draftsOf(editor)).toEqual([ANA, ''])

    await userEvent.type(entry(editor, 'Secundário'), BIA)
    await expect(addAnother(editor)).toBeDisabled()
    await closeDialog()
  },
})

export const RemovingADraftKeepsTheOther = meta.story({
  args: { value: [ANA, BIA] },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)

    await userEvent.click(
      editor.getByRole('button', { name: 'Remover Principal e-mail' }),
    )

    await expect(draftsOf(editor)).toEqual([BIA])
    await expect(editor.queryByRole('button', { name: /^Remover/ })).toBeNull()
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
})

export const RefusedEntryKeepsThePopupOpen = meta.story({
  args: { errorMessage: 'Já existe no workspace.' },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await expect(alertsOf(editor)).toEqual(['Já existe no workspace.'])

    await userEvent.type(entry(editor, 'Principal'), 'ana@')
    await save(editor)

    await expect(alertsOf(editor)).toEqual([INVALID, 'Já existe no workspace.'])
    await expect(entry(editor, 'Principal')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
})

export const DuplicateIsRefusedOnTheSecondEntry = meta.story({
  args: { value: [ANA] },
  play: async ({ args, canvasElement }) => {
    const editor = await openEditor(canvasElement)

    await userEvent.click(addAnother(editor))
    await userEvent.type(entry(editor, 'Secundário'), ANA)
    await save(editor)

    await expect(alertsOf(editor)).toEqual(['Este e-mail já está na lista.'])
    await expect(entry(editor, 'Principal')).not.toHaveAttribute('aria-invalid')
    await expect(entry(editor, 'Secundário')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    await expect(args.action).not.toHaveBeenCalled()
    await closeDialog()
  },
})

export const EditingAnEntryClearsOnlyItsError = meta.story({
  args: { value: [ANA, BIA] },
  play: async ({ canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await replaceText(entry(editor, 'Principal'), 'ab')
    await replaceText(entry(editor, 'Secundário'), 'cd')
    await save(editor)
    await expect(alertsOf(editor)).toEqual([INVALID, INVALID])

    await userEvent.type(entry(editor, 'Principal'), 'c@example.com')

    await expect(alertsOf(editor)).toEqual([INVALID])
    await expect(entry(editor, 'Principal')).not.toHaveAttribute('aria-invalid')
    await closeDialog()
  },
})

export const ReopeningDiscardsTheTyping = meta.story({
  args: { value: [ANA] },
  play: async ({ canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await replaceText(entry(editor, 'Principal'), CAIO)
    await closeDialog()

    await expect(draftsOf(await openEditor(canvasElement))).toEqual([ANA])
    await closeDialog()
  },
})

const NewValueWhileOpen = () => {
  const [value, setValue] = useState<readonly string[]>([ANA])

  return (
    <div onInput={() => setValue([BIA])}>
      <EmailProperty
        ariaLabel="E-mails"
        labels={ptBRPropertyLabels.email}
        onValueChange={setValue}
        placeholder="Sem e-mail"
        value={value}
      />
    </div>
  )
}

export const NewValueWhileOpenKeepsTheDrafts = meta.story({
  render: () => <NewValueWhileOpen />,
  play: async ({ canvas, canvasElement }) => {
    const editor = await openEditor(canvasElement)
    await userEvent.type(entry(editor, 'Principal'), '.br')

    await expect(await canvas.findByText(BIA)).toBeVisible()
    await expect(draftsOf(editor)).toEqual([`${ANA}.br`])
    await closeDialog()
  },
})

export const EntriesPastTheLabelsAreNumbered = meta.story({
  args: { value: [ANA, BIA, CAIO] },
  play: async ({ canvasElement }) => {
    const editor = await openEditor(canvasElement)

    await expect(editor.getByText('3')).toBeInTheDocument()
    await expect(entry(editor, 'Adicionar e-mail')).toHaveValue(CAIO)
    await closeDialog()
  },
})

export const SingleEntryHidesItsLabel = meta.story({
  args: {
    labels: { ...ptBRPropertyLabels.email, entries: ['Principal'] },
    value: [ANA],
  },
  play: async ({ canvasElement }) => {
    const editor = await openEditor(canvasElement)

    await expect(entry(editor, 'Principal')).toHaveValue(ANA)
    await expect(editor.queryByText('Principal')).toBeNull()
    await closeDialog()
  },
})

export const RemoveReportsTheAddress = meta.story({
  args: { value: [ANA, BIA] },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Remover e-mail ${ANA}` }),
    )

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([BIA], {
      added: null,
      previousValue: [ANA, BIA],
      removed: ANA,
    })
  },
})

export const InlineAddOpensAFieldInTheRow = meta.story({
  args: { editing: 'inline' },
  play: async ({ args, canvas }) => {
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    const field = await canvas.findByRole('textbox', {
      name: 'Adicionar e-mail',
    })
    await waitFor(() => expect(field).toHaveFocus())
    await expect(screen.queryByRole('dialog')).toBeNull()

    await userEvent.keyboard(BIA)
    await userEvent.tab()

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith([BIA], {
      added: BIA,
      previousValue: [],
      removed: null,
    })
  },
})

export const InlineRefusalKeepsTheField = meta.story({
  args: { editing: 'inline' },
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar e-mail' }),
    )
    const field = canvas.getByRole('textbox', { name: 'Adicionar e-mail' })
    await userEvent.type(field, 'ana@')
    await userEvent.tab()

    await expect(await canvas.findByRole('alert')).toHaveTextContent(INVALID)
    await expect(
      canvas.getByRole('textbox', { name: 'Adicionar e-mail' }),
    ).toHaveValue('ana@')
    await expect(args.action).not.toHaveBeenCalled()
  },
})

export const ListTriggerOpensTheEntries = meta.story({
  args: { display: 'trigger', value: [ANA, BIA] },
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `E-mails: ${ANA} +1` }),
    )

    const editor = within(await screen.findByRole('dialog'))
    await expect(draftsOf(editor)).toEqual([ANA, BIA])
    await closeDialog()
  },
})
