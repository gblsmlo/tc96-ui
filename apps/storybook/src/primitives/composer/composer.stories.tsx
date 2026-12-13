import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerStatus,
  ComposerSubmit,
  ComposerToken,
  type ComposerValue,
  getComposerText,
} from '@tc96/primitives/composer'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import { loadingPeople, textDraft } from './composer-data.ts'
import { ComposerCanvas, SuggestionsCanvas } from './composer-frame.tsx'
import {
  AttachButton,
  ComposedComposer,
  CustomControlComposer,
  composerControlArgs,
  SendButton,
} from './composer-layouts.tsx'

const onAction = fn()
const onSubmit = fn()

const suggestionArgs = {
  ...composerControlArgs,
  placeholder: 'Type @ to mention, / for actions',
  suggestions: true,
}

const longDraft = Array.from(
  { length: 12 },
  (_, index) => `Line ${index + 1} of a draft that outgrows the input.`,
).join('\n')

const ControlledComposer = () => {
  const [value, setValue] = useState<ComposerValue>([])
  return (
    <div className="flex flex-col gap-2">
      <Composer
        onSubmit={() => setValue([])}
        onValueChange={setValue}
        value={value}
      >
        <ComposerInput aria-label="Message" placeholder="Write a message…" />
        <ComposerActions>
          <ComposerActionGroup>
            <AttachButton />
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            <SendButton />
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      <output className="text-muted-foreground text-xs">
        {getComposerText(value).length} characters
      </output>
    </div>
  )
}

const meta = {
  beforeEach: () => {
    onAction.mockClear()
    onSubmit.mockClear()
  },
  args: { layout: 'stacked' },
  component: Composer,
  decorators: [ComposerCanvas],
  parameters: { layout: 'centered' },
  render: ({ disabled, layout, readOnly, submitDisabled }) => (
    <ComposedComposer
      {...composerControlArgs}
      disabled={disabled ?? composerControlArgs.disabled}
      layout={layout ?? composerControlArgs.layout}
      readOnly={readOnly ?? composerControlArgs.readOnly}
      submitDisabled={submitDisabled ?? composerControlArgs.submitDisabled}
    />
  ),
  subcomponents: {
    ComposerActionGroup,
    ComposerActions,
    ComposerInput,
    ComposerItem,
    ComposerList,
    ComposerPopup,
    ComposerStatus,
    ComposerSubmit,
    ComposerToken,
  },
  title: 'Primitives/Composer',
} satisfies Meta<typeof Composer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Adaptive: Story = {
  args: { layout: 'adaptive' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const LeadingAction: Story = {
  render: () => <ComposedComposer {...composerControlArgs} leading />,
}

export const Suggestions: Story = {
  decorators: [SuggestionsCanvas],
  render: () => (
    <ComposedComposer
      {...composerControlArgs}
      placeholder="Type @ to mention, / for actions"
      suggestions
    />
  ),
}

export const CustomControl: Story = {
  render: () => <CustomControlComposer />,
}

export const Textarea: Story = {
  render: () => <ComposedComposer {...composerControlArgs} input="textarea" />,
}

export const Controlled: Story = {
  render: () => <ControlledComposer />,
}

export const LongDraft: Story = {
  render: () => (
    <ComposedComposer {...composerControlArgs} defaultText={longDraft} />
  ),
}

export const SubmitWaitsForText: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedComposer {...composerControlArgs} />,
  play: async ({ canvas }) => {
    const send = canvas.getByRole('button', { name: 'Send message' })
    await expect(send).toBeDisabled()
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), 'Hi')
    await expect(send).toBeEnabled()
  },
}

export const EnterSubmits: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer {...composerControlArgs} onSubmit={onSubmit} />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Hi')
    await userEvent.keyboard('{Enter}')
    await expect(onSubmit).toHaveBeenCalledWith(textDraft('Hi'))
  },
}

export const KeepsDraft: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer {...composerControlArgs} onSubmit={onSubmit} />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Hi')
    await userEvent.keyboard('{Enter}')
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(input).toHaveTextContent('Hi')
  },
}

