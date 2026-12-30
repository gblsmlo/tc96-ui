import { TextProperty } from '@tc96/patterns'
import { expect, fn, userEvent } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import { TextCanvas } from './text-fixtures'
import { ComposedText, textArgs } from './text-harness'

interface BehaviorArgs {
  onCommit: (value: string | null) => void
}

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: { onCommit: fn() },
  component: metaComponent<BehaviorArgs>(TextProperty),
  decorators: [TextCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/TextProperty/Behaviors',
})

export const AddButtonOpensTheFocusedField = meta.story({
  render: ({ onCommit }) => (
    <ComposedText
      {...textArgs}
      ariaLabel="Telefone"
      editing="trigger"
      labelsAdd="Adicionar telefone"
      labelsInputPlaceholder="+55 81 3333-0000"
      onCommit={onCommit}
      value=""
    />
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar telefone' }),
    )

    const field = canvas.getByRole('textbox', { name: 'Telefone' })
    await expect(field).toHaveFocus()
    await expect(field).toHaveAttribute('placeholder', '+55 81 3333-0000')
    await expect(args.onCommit).not.toHaveBeenCalled()
  },
})

export const EnterOpensTheFieldFromTheAddButton = meta.story({
  render: ({ onCommit }) => (
    <ComposedText
      {...textArgs}
      ariaLabel="Documento"
      editing="trigger"
      labelsFallback="Sem documento"
      onCommit={onCommit}
      value=""
    />
  ),
  play: async ({ canvas }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Sem documento' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(
      canvas.getByRole('textbox', { name: 'Documento' }),
    ).toHaveFocus()
  },
})

export const BlurCommitsTheInlineValue = meta.story({
  render: ({ onCommit }) => (
    <ComposedText
      {...textArgs}
      ariaLabel="E-mail"
      editing="inline"
      onCommit={onCommit}
      value="mariana@exemplo.com"
    />
  ),
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'E-mail' })

    await userEvent.clear(field)
    await userEvent.type(field, 'novo@exemplo.com')
    await expect(args.onCommit).not.toHaveBeenCalled()
    await userEvent.tab()

    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenCalledWith('novo@exemplo.com')
  },
})
