import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card1 as Card1Block } from '@tc96/blocks/application/card/card-1'
import { facts } from './fixtures/card-1.ts'
import { Card2 as Card2Block } from '@tc96/blocks/application/card/card-2'
import { fn } from 'storybook/test'
import { integrations } from './fixtures/card-2.ts'
import { Card3 as Card3Block } from '@tc96/blocks/application/card/card-3'
import { profile } from './fixtures/card-3.ts'
import { Card4 as Card4Block } from '@tc96/blocks/application/card/card-4'
import { card4Meetings } from './fixtures/card-4.ts'
import { Card5 as Card5Block } from '@tc96/blocks/application/card/card-5'
import { shortcuts } from './fixtures/card-5.ts'
import { Card6 as Card6Block } from '@tc96/blocks/application/card/card-6'
import { jobs } from './fixtures/card-6.ts'
import { Card7 as Card7Block } from '@tc96/blocks/application/card/card-7'
import { contact, items, stats } from './fixtures/card-7.tsx'
import { Card8 as Card8Block } from '@tc96/blocks/application/card/card-8'
import { meetingActions, card8Meetings } from './fixtures/card-8.tsx'
import { Card9 as Card9Block } from '@tc96/blocks/application/card/card-9'
import { delivery, deliveryActions } from './fixtures/card-9.ts'
import { card1PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-1.ts'
import { card2PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-2.ts'
import { card3PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-3.ts'
import { card4PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-4.ts'
import { card5PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-5.ts'
import { card6PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-6.ts'
import { card7PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-7.ts'
import { card8PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-8.ts'
import { card9PtBr } from '../../../vocabulary/pt-br/blocks/application/card/card-9.ts'

const meta = {
  component: Card1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    Card2: Card2Block,
    Card3: Card3Block,
    Card4: Card4Block,
    Card5: Card5Block,
    Card6: Card6Block,
    Card7: Card7Block,
    Card8: Card8Block,
    Card9: Card9Block,
  },
  title: 'Blocks/Application/Card',
} satisfies Meta<typeof Card1Block>

export default meta

export const Card1: StoryObj<typeof Card1Block> = {
  args: { ...card1PtBr, facts },
  name: 'Card1',
}

export const Card2: StoryObj<typeof Card2Block> = {
  args: {
    integrations,
    onConnect: fn(),
  },
  name: 'Card2',
  render: (args) => <Card2Block {...card2PtBr} {...args} />,
}

export const Card3: StoryObj<typeof Card3Block> = {
  args: {
    onFollow: fn(),
    onMessage: fn(),
    profile,
  },
  name: 'Card3',
  render: (args) => <Card3Block {...card3PtBr} locale="pt-BR" {...args} />,
}

export const Card4: StoryObj<typeof Card4Block> = {
  args: {
    meetings: card4Meetings,
    onJoin: fn(),
  },
  name: 'Card4',
  render: (args) => <Card4Block {...card4PtBr} {...args} />,
}

export const Card5: StoryObj<typeof Card5Block> = {
  args: {
    onSelect: fn(),
    shortcuts,
  },
  name: 'Card5',
  render: (args) => <Card5Block {...card5PtBr} {...args} />,
}

export const Card6: StoryObj<typeof Card6Block> = {
  args: {
    jobs,
    onApply: fn(),
    onSaveChange: fn(),
    saved: ['data'],
  },
  name: 'Card6',
  render: (args) => <Card6Block {...card6PtBr} locale="pt-BR" {...args} />,
}

export const Card7: StoryObj<typeof Card7Block> = {
  args: {
    className: 'max-w-sm',
    contact,
    items,
    onAction: fn(),
    stats,
  },
  name: 'Card7',
  render: (args) => <Card7Block {...card7PtBr} locale="pt-BR" {...args} />,
}

export const Card8: StoryObj<typeof Card8Block> = {
  args: {
    actions: meetingActions,
    meetings: card8Meetings,
    onActionSelect: fn(),
    onJoin: fn(),
  },
  name: 'Card8',
  render: (args) => <Card8Block {...card8PtBr} {...args} />,
}

export const Card9: StoryObj<typeof Card9Block> = {
  args: {
    actions: deliveryActions,
    className: 'max-w-md',
    delivery,
    onActionSelect: fn(),
  },
  name: 'Card9',
  render: (args) => <Card9Block {...card9PtBr} {...args} />,
}
