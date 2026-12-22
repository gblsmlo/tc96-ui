import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardPanel } from '@tc96/primitives/card'
import { expect } from 'storybook/test'
import { CardCanvas, CardWithSeparators } from './card-fixtures.tsx'

const meta = {
  title: 'Primitives/Card/Sizes',
  component: Card,
  tags: ['!autodocs'],
  argTypes: { render: { control: false } },
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  render: (args) => <CardWithSeparators {...args} />,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

const panelPadding = (panel: Element | null) =>
  panel ? getComputedStyle(panel).padding : null

const expectPanelPadding = async (
  canvasElement: HTMLElement,
  value: string,
) => {
  await expect(
    panelPadding(canvasElement.querySelector('[data-slot="card-panel"]')),
  ).toBe(value)
}

export const Compact: Story = {
  args: { density: 'compact' },
  play: async ({ canvasElement }) => {
    await expectPanelPadding(canvasElement, '16px')
  },
}

export const Medium: Story = {
  args: { density: 'medium' },
  play: async ({ canvasElement }) => {
    await expectPanelPadding(canvasElement, '20px')
  },
}

export const Comfortable: Story = {
  args: { density: 'comfortable' },
  play: async ({ canvasElement }) => {
    await expectPanelPadding(canvasElement, '24px')
  },
}

export const NestedKeepsItsOwnDensity: Story = {
  render: () => (
    <Card data-testid="outer" density="compact">
      <CardPanel>
        <Card data-testid="inner">
          <CardPanel>A card inside another card.</CardPanel>
        </Card>
      </CardPanel>
    </Card>
  ),
  play: async ({ canvas }) => {
    await expect(
      panelPadding(canvas.getByTestId('outer').firstElementChild),
    ).toBe('16px')
    await expect(
      panelPadding(canvas.getByTestId('inner').firstElementChild),
    ).toBe('24px')
  },
}
