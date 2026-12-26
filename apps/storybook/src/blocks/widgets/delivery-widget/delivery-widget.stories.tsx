import type { Meta, StoryObj } from '@storybook/react-vite'
import { DeliveryWidget1 as DeliveryWidget1Block } from '@tc96/blocks/widgets/delivery-widget/delivery-widget-1'
import { DeliveryWidget2 as DeliveryWidget2Block } from '@tc96/blocks/widgets/delivery-widget/delivery-widget-2'
import { fn } from 'storybook/test'
import { deliveryWidget1PtBr } from '../../../vocabulary/pt-br/blocks/widgets/delivery-widget/delivery-widget-1.ts'
import { deliveryWidget2PtBr } from '../../../vocabulary/pt-br/blocks/widgets/delivery-widget/delivery-widget-2.ts'
import { delivery, deliveryActions } from './fixtures/delivery-widget-1.ts'

const meta = {
  component: DeliveryWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: { DeliveryWidget2: DeliveryWidget2Block },
  title: 'Blocks/Widgets/Delivery Widget',
} satisfies Meta<typeof DeliveryWidget1Block>

export default meta

export const DeliveryWidget1: StoryObj<typeof DeliveryWidget1Block> = {
  args: {
    actions: deliveryActions,
    delivery,
    onActionSelect: fn(),
  },
  name: 'DeliveryWidget1',
  render: (args) => <DeliveryWidget1Block {...deliveryWidget1PtBr} {...args} />,
}

export const DeliveryWidget2: StoryObj<typeof DeliveryWidget2Block> = {
  args: {
    actions: deliveryActions,
    delivery,
    onActionSelect: fn(),
  },
  name: 'DeliveryWidget2',
  render: (args) => <DeliveryWidget2Block {...deliveryWidget2PtBr} {...args} />,
}
