import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { CheckboxCard } from '@tc96/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { CheckboxCardCanvas } from './checkbox-card-canvas.tsx'
import {
  type CheckboxCardControls,
  checkboxCardControlArgs,
} from './checkbox-card-controls.ts'
import {
  ComposedCheckboxCard,
  StackedCardsFormation,
} from './checkbox-card-layouts.tsx'

interface CheckboxCardStoryArgs extends CheckboxCardControls {
  onCheckedChange: (checked: boolean) => void
  onValueChange: (value: string[]) => void
}

const meta = {
  args: {
    ...checkboxCardControlArgs,
    onCheckedChange: fn(),
    onValueChange: fn(),
  },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  render: ({ onValueChange, ...controls }) => (
    <ComposedCheckboxCard {...controls} />
  ),
  title: 'Patterns/CheckboxCard',
} satisfies Meta<CheckboxCardStoryArgs>

export default meta

type Story = StoryObj<CheckboxCardStoryArgs>

export const Default: Story = {
  render: () => (
    <CheckboxCard
      description="Describe what checking the box does."
      title="Label text"
    />
  ),
}

export const StackedCards: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Cards in a `CheckboxGroup`, 8px apart, each with its own `value`. For several choices that need a line of detail.',
      },
    },
  },
  render: () => <StackedCardsFormation />,
}

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CheckboxCard
      description={<Slot name="description" />}
      title={<Slot name="title" />}
    />
  ),
}

const slot = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${name}"]`)

export const ClickingTheCardTogglesTheCheckbox: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')

    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByText(checkboxCardControlArgs.description))
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'true'),
    )
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await userEvent.click(canvas.getByText(checkboxCardControlArgs.title))
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'false'),
    )
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(2)
  },
}

export const TitleNamesTheCheckboxAndDescriptionDescribesIt: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: checkboxCardControlArgs.title,
    })

    await expect(checkbox).toHaveAccessibleDescription(
      checkboxCardControlArgs.description,
    )
  },
}

export const NoDescriptionWithoutDescription: Story = {
  tags: ['!dev', '!autodocs'],
  args: { description: '' },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', {
      name: checkboxCardControlArgs.title,
    })

    await expect(slot(canvasElement, 'checkbox-card-description')).toBeNull()
    await expect(checkbox).not.toHaveAttribute('aria-describedby')
  },
}

export const CheckedCardTakesAnAccentBackground: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const card = slot(canvasElement, 'checkbox-card') as HTMLElement
    const unchecked = getComputedStyle(card).backgroundColor

    await userEvent.click(card)
    await waitFor(() =>
      expect(getComputedStyle(card).backgroundColor).not.toBe(unchecked),
    )
  },
}

export const DisabledCardIgnoresClicks: Story = {
  tags: ['!dev', '!autodocs'],
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')

    await userEvent.click(slot(canvasElement, 'checkbox-card') as HTMLElement)
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
  },
}

export const InvalidMarksTheCheckbox: Story = {
  tags: ['!dev', '!autodocs'],
  args: { invalid: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('checkbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  },
}

export const SpaceTogglesTheFocusedCheckbox: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')

    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(checkbox).toHaveAttribute('aria-checked', 'true'),
    )
  },
}

export const GroupTogglesEachCard: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <StackedCardsFormation onValueChange={args.onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const email = canvas.getByRole('checkbox', { name: 'Email' })
    const push = canvas.getByRole('checkbox', { name: 'Push' })

    await expect(email).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(canvas.getByText('A notification on the mobile app'))
    await waitFor(() => expect(push).toHaveAttribute('aria-checked', 'true'))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['email', 'push'],
      expect.anything(),
    )
    await userEvent.click(canvas.getByText('A message to your inbox'))
    await waitFor(() => expect(email).toHaveAttribute('aria-checked', 'false'))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['push'],
      expect.anything(),
    )
  },
}

const deadlineChannels = [
  {
    description: 'Um resumo diário na sua caixa de entrada',
    id: 'email',
    title: 'E-mail',
  },
  {
    description: 'Um aviso no celular quando um prazo vence hoje',
    id: 'push',
    title: 'Notificação no celular',
  },
  {
    description: 'Um alerta na barra do app a cada nova intimação',
    id: 'app',
    title: 'Alerta no app',
  },
] as const

export const DeadlineAlerts: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'Where the deadline alerts reach a lawyer, on the [Stacked Cards](?path=/story/patterns-checkboxcard--stacked-cards) layout: E-mail and Alerta no app start checked.',
      },
    },
  },
  render: () => (
    <CheckboxGroup
      aria-label="Canais de aviso"
      className="items-stretch gap-2"
      defaultValue={['email', 'app']}
    >
      {deadlineChannels.map((channel) => (
        <CheckboxCard
          description={channel.description}
          key={channel.id}
          title={channel.title}
          value={channel.id}
        />
      ))}
    </CheckboxGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByRole('checkbox')).toHaveLength(3)
    await expect(
      canvas.getByRole('checkbox', { name: 'E-mail' }),
    ).toHaveAttribute('aria-checked', 'true')
  },
}

export const AcceptTerms: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: {
    docs: {
      description: {
        story:
          'One card on its own, at the end of a sign-up: the lawyer confirms the terms before going on.',
      },
    },
  },
  render: () => (
    <CheckboxCard
      description="Li e concordo com o contrato de prestação de serviços."
      required
      title="Termos de uso"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('checkbox', { name: 'Termos de uso' }),
    ).toBeRequired()
  },
}
