import { Composer, getComposerText } from '@tc96/patterns'
import { expect, fn, mocked, screen, waitFor } from 'storybook/test'
import {
  ComposerCanvas,
  loadingPeople,
  SuggestionsCanvas,
  textDraft,
} from './composer-fixtures'
import {
  ComposedComposer,
  ComposerBeforeButton,
  type ComposerStoryArgs,
  CustomControlComposer,
  composerArgs,
} from './composer-harness'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposerStoryArgs }>().meta({
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Composer/Behaviors',
})

const suggestionArgs = {
  placeholder: 'Type @ to mention, / for actions',
  suggestions: true,
}

export const SendStaysDisabledUntilThereIsText = meta.story({
  play: async ({ canvas, userEvent }) => {
    const send = canvas.getByRole('button', { name: 'Send message' })
    await expect(send).toBeDisabled()
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), 'Hi')
    await expect(send).toBeEnabled()
  },
})

export const EnterSubmitsTheDraftAndKeepsIt = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Hi')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledWith(textDraft('Hi'))
    await expect(input).toHaveTextContent('Hi')
  },
})

export const ShiftEnterAddsALineInTheTextarea = meta.story({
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
})

export const EnterAddsALineWhenSubmitOnEnterIsNever = meta.story({
  args: { input: 'textarea', submitOnEnter: 'never' },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'One{Enter}Two')
    await expect(input).toHaveValue('One\nTwo')
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})

export const ResetClearsTheDraft = meta.story({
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
})

export const SubmitDisabledIgnoresEnter = meta.story({
  args: { submitDisabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Still editable{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('button', { name: 'Send message' }),
    ).toBeDisabled()
  },
})

export const AllowEmptySubmitsAnEmptyDraft = meta.story({
  args: { allowEmpty: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(args.onSubmit).toHaveBeenCalledWith([])
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { defaultText: 'Hi', disabled: true },
  render: (args) => <ComposerBeforeButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Archive' })).toHaveFocus()
  },
})

export const ReadOnlyIgnoresTyping = meta.story({
  args: { defaultText: 'Sent', readOnly: true },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.click(input)
    await userEvent.keyboard(' again')
    await expect(input).toHaveTextContent(/^Sent$/)
  },
})

export const SelectingAMentionInsertsAToken = meta.story({
  args: suggestionArgs,
  decorators: [SuggestionsCanvas],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Ping @sam')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Sam Rivera' }),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledOnce())
    const [draft] = args.onSubmit
      ? (mocked(args.onSubmit).mock.lastCall ?? [])
      : []
    await expect(getComposerText(draft ?? []).trim()).toBe('Ping @Sam Rivera')
  },
})

export const SlashActionCallsOnAction = meta.story({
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
})

export const MentionButtonOpensSuggestions = meta.story({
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
    await expect(option).not.toBeInTheDocument()
  },
})

export const LoadingStatusShowsWhileSearching = meta.story({
  args: { ...suggestionArgs, triggers: [loadingPeople] },
  decorators: [SuggestionsCanvas],
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), '@a')
    const status = await screen.findByText('Searching people…')
    await waitFor(() => expect(status).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(status).not.toBeInTheDocument())
    await expect(status).not.toBeInTheDocument()
  },
})
