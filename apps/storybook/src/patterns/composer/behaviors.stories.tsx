import type { Meta, StoryObj } from '@storybook/react-vite'
import { Composer, getComposerText } from '@tc96/patterns'
import { expect, fn, mocked, screen, waitFor } from 'storybook/test'
import {
  ComposedComposer,
  ComposerCanvas,
  type ComposerStoryArgs,
  CustomControlComposer,
  composerArgs,
  loadingPeople,
  SuggestionsCanvas,
  textDraft,
} from './composer-fixtures'

const meta = {
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  beforeEach: ({ args }) => {
    if (args.onAction) mocked(args.onAction).mockClear()
    if (args.onSubmit) mocked(args.onSubmit).mockClear()
  },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/Behaviors',
} satisfies Meta<ComposerStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

const suggestionArgs = {
  placeholder: 'Type @ to mention, / for actions',
  suggestions: true,
}

export const SendStaysDisabledUntilThereIsText: Story = {
  play: async ({ canvas, userEvent }) => {
    const send = canvas.getByRole('button', { name: 'Send message' })
    await expect(send).toBeDisabled()
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), 'Hi')
    await expect(send).toBeEnabled()
  },
}

export const EnterSubmitsTheDraft: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Hi')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledWith(textDraft('Hi'))
  },
}

export const SubmitKeepsTheDraft: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Hi')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(input).toHaveTextContent('Hi')
  },
}

export const ShiftEnterAddsALineInTheTextarea: Story = {
  args: { input: 'textarea' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await expect(input.tagName).toBe('TEXTAREA')
    await userEvent.type(input, 'First line{Shift>}{Enter}{/Shift}second')
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(args.onSubmit).toHaveBeenCalledWith(
      textDraft('First line\nsecond'),
    )
  },
}

export const EnterAddsALineWhenSubmitOnEnterIsNever: Story = {
  args: { input: 'textarea', submitOnEnter: 'never' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'One{Enter}Two')
    await expect(input).toHaveValue('One\nTwo')
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const ResetClearsTheDraft: Story = {
  render: () => <CustomControlComposer />,
  play: async ({ canvas, userEvent }) => {
    const reset = canvas.getByRole('button', { name: 'Reset' })
    await expect(reset).toBeDisabled()
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Draft')
    await userEvent.click(reset)
    await expect(input).toHaveTextContent('')
    await expect(reset).toBeDisabled()
  },
}

export const SubmitDisabledIgnoresEnter: Story = {
  args: { submitDisabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Still editable{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('button', { name: 'Send message' }),
    ).toBeDisabled()
  },
}

export const AllowEmptySubmitsAnEmptyDraft: Story = {
  args: { allowEmpty: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(args.onSubmit).toHaveBeenCalledWith([])
  },
}

export const DisabledBlocksTheInputAndSend: Story = {
  args: { disabled: true, input: 'textarea' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Message' }),
    ).toBeDisabled()
    await expect(
      canvas.getByRole('button', { name: 'Send message' }),
    ).toBeDisabled()
  },
}

export const ReadOnlyKeepsTheDraftSelectable: Story = {
  args: {
    defaultText: 'Sent drafts stay selectable.',
    input: 'textarea',
    readOnly: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await expect(input).toHaveAttribute('readonly')
    await expect(input).toHaveValue('Sent drafts stay selectable.')
  },
}

export const SelectingAMentionInsertsAToken: Story = {
  args: suggestionArgs,
  decorators: [SuggestionsCanvas],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Ping @sam')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Sam Rivera' }),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
    const onSubmit = args.onSubmit
    await expect(onSubmit).toBeDefined()
    if (!onSubmit) return
    const draft = mocked(onSubmit).mock.calls[0]?.[0]
    await expect(draft).toBeDefined()
    await expect(getComposerText(draft ?? []).trim()).toBe('Ping @Sam Rivera')
  },
}

export const SlashActionCallsOnAction: Story = {
  args: suggestionArgs,
  decorators: [SuggestionsCanvas],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, '/sum')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Summarize' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'summarize' }),
      expect.objectContaining({ character: '/' }),
    )
    await expect(input).not.toHaveTextContent('/sum')
  },
}

export const MentionButtonOpensSuggestions: Story = {
  args: suggestionArgs,
  decorators: [SuggestionsCanvas],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Mention someone' }),
    )
    const option = await screen.findByRole('option', { name: 'Jordan Lee' })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(option).not.toBeInTheDocument())
  },
}

export const LoadingStatusShowsWhileSearching: Story = {
  args: { ...suggestionArgs, triggers: [loadingPeople] },
  decorators: [SuggestionsCanvas],
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), '@a')
    const status = await screen.findByText('Searching people…')
    await waitFor(() => expect(status).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(status).not.toBeInTheDocument())
  },
}
