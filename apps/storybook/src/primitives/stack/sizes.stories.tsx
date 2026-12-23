import { Stack } from '@tc96/primitives/stack'
import preview from '../../../.storybook/preview'
import { stackArgs, stackArgTypes, stackControls } from './stack-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Stack/Sizes',
  component: Stack,
  tags: ['!autodocs'],
  parameters: { controls: stackControls },
  args: stackArgs,
  argTypes: stackArgTypes,
})

export const Gap0 = meta.story({ args: { gap: '0' } })

export const Gap1 = meta.story({ args: { gap: '1' } })

export const Gap3 = meta.story({ args: { gap: '3' } })

export const Gap4 = meta.story({ args: { gap: '4' } })

export const Gap6 = meta.story({ args: { gap: '6' } })

export const Gap8 = meta.story({ args: { gap: '8' } })
