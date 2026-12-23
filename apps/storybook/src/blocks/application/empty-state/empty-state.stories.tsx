import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState1 as EmptyState1Block } from '@tc96/blocks/application/empty-state/empty-state-1'
import { fn } from 'storybook/test'
import { guides } from './fixtures/empty-state-1.ts'
import { EmptyState2 as EmptyState2Block } from '@tc96/blocks/application/empty-state/empty-state-2'
import { suggestions } from './fixtures/empty-state-2.ts'
import { EmptyState3 as EmptyState3Block } from '@tc96/blocks/application/empty-state/empty-state-3'
import { templates } from './fixtures/empty-state-3.ts'
import { EmptyState4 as EmptyState4Block } from '@tc96/blocks/application/empty-state/empty-state-4'
import { EmptyState5 as EmptyState5Block } from '@tc96/blocks/application/empty-state/empty-state-5'
import { connectors } from './fixtures/empty-state-5.ts'
import { EmptyState6 as EmptyState6Block } from '@tc96/blocks/application/empty-state/empty-state-6'
import { tabs } from './fixtures/empty-state-6.ts'
import { emptyState1PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-1.ts'
import { emptyState2PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-2.ts'
import { emptyState3PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-3.ts'
import { emptyState4PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-4.ts'
import { emptyState5PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-5.ts'
import { emptyState6PtBr } from '../../../vocabulary/pt-br/blocks/application/empty-state/empty-state-6.ts'

const meta = {
  component: EmptyState1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    EmptyState2: EmptyState2Block,
    EmptyState3: EmptyState3Block,
    EmptyState4: EmptyState4Block,
    EmptyState5: EmptyState5Block,
    EmptyState6: EmptyState6Block,
  },
  title: 'Blocks/Application/Empty State',
} satisfies Meta<typeof EmptyState1Block>

export default meta

export const EmptyState1: StoryObj<typeof EmptyState1Block> = {
  args: {
    guides,
    labels: {
      ...emptyState1PtBr.labels,
      description:
        'Importe sua carteira de uma planilha ou cadastre o primeiro cliente à mão.',
      title: 'Você ainda não tem clientes',
    },
    onCreate: fn(),
    onImport: fn(),
  },
  name: 'EmptyState1',
}

export const EmptyState2: StoryObj<typeof EmptyState2Block> = {
  args: {
    onClear: fn(),
    onSuggestion: fn(),
    query: 'fatura atrasada',
    suggestions,
  },
  name: 'EmptyState2',
  render: (args) => <EmptyState2Block {...emptyState2PtBr} {...args} />,
}

export const EmptyState3: StoryObj<typeof EmptyState3Block> = {
  args: { onCreate: fn(), onImport: fn(), onTemplate: fn(), templates },
  name: 'EmptyState3',
  render: (args) => <EmptyState3Block {...emptyState3PtBr} {...args} />,
}

export const EmptyState4: StoryObj<typeof EmptyState4Block> = {
  args: {
    labels: {
      ...emptyState4PtBr.labels,
      description:
        'Convide quem trabalha com você no Projeto Aurora para dividir tarefas e prazos.',
      title: 'Projeto Aurora ainda não tem equipe',
    },
    onCopyLink: fn(),
    onInvite: fn(),
  },
  name: 'EmptyState4',
  render: (args) => <EmptyState4Block {...emptyState4PtBr} {...args} />,
}

export const EmptyState5: StoryObj<typeof EmptyState5Block> = {
  args: {
    connectors,
    labels: {
      ...emptyState5PtBr.labels,
      description:
        'Conecte onde ficam os contratos da Padaria Estrela para importá-los de uma vez.',
    },
    onConnect: fn(),
  },
  name: 'EmptyState5',
  render: (args) => <EmptyState5Block {...emptyState5PtBr} {...args} />,
}

export const EmptyState6: StoryObj<typeof EmptyState6Block> = {
  args: {
    onSetup: fn(),
    onTabChange: fn(),
    tab: 'notifications',
    tabs,
  },
  name: 'EmptyState6',
  render: (args) => <EmptyState6Block {...emptyState6PtBr} {...args} />,
}
