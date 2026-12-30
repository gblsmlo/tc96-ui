import { HandIcon, RobotIcon } from '@phosphor-icons/react'
import { FlagProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { FlagCanvas, flagControls } from './flag-fixtures'

const meta = preview.meta({
  args: {
    active: true,
    activeIcon: RobotIcon,
    ariaLabel: 'Modo de execução',
    inactiveIcon: HandIcon,
    inactiveLabel: 'Manual',
    label: 'Automático',
    showInactive: true,
  },
  component: FlagProperty,
  decorators: [FlagCanvas],
  parameters: { controls: flagControls },
  tags: ['autodocs'],
  title: 'Patterns/Properties/FlagProperty',
})

export const Default = meta.story()
