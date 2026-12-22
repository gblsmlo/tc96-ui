import { Button } from '@tc96/primitives/button'
import { Group, GroupSeparator } from '@tc96/primitives/group'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AddItemInput,
  groupArgs,
  NestedGroupPair,
  PriceInput,
  stackedButtons,
} from './group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Group/Behaviors',
  component: Group,
  tags: ['!autodocs'],
  args: groupArgs,
  argTypes: { children: { control: false } },
})

const colorOfToken = (container: HTMLElement, token: string) => {
  const probe = document.createElement('span')
  probe.style.backgroundColor = `var(${token})`
  container.append(probe)
  const color = getComputedStyle(probe).backgroundColor
  probe.remove()
  return color
}

export const JoinsItsControlsIntoOneRow = meta.story({
  play: async ({ canvas }) => {
    const image = canvas
      .getByRole('button', { name: 'Image' })
      .getBoundingClientRect()
    const video = canvas
      .getByRole('button', { name: 'Video' })
      .getBoundingClientRect()
    const separator = canvas.getAllByRole('separator')[0]
    const line = separator?.getBoundingClientRect()
    await expect(line?.height).toBeCloseTo(image.height, 1)
    await expect(line?.left).toBeCloseTo(image.right, 1)
    await expect(video.left).toBeCloseTo(line?.right ?? 0, 1)
  },
})

export const JoinsItsControlsIntoOneColumn = meta.story({
  args: { children: stackedButtons, orientation: 'vertical' },
  play: async ({ canvas }) => {
    const image = canvas
      .getByRole('button', { name: 'Image' })
      .getBoundingClientRect()
    const video = canvas
      .getByRole('button', { name: 'Video' })
      .getBoundingClientRect()
    const line = canvas.getAllByRole('separator')[0]?.getBoundingClientRect()
    await expect(video.left).toBeCloseTo(image.left, 1)
    await expect(video.width).toBeCloseTo(image.width, 1)
    await expect(line?.top).toBeCloseTo(image.bottom, 1)
    await expect(video.top).toBeCloseTo(line?.bottom ?? 0, 1)
  },
})

export const DrawsAVerticalSeparatorByDefault = meta.story({
  render: (args) => (
    <Group {...args}>
      <Button variant="outline">Image</Button>
      <GroupSeparator />
      <Button variant="outline">Video</Button>
    </Group>
  ),
  play: async ({ canvas }) => {
    const separator = canvas.getByRole('separator')
    await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
    const line = separator.getBoundingClientRect()
    await expect(line.height).toBeGreaterThan(line.width)
  },
})

export const SpacesNestedGroupsApart = meta.story({
  render: () => <NestedGroupPair />,
  play: async ({ canvas }) => {
    const first = canvas
      .getByRole('group', { name: 'First group' })
      .getBoundingClientRect()
    const second = canvas
      .getByRole('group', { name: 'Second group' })
      .getBoundingClientRect()
    await expect(second.left - first.right).toBeCloseTo(8, 1)
  },
})

export const KeepsEachControlItsOwnTabStop = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Image' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Video' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Link' })).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(canvas.getByRole('button', { name: 'Video' })).toHaveFocus()
  },
})

export const KeepsFocusInPlaceOnArrowKeys = meta.story({
  play: async ({ canvas, userEvent }) => {
    const image = canvas.getByRole('button', { name: 'Image' })
    await userEvent.tab()
    await expect(image).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}{ArrowDown}{End}')
    await expect(image).toHaveFocus()
  },
})

export const RaisesTheFocusedControlAboveItsNeighbours = meta.story({
  play: async ({ canvas, userEvent }) => {
    const image = canvas.getByRole('button', { name: 'Image' })
    const video = canvas.getByRole('button', { name: 'Video' })
    await userEvent.tab()
    await expect(getComputedStyle(image).zIndex).toBe('1')
    await expect(getComputedStyle(video).zIndex).toBe('auto')
    await userEvent.tab()
    await expect(getComputedStyle(video).zIndex).toBe('1')
    await expect(getComputedStyle(image).zIndex).toBe('auto')
  },
})

export const ColorsTheSeparatorBesideTheFocusedInput = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <AddItemInput />
      <PriceInput />
    </div>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const ring = colorOfToken(canvasElement, '--color-ring')
    const [before, after] = canvas.getAllByRole('separator')
    const background = (element: HTMLElement | undefined) =>
      element ? getComputedStyle(element).backgroundColor : ''
    await expect(background(before)).not.toBe(ring)
    await expect(background(after)).not.toBe(ring)

    await userEvent.click(canvas.getByRole('textbox', { name: 'Item name' }))
    await expect(background(before)).toBe(ring)
    await expect(background(after)).not.toBe(ring)

    await userEvent.click(
      canvas.getByRole('textbox', { name: 'Enter the amount' }),
    )
    await expect(background(before)).not.toBe(ring)
    await expect(background(after)).toBe(ring)
  },
})

export const KeepsItsControlsUsable = meta
  .type<{ args: { onAdd?: () => void } }>()
  .story({
    args: { onAdd: fn() },
    render: ({ onAdd }) => <AddItemInput onAdd={onAdd} />,
    play: async ({ args, canvas, userEvent }) => {
      const input = canvas.getByRole('textbox', { name: 'Item name' })
      await userEvent.type(input, 'New project')
      await expect(input).toHaveValue('New project')
      await userEvent.click(canvas.getByRole('button', { name: 'Add' }))
      await expect(args.onAdd).toHaveBeenCalledOnce()
    },
  })

export const FocusesTheInputFromItsTextLabel = meta.story({
  render: () => <PriceInput />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('USD'))
    await expect(
      canvas.getByRole('textbox', { name: 'Enter the amount' }),
    ).toHaveFocus()
  },
})
