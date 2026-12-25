import type { Meta, StoryObj } from '@storybook/react-vite'
import { GamificationWidget1 as GamificationWidget1Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-1'
import { GamificationWidget2 as GamificationWidget2Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-2'
import { GamificationWidget3 as GamificationWidget3Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-3'
import { GamificationWidget4 as GamificationWidget4Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-4'
import { GamificationWidget5 as GamificationWidget5Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-5'
import { GamificationWidget6 as GamificationWidget6Block } from '@tc96/blocks/application/gamification/widget/gamification-widget-6'
import { gamificationWidget1PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-1.ts'
import { gamificationWidget2PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-2.ts'
import { gamificationWidget3PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-3.ts'
import { gamificationWidget4PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-4.ts'
import { gamificationWidget5PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-5.ts'
import { gamificationWidget6PtBr } from '../../../../vocabulary/pt-br/blocks/application/gamification/widget/gamification-widget-6.ts'
import { gamificationWidget1Args } from './fixtures/gamification-widget-1.tsx'
import { gamificationWidget2Args } from './fixtures/gamification-widget-2.tsx'
import { gamificationWidget3Args } from './fixtures/gamification-widget-3.tsx'
import { gamificationWidget4Args } from './fixtures/gamification-widget-4.tsx'
import { gamificationWidget5Args } from './fixtures/gamification-widget-5.tsx'
import { gamificationWidget6Args } from './fixtures/gamification-widget-6.tsx'

const meta = {
  component: GamificationWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: {
    GamificationWidget2: GamificationWidget2Block,
    GamificationWidget3: GamificationWidget3Block,
    GamificationWidget4: GamificationWidget4Block,
    GamificationWidget5: GamificationWidget5Block,
    GamificationWidget6: GamificationWidget6Block,
  },
  title: 'Blocks/Application/Gamification/Widget',
} satisfies Meta<typeof GamificationWidget1Block>

export default meta

export const GamificationWidget1: StoryObj<typeof GamificationWidget1Block> = {
  args: gamificationWidget1Args,
  name: 'GamificationWidget1',
  render: (args) => (
    <GamificationWidget1Block {...gamificationWidget1PtBr} {...args} />
  ),
}

export const GamificationWidget2: StoryObj<typeof GamificationWidget2Block> = {
  args: gamificationWidget2Args,
  name: 'GamificationWidget2',
  render: (args) => (
    <GamificationWidget2Block {...gamificationWidget2PtBr} {...args} />
  ),
}

export const GamificationWidget3: StoryObj<typeof GamificationWidget3Block> = {
  args: gamificationWidget3Args,
  name: 'GamificationWidget3',
  render: (args) => (
    <GamificationWidget3Block {...gamificationWidget3PtBr} {...args} />
  ),
}

export const GamificationWidget4: StoryObj<typeof GamificationWidget4Block> = {
  args: gamificationWidget4Args,
  name: 'GamificationWidget4',
  render: (args) => (
    <GamificationWidget4Block {...gamificationWidget4PtBr} {...args} />
  ),
}

export const GamificationWidget5: StoryObj<typeof GamificationWidget5Block> = {
  args: gamificationWidget5Args,
  name: 'GamificationWidget5',
  render: (args) => (
    <GamificationWidget5Block {...gamificationWidget5PtBr} {...args} />
  ),
}

export const GamificationWidget6: StoryObj<typeof GamificationWidget6Block> = {
  args: gamificationWidget6Args,
  name: 'GamificationWidget6',
  render: (args) => (
    <GamificationWidget6Block {...gamificationWidget6PtBr} {...args} />
  ),
}
