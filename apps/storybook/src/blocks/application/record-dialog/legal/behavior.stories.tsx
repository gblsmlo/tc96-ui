import type { Meta, StoryObj } from '@storybook/react-vite'
import type { LegalRecordDialogValues } from '@tc96/ui/blocks/application/record-dialog/legal'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ComposedLegalRecordDialog } from './legal-record-dialog-layouts.tsx'

interface BehaviorArgs {
  onBack: (values: LegalRecordDialogValues) => void
}

const meta = {
  args: { onBack: fn() },
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Legal/Behavior',
} satisfies Meta<BehaviorArgs>

export default meta

type Story = StoryObj<BehaviorArgs>

const matterDialog = () => screen.findByRole('dialog', { name: /Novo|New/ })

export const AMatterOpenedFromAnOuterStepOffersBack: Story = {
  play: async ({ args }) => {
    const dialog = await matterDialog()
    const title = within(dialog).getByRole('textbox', { name: /Título|Title/ })

    await userEvent.type(title, 'Caso Silva')
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Voltar|Back/ }),
    )

    await expect(args.onBack).toHaveBeenCalledTimes(1)
    await expect(args.onBack).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Caso Silva' }),
    )
  },
  render: ({ onBack }) => (
    <ComposedLegalRecordDialog kind="matter" onBack={onBack} />
  ),
}

export const AMatterWithoutAnOuterStepHasNoBack: Story = {
  play: async () => {
    const dialog = await matterDialog()

    await expect(
      within(dialog).queryByRole('button', { name: /Voltar|Back/ }),
    ).toBeNull()
  },
  render: () => <ComposedLegalRecordDialog kind="matter" />,
}

function BackAndForth({ onBack }: Readonly<Pick<BehaviorArgs, 'onBack'>>) {
  const [kept, setKept] = useState<
    Partial<LegalRecordDialogValues> | undefined
  >()
  const [key, setKey] = useState(0)

  return (
    <ComposedLegalRecordDialog
      initialValues={kept}
      key={key}
      kind="matter"
      onBack={(values) => {
        setKept(values)
        setKey((current) => current + 1)
        onBack(values)
      }}
    />
  )
}

export const InitialValuesFillTheMatterForm: Story = {
  play: async () => {
    const dialog = await matterDialog()
    const title = within(dialog).getByRole('textbox', { name: /Título|Title/ })

    await userEvent.type(title, 'Caso Silva')
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Voltar|Back/ }),
    )

    await waitFor(async () =>
      expect(
        within(await matterDialog()).getByRole('textbox', {
          name: /Título|Title/,
        }),
      ).toHaveValue('Caso Silva'),
    )
  },
  render: ({ onBack }) => <BackAndForth onBack={onBack} />,
}

export const BackWaitsWhileTheMatterSaves: Story = {
  play: async ({ args }) => {
    const dialog = await matterDialog()
    const back = () =>
      within(dialog).getByRole('button', { name: /Voltar|Back/ })

    await userEvent.type(
      within(dialog).getByRole('textbox', { name: /Título|Title/ }),
      'Caso Silva',
    )
    await expect(back()).toBeEnabled()
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Criar caso|Create/ }),
    )

    await waitFor(() => expect(back()).toBeDisabled())
    await expect(args.onBack).not.toHaveBeenCalled()
  },
  render: ({ onBack }) => (
    <ComposedLegalRecordDialog
      kind="matter"
      onBack={onBack}
      onSave={() => new Promise<void>(() => undefined)}
    />
  ),
}

export const TheMatterFieldsLockWhileItSaves: Story = {
  play: async () => {
    const dialog = await matterDialog()
    const title = within(dialog).getByRole('textbox', { name: /Título|Title/ })

    await userEvent.type(title, 'Caso Silva')
    await expect(title).toBeEnabled()
    await userEvent.click(
      within(dialog).getByRole('button', { name: /Criar caso|Create/ }),
    )

    await waitFor(() => expect(title).toBeDisabled())
    for (const select of within(dialog).getAllByRole('combobox'))
      await expect(select).toBeDisabled()
  },
  render: () => (
    <ComposedLegalRecordDialog
      kind="matter"
      onSave={() => new Promise<void>(() => undefined)}
    />
  ),
}
