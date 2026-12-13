import type { Meta, StoryObj } from '@storybook/react-vite'
import { ListCanvas } from './list-view-canvas.tsx'
import { type ListControls, listControlArgs } from './list-view-controls.ts'
import {
  ComposedList,
  HeaderList,
  SingleLineList,
  SubTaskList,
} from './list-view-layouts.tsx'
import { PlaygroundList } from './list-view-playground.tsx'

const meta = {
  decorators: [ListCanvas],
  parameters: { controls: { disable: true } },
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Separated: Story = {
  render: () => <ComposedList {...listControlArgs} separated />,
}

export const TitleOnlyRows: Story = {
  render: () => (
    <ComposedList
      {...listControlArgs}
      action={false}
      description={false}
      field={false}
      leading={false}
    />
  ),
}

export const WithoutLeading: Story = {
  render: () => <ComposedList {...listControlArgs} leading={false} />,
}

export const WithoutTrailing: Story = {
  render: () => (
    <ComposedList {...listControlArgs} action={false} field={false} />
  ),
}

export const WithoutTitleTrigger: Story = {
  render: () => <ComposedList {...listControlArgs} trigger={false} />,
}

export const WithAddAction: Story = {
  render: () => <ComposedList {...listControlArgs} addAction />,
}

export const SingleLineRows: Story = {
  render: () => <SingleLineList />,
}

export const WithHeader: Story = {
  render: () => <HeaderList />,
}

export const WithSubRows: Story = {
  render: () => <SubTaskList defaultExpandedIds={['t1']} />,
}

export const GroupedBy: Story = {
  render: () => <ComposedList {...listControlArgs} grouped />,
}

export const CheckboxBeforeIcon: Story = {
  render: () => <ComposedList {...listControlArgs} selection="checkbox" />,
}

export const CheckboxOverIcon: Story = {
  render: () => <ComposedList {...listControlArgs} selection="icon" />,
}

export const GroupIcon: StoryObj<ListControls> = {
  args: listControlArgs,
  parameters: { controls: { disable: false, include: ['groupIcon'] } },
  render: (args) => <PlaygroundList {...args} />,
}

export const WithIconButton: StoryObj<ListControls> = {
  args: {
    ...listControlArgs,
    description: false,
    header: true,
    iconButton: true,
    leading: false,
    selection: 'checkbox',
  },
  render: (args) => <PlaygroundList {...args} />,
}

export const CheckboxOverIconWithHeader: StoryObj<ListControls> = {
  args: {
    ...listControlArgs,
    header: true,
    selection: 'icon',
  },
  render: (args) => <PlaygroundList {...args} />,
}

export const BeforeIconWithHeader: StoryObj<ListControls> = {
  args: {
    ...listControlArgs,
    header: true,
    selection: 'icon',
  },
  render: (args) => <PlaygroundList {...args} />,
}
