import { Frame } from '@tc96/primitives/frame'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  FrameCanvas,
  frameArgs,
  LabelledPanels,
  ListInPanelSection,
} from './frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Frame/Behaviors',
  component: Frame,
  tags: ['!autodocs'],
  decorators: [FrameCanvas],
  args: frameArgs,
  argTypes: { children: { control: false } },
})

export const AddsNoHeadingOfItsOwn = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Project members')).toBeVisible()
    await expect(canvas.queryByRole('heading')).toBeNull()
  },
})

export const ExposesHeaderAndFooterAsPageLandmarks = meta.story({
  play: async ({ canvas }) => {
    await expect(
      within(canvas.getByRole('banner')).getByText('Project members'),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('contentinfo')).getByText(
        'Changes apply at once.',
      ),
    ).toBeVisible()
  },
})

export const IsALandmarkOnlyThroughItsSection = meta.story({
  render: () => <ListInPanelSection />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Members' })).toBeVisible()
    await expect(canvas.getAllByRole('region')).toHaveLength(1)
  },
})

export const SeparatesAdjacentPanels = meta.story({
  render: () => <LabelledPanels />,
  play: async ({ canvas }) => {
    const first = canvas
      .getByRole('group', { name: 'Members' })
      .getBoundingClientRect()
    const second = canvas
      .getByRole('group', { name: 'Invitations' })
      .getBoundingClientRect()
    await expect(second.top - first.bottom).toBeCloseTo(4, 1)
  },
})

export const LetsAClassRemoveThePanelPadding = meta.story({
  render: () => <ListInPanelSection />,
  play: async ({ canvas }) => {
    const panel = canvas
      .getByRole('group', { name: 'Member list' })
      .getBoundingClientRect()
    const list = canvas.getByRole('list').getBoundingClientRect()
    await expect(list.width).toBeGreaterThan(panel.width - 4)
  },
})
