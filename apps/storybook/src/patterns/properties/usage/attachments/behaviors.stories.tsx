import { AttachmentProperty, AttachmentsProperty } from '@tc96/patterns'
import { expect, fn, userEvent } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { AttachmentsCanvas } from './attachments-fixtures'

interface BehaviorArgs {
  onRemove: () => void
  onSelect: () => void
}

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: { onRemove: fn(), onSelect: fn() },
  component: AttachmentsProperty,
  decorators: [AttachmentsCanvas],
  render: ({ onRemove, onSelect }) => (
    <AttachmentsProperty
      action={{ label: 'Anexar arquivo', onSelect }}
      ariaLabel="Arquivos"
    >
      <AttachmentProperty
        href="#contrato"
        label="Contrato.pdf"
        onRemove={onRemove}
        removeLabel="Remover Contrato.pdf"
        type="pdf"
      />
    </AttachmentsProperty>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Properties/AttachmentsProperty/Behaviors',
})

export const KeyboardReachesTheLinkAndBothButtons = meta.story({
  play: async ({ args, canvas }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('link', { name: 'Contrato.pdf' }),
    ).toHaveFocus()

    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(args.onRemove).toHaveBeenCalledOnce()
    await expect(args.onSelect).not.toHaveBeenCalled()

    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Anexar arquivo' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onSelect).toHaveBeenCalledOnce()
  },
})
