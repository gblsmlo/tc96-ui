import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { CrmWidget1 as CrmWidget1Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-1'
import { CrmWidget2 as CrmWidget2Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-2'
import { CrmWidget3 as CrmWidget3Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-3'
import { CrmWidget4 as CrmWidget4Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-4'
import { CrmWidget5 as CrmWidget5Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-5'
import { CrmWidget6 as CrmWidget6Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-6'
import { CrmWidget7 as CrmWidget7Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-7'
import { CrmWidget8 as CrmWidget8Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { CrmWidget9 as CrmWidget9Block } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'
import { crmWidget1PtBr } from './fixtures/crm-widget-1-texts.ts'
import { crmWidget2PtBr } from './fixtures/crm-widget-2-texts.ts'
import { crmWidget3PtBr } from './fixtures/crm-widget-3-texts.ts'
import { crmWidget4PtBr } from './fixtures/crm-widget-4-texts.ts'
import { crmWidget5PtBr } from './fixtures/crm-widget-5-texts.ts'
import { crmWidget6PtBr } from './fixtures/crm-widget-6-texts.ts'
import { crmWidget7PtBr } from './fixtures/crm-widget-7-texts.ts'
import { crmWidget8PtBr } from './fixtures/crm-widget-8-texts.ts'
import { crmWidget9PtBr } from './fixtures/crm-widget-9-texts.ts'
import { contact, items, stats } from './fixtures/crm-widget-5.tsx'
import { crmWidget1Args } from './fixtures/crm-widget-1.tsx'
import { crmWidget2Args } from './fixtures/crm-widget-2.tsx'
import { crmWidget3Args } from './fixtures/crm-widget-3.tsx'
import { crmWidget4Args } from './fixtures/crm-widget-4.tsx'
import { crmWidget8Args } from './fixtures/crm-widget-8.tsx'
import { StatefulCrmWidget8 } from './fixtures/crm-widget-8-story.tsx'
import { crmWidget9Args } from './fixtures/crm-widget-9.ts'

const meta = {
  component: CrmWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: {
    CrmWidget2: CrmWidget2Block,
    CrmWidget3: CrmWidget3Block,
    CrmWidget4: CrmWidget4Block,
    CrmWidget5: CrmWidget5Block,
    CrmWidget6: CrmWidget6Block,
    CrmWidget7: CrmWidget7Block,
    CrmWidget8: CrmWidget8Block,
    CrmWidget9: CrmWidget9Block,
  },
  title: 'Blocks/Widgets/CRM',
} satisfies Meta<typeof CrmWidget1Block>

export default meta

export const CrmWidget1: StoryObj<typeof CrmWidget1Block> = {
  args: crmWidget1Args,
  name: 'CrmWidget1',
  render: (args) => <CrmWidget1Block {...crmWidget1PtBr} {...args} />,
}

export const CrmWidget2: StoryObj<typeof CrmWidget2Block> = {
  args: crmWidget2Args,
  name: 'CrmWidget2',
  render: (args) => <CrmWidget2Block {...crmWidget2PtBr} {...args} />,
}

export const CrmWidget3: StoryObj<typeof CrmWidget3Block> = {
  args: crmWidget3Args,
  name: 'CrmWidget3',
  render: (args) => <CrmWidget3Block {...crmWidget3PtBr} {...args} />,
}

export const CrmWidget4: StoryObj<typeof CrmWidget4Block> = {
  args: crmWidget4Args,
  name: 'CrmWidget4',
  render: (args) => <CrmWidget4Block {...crmWidget4PtBr} {...args} />,
}

export const CrmWidget5: StoryObj<typeof CrmWidget5Block> = {
  args: {
    contact,
    items,
    stats,
  },
  name: 'CrmWidget5',
  render: (args) => (
    <CrmWidget5Block {...crmWidget5PtBr} locale="pt-BR" {...args} />
  ),
}

export const CrmWidget6: StoryObj<typeof CrmWidget6Block> = {
  args: {
    contact: { ...contact, alert: { label: 'Retorno atrasado' } },
    items,
    onAction: fn(),
    stats,
  },
  name: 'CrmWidget6',
  render: (args) => (
    <CrmWidget6Block {...crmWidget6PtBr} locale="pt-BR" {...args} />
  ),
}

export const CrmWidget7: StoryObj<typeof CrmWidget7Block> = {
  args: {
    actions: [
      { id: 'open', label: 'Abrir contato' },
      { id: 'copy', label: 'Copiar email' },
    ],
    onActionSelect: fn(),
    contact: { ...contact, alert: { label: 'Retorno atrasado' } },
    items,
    onAction: fn(),
    stats,
  },
  name: 'CrmWidget7',
  render: (args) => (
    <CrmWidget7Block {...crmWidget7PtBr} locale="pt-BR" {...args} />
  ),
}

export const CrmWidget8: StoryObj<typeof CrmWidget8Block> = {
  args: crmWidget8Args,
  name: 'CrmWidget8',
  render: (args) => (
    <StatefulCrmWidget8 {...crmWidget8PtBr} locale="pt-BR" {...args} />
  ),
}

export const CrmWidget9: StoryObj<typeof CrmWidget9Block> = {
  args: crmWidget9Args,
  name: 'CrmWidget9',
  render: (args) => <CrmWidget9Block {...crmWidget9PtBr} {...args} />,
}
