import type { Meta, StoryObj } from '@storybook/react-vite'
import { DeliveryWidget1 as DeliveryWidget1Block } from '@tc96/blocks/widgets/delivery-widget/delivery-widget-1'
import { fn } from 'storybook/test'
import { deliveryWidget1PtBr } from '../../../vocabulary/pt-br/blocks/widgets/delivery-widget/delivery-widget-1.ts'
import { delivery, deliveryActions } from './fixtures/delivery-widget-1.ts'

const meta = {
  component: DeliveryWidget1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/Delivery Widget',
} satisfies Meta<typeof DeliveryWidget1Block>

export default meta

export const DeliveryWidget1: StoryObj<typeof DeliveryWidget1Block> = {
  args: {
    actions: deliveryActions,
    className: 'max-w-md',
    delivery,
    onActionSelect: fn(),
  },
  name: 'DeliveryWidget1',
  render: (args) => <DeliveryWidget1Block {...deliveryWidget1PtBr} {...args} />,
}
