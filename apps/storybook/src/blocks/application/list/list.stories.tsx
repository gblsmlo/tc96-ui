import type { Meta, StoryObj } from '@storybook/react-vite'
import { List1 as List1Block } from '@tc96/blocks/application/list/list-1'
import { fn } from 'storybook/test'
import { metrics } from './fixtures/list-1.ts'
import { List2 as List2Block } from '@tc96/blocks/application/list/list-2'
import { entries } from './fixtures/list-2.ts'
import { List3 as List3Block } from '@tc96/blocks/application/list/list-3'
import { transactions } from './fixtures/list-3.ts'
import { List4 as List4Block } from '@tc96/blocks/application/list/list-4'
import { integrations } from './fixtures/list-4.ts'
import { List5 as List5Block } from '@tc96/blocks/application/list/list-5'
import { modules } from './fixtures/list-5.ts'
import { List6 as List6Block } from '@tc96/blocks/application/list/list-6'
import { movers } from './fixtures/list-6.ts'
import { list1PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-1.ts'
import { list2PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-2.ts'
import { list3PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-3.ts'
import { list4PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-4.ts'
import { list5PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-5.ts'
import { list6PtBr } from '../../../vocabulary/pt-br/blocks/application/list/list-6.ts'

const meta = {
  component: List1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    List2: List2Block,
    List3: List3Block,
    List4: List4Block,
    List5: List5Block,
    List6: List6Block,
  },
  title: 'Blocks/Application/List',
} satisfies Meta<typeof List1Block>

export default meta

export const List1: StoryObj<typeof List1Block> = {
  args: { ...list1PtBr, metrics, onRetry: fn() },
  name: 'List1',
}

export const List2: StoryObj<typeof List2Block> = {
  args: { entries, onRangeChange: fn(), onRetry: fn(), range: '30d' },
  name: 'List2',
  render: (args) => <List2Block {...list2PtBr} locale="pt-BR" {...args} />,
}

export const List3: StoryObj<typeof List3Block> = {
  args: { onPeriodChange: fn(), onRetry: fn(), period: 'month', transactions },
  name: 'List3',
  render: (args) => <List3Block {...list3PtBr} locale="pt-BR" {...args} />,
}

export const List4: StoryObj<typeof List4Block> = {
  args: { integrations, onConnect: fn(), onRetry: fn() },
  name: 'List4',
  render: (args) => <List4Block {...list4PtBr} {...args} />,
}

export const List5: StoryObj<typeof List5Block> = {
  args: { modules, onAdd: fn(), onBrowseMore: fn(), onRetry: fn() },
  name: 'List5',
  render: (args) => <List5Block {...list5PtBr} {...args} />,
}

export const List6: StoryObj<typeof List6Block> = {
  args: { movers, onQueryChange: fn(), onRetry: fn(), query: '' },
  name: 'List6',
  render: (args) => <List6Block {...list6PtBr} locale="pt-BR" {...args} />,
}
