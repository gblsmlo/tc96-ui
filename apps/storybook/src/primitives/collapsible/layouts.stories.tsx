import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import {
  Chevron,
  collapsibleArgs,
  Text,
  trigger,
  triggerClassName,
  withWidth,
} from './collapsible-fixtures.tsx'

const meta = {
  title: 'Primitives/Collapsible/Layouts',
  component: Collapsible,
  tags: ['!autodocs'],
  args: collapsibleArgs,
  decorators: [withWidth],
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

export const FramedTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The trigger is an outlined button above the panel. Choose it when the toggle has to read as a control.',
      },
    },
  },
  render: () => (
    <Collapsible>
      <CollapsibleTrigger
        className="group/trigger"
        render={<Button variant="outline" />}
      >
        {trigger}
        <Chevron />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <Text />
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const TriggerAtEnd: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'An icon-only trigger sits at the end of a title row, with the panel below. Choose it when a heading leads the section.',
      },
    },
  },
  render: () => (
    <Collapsible>
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-sm">Section title</span>
        <CollapsibleTrigger
          aria-label={trigger}
          className="group/trigger"
          render={<Button size="icon-sm" variant="ghost" />}
        >
          <Chevron />
        </CollapsibleTrigger>
      </div>
      <CollapsiblePanel>
        <Text />
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const Nested: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A second collapsible sits inside the open panel, indented. Choose it for a two-level disclosure.',
      },
    },
  },
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className={triggerClassName}>
        {trigger}
        <Chevron />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="flex flex-col ps-4">
          <Text />
          <Collapsible>
            <CollapsibleTrigger className={triggerClassName}>
              Show more details
              <Chevron />
            </CollapsibleTrigger>
            <CollapsiblePanel>
              <Text>Describe what the inner panel reveals here.</Text>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const ChevronAtEnd: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The trigger spans the full width and pushes the chevron to the end. Choose it for list-like sections.',
      },
    },
  },
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger
        className={`${triggerClassName} w-full justify-between`}
      >
        {trigger}
        <Chevron />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <Text />
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const Stacked: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Several independent collapsibles one above the other, the first open. Choose it for a set of sections that open separately.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      {['Shipping', 'Returns', 'Warranty'].map((title, index) => (
        <Collapsible defaultOpen={index === 0} key={title}>
          <CollapsibleTrigger
            className={`${triggerClassName} w-full justify-between`}
          >
            {title}
            <Chevron />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <Text />
          </CollapsiblePanel>
        </Collapsible>
      ))}
    </div>
  ),
}