export const TextareaInput: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer
      {...composerControlArgs}
      input="textarea"
      onSubmit={onSubmit}
    />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await expect(input.tagName).toBe('TEXTAREA')
    await userEvent.type(input, 'First line{Shift>}{Enter}{/Shift}second')
    await expect(onSubmit).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(onSubmit).toHaveBeenCalledWith(textDraft('First line\nsecond'))
  },
}

export const EnterAddsLine: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer
      {...composerControlArgs}
      input="textarea"
      onSubmit={onSubmit}
      submitOnEnter="never"
    />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'One{Enter}Two')
    await expect(input).toHaveValue('One\nTwo')
    await expect(onSubmit).not.toHaveBeenCalled()
  },
}

export const AdaptiveRow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedComposer {...composerControlArgs} layout="adaptive" />,
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-layout="adaptive"]'),
    ).not.toBeNull()
  },
}

export const ContextReset: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CustomControlComposer />,
  play: async ({ canvas }) => {
    const reset = canvas.getByRole('button', { name: 'Reset' })
    await expect(reset).toBeDisabled()
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Draft')
    await userEvent.click(reset)
    await expect(input).toHaveTextContent('')
    await expect(reset).toBeDisabled()
  },
}

export const SubmitDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer
      {...composerControlArgs}
      onSubmit={onSubmit}
      submitDisabled
    />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Still editable{Enter}')
    await expect(onSubmit).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('button', { name: 'Send message' }),
    ).toBeDisabled()
  },
}

export const AllowEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer {...composerControlArgs} allowEmpty onSubmit={onSubmit} />
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(onSubmit).toHaveBeenCalledWith([])
  },
}

export const DisabledInput: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer {...composerControlArgs} disabled input="textarea" />
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Message' }),
    ).toBeDisabled()
    await expect(
      canvas.getByRole('button', { name: 'Send message' }),
    ).toBeDisabled()
  },
}

export const ReadOnly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedComposer
      {...composerControlArgs}
      defaultText="Sent drafts stay selectable."
      input="textarea"
      readOnly
    />
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await expect(input).toHaveAttribute('readonly')
    await expect(input).toHaveValue('Sent drafts stay selectable.')
  },
}

export const MentionToken: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SuggestionsCanvas],
  render: () => <ComposedComposer {...suggestionArgs} onSubmit={onSubmit} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, 'Ping @sam')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Sam Rivera' }),
    )
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    const [draft] = onSubmit.mock.calls[0] ?? []
    await expect(getComposerText(draft).trim()).toBe('Ping @Sam Rivera')
  },
}

export const SlashAction: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SuggestionsCanvas],
  render: () => <ComposedComposer {...suggestionArgs} onAction={onAction} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, '/sum')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Summarize' }),
    )
    await expect(onAction).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'summarize' }),
      expect.objectContaining({ character: '/' }),
    )
    await expect(input).not.toHaveTextContent('/sum')
  },
}

export const ChipTokens: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SuggestionsCanvas],
  render: () => <ComposedComposer {...suggestionArgs} tokenVariant="chip" />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(input, '@des')
    await userEvent.click(
      await screen.findByRole('option', { name: 'Design team' }),
    )
    await expect(input).toHaveTextContent('Design team')
    await waitFor(() =>
      expect(
        input.querySelector('[data-slot="composer-token"]'),
      ).toHaveAttribute('data-variant', 'chip'),
    )
  },
}

export const MentionButton: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SuggestionsCanvas],
  render: () => <ComposedComposer {...suggestionArgs} />,
  play: async ({ canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Mention someone' }),
    )
    const option = await screen.findByRole('option', { name: 'Jordan Lee' })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(option).not.toBeInTheDocument())
  },
}

export const LoadingStatus: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [SuggestionsCanvas],
  render: () => (
    <ComposedComposer {...suggestionArgs} triggers={[loadingPeople]} />
  ),
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), '@a')
    const status = await screen.findByText('Searching people…')
    await waitFor(() => expect(status).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(status).not.toBeInTheDocument())
  },
}
