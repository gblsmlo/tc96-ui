import type { Meta, StoryObj } from '@storybook/react-vite'
import { Changelog1 as Changelog1Block } from '@tc96/blocks/application/changelog/changelog-1'
import { fn } from 'storybook/test'
import { changelog1PtBr } from '../../../vocabulary/pt-br/blocks/application/changelog/changelog-1.ts'
import { releases } from './fixtures/changelog-1.ts'

const meta = {
  component: Changelog1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Changelog',
} satisfies Meta<typeof Changelog1Block>

export default meta

export const Changelog1: StoryObj<typeof Changelog1Block> = {
  args: { ...changelog1PtBr, locale: 'pt-BR', onRetry: fn(), releases },
  name: 'Changelog1',
}
