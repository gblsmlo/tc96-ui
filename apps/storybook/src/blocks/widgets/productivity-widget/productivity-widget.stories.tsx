import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProductivityWidget1 as ProductivityWidget1Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-1'
import { ProductivityWidget2 as ProductivityWidget2Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-2'
import { ProductivityWidget3 as ProductivityWidget3Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-3'
import { ProductivityWidget4 as ProductivityWidget4Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-4'
import { ProductivityWidget5 as ProductivityWidget5Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-5'
import { ProductivityWidget6 as ProductivityWidget6Block } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-6'
import { fn } from 'storybook/test'
import { productivityWidget1PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-1.ts'
import { productivityWidget2PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-2.ts'
import { productivityWidget3PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-3.ts'
import { productivityWidget4PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-4.ts'
import { productivityWidget5PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-5.ts'
import { productivityWidget6PtBr } from '../../../vocabulary/pt-br/blocks/widgets/productivity-widget/productivity-widget-6.ts'
import {
  productivityWidget6Meetings,
  meetingActions,
} from './fixtures/productivity-widget-6.tsx'
import { productivityWidget1Args } from './fixtures/productivity-widget-1.tsx'
import {
  productivityWidget2Args,
  EditableProject,
} from './fixtures/productivity-widget-2.tsx'
import { productivityWidget3Args } from './fixtures/productivity-widget-3.tsx'
import { productivityWidget4Args } from './fixtures/productivity-widget-4.tsx'
import { productivityWidget5Args } from './fixtures/productivity-widget-5.tsx'

const meta = {
  component: ProductivityWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: {
    ProductivityWidget2: ProductivityWidget2Block,
    ProductivityWidget3: ProductivityWidget3Block,
    ProductivityWidget4: ProductivityWidget4Block,
    ProductivityWidget5: ProductivityWidget5Block,
    ProductivityWidget6: ProductivityWidget6Block,
  },
  title: 'Blocks/Widgets/Productivity Widget',
} satisfies Meta<typeof ProductivityWidget1Block>

export default meta

export const ProductivityWidget1: StoryObj<typeof ProductivityWidget1Block> = {
  args: { ...productivityWidget1Args, onSelect: fn() },
  name: 'ProductivityWidget1',
  render: (args) => (
    <ProductivityWidget1Block {...productivityWidget1PtBr} {...args} />
  ),
}

export const ProductivityWidget2: StoryObj<typeof ProductivityWidget2Block> = {
  args: { ...productivityWidget2Args, onSubtaskToggle: fn() },
  name: 'ProductivityWidget2',
  render: (args) => <EditableProject {...productivityWidget2PtBr} {...args} />,
}

export const ProductivityWidget3: StoryObj<typeof ProductivityWidget3Block> = {
  args: productivityWidget3Args,
  name: 'ProductivityWidget3',
  render: (args) => (
    <ProductivityWidget3Block {...productivityWidget3PtBr} {...args} />
  ),
}

export const ProductivityWidget4: StoryObj<typeof ProductivityWidget4Block> = {
  args: { ...productivityWidget4Args, onCopy: fn() },
  name: 'ProductivityWidget4',
  render: (args) => (
    <ProductivityWidget4Block {...productivityWidget4PtBr} {...args} />
  ),
}

export const ProductivityWidget5: StoryObj<typeof ProductivityWidget5Block> = {
  args: productivityWidget5Args,
  name: 'ProductivityWidget5',
  render: (args) => (
    <ProductivityWidget5Block {...productivityWidget5PtBr} {...args} />
  ),
}

export const ProductivityWidget6: StoryObj<typeof ProductivityWidget6Block> = {
  args: {
    actions: meetingActions,
    meetings: productivityWidget6Meetings,
    onActionSelect: fn(),
    onJoin: fn(),
  },
  name: 'ProductivityWidget6',
  render: (args) => (
    <ProductivityWidget6Block {...productivityWidget6PtBr} {...args} />
  ),
}
