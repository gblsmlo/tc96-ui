import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogBackdrop,
  CommandDialogPopup,
  CommandDialogPortal,
  CommandDialogTrigger,
  CommandDialogViewport,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
  CommandShortcut,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
} from './command-fixtures'

const meta = preview.type<{ args: CommandStoryArgs }>().meta({
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  component: Command,
  parameters: { docs: { story: { height: '480px', inline: false } } },
  render: (args) => <ComposedCommand {...args} />,
  subcomponents: {
    CommandCollection,
    CommandDialog,
    CommandDialogBackdrop,
    CommandDialogPopup,
    CommandDialogPortal,
    CommandDialogTrigger,
    CommandDialogViewport,
    CommandEmpty,
    CommandFooter,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandList,
    CommandPanel,
    CommandSeparator,
    CommandShortcut,
  },
  tags: ['autodocs'],
  title: 'Patterns/Command',
})

export const Default = meta.story()
