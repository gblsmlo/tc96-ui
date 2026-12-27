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
import {
  contact,
  items,
  stats,
  withItemIcons,
} from './fixtures/crm-widget-5.tsx'
import { crmWidget1Args } from './fixtures/crm-widget-1.tsx'
import { crmWidget2Args } from './fixtures/crm-widget-2.tsx'
import { crmWidget3Args } from './fixtures/crm-widget-3.tsx'
import { crmWidget4Args } from './fixtures/crm-widget-4.tsx'
import { crmWidget8Data, withDealIcons } from './fixtures/crm-widget-8.tsx'
import { StatefulCrmWidget8 } from './fixtures/crm-widget-8-story.tsx'
import { crmWidget9Data } from './fixtures/crm-widget-9.ts'
import { activityClock } from './fixtures/activity-entries.ts'
import { crmWidgetStory, StoredCrmWidget } from './fixtures/crm-widget-api.tsx'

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
  ...crmWidgetStory('crm-widget-1', crmWidget1Args),
  args: { title: crmWidget1Args.title },
  name: 'CrmWidget1',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget1PtBr, ...args }}
      block={CrmWidget1Block}
      complete={() => ({ now: activityClock.now })}
      empty={{ entries: [] }}
      widget="crm-widget-1"
    />
  ),
}

export const CrmWidget2: StoryObj<typeof CrmWidget2Block> = {
  ...crmWidgetStory('crm-widget-2', crmWidget2Args),
  args: {},
  name: 'CrmWidget2',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget2PtBr, ...args }}
      block={CrmWidget2Block}
      complete={() => ({ now: activityClock.now })}
      empty={{ entries: [], person: crmWidget2Args.person }}
      widget="crm-widget-2"
    />
  ),
}

export const CrmWidget3: StoryObj<typeof CrmWidget3Block> = {
  ...crmWidgetStory('crm-widget-3', crmWidget3Args),
  args: { title: crmWidget3Args.title },
  name: 'CrmWidget3',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget3PtBr, ...args }}
      block={CrmWidget3Block}
      empty={{ deals: [] }}
      widget="crm-widget-3"
    />
  ),
}

export const CrmWidget4: StoryObj<typeof CrmWidget4Block> = {
  ...crmWidgetStory('crm-widget-4', crmWidget4Args),
  args: { title: crmWidget4Args.title },
  name: 'CrmWidget4',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget4PtBr, ...args }}
      block={CrmWidget4Block}
      empty={{ stages: [] }}
      widget="crm-widget-4"
    />
  ),
}

export const CrmWidget5: StoryObj<typeof CrmWidget5Block> = {
  ...crmWidgetStory('crm-widget-5', { contact, items, stats }),
  args: {},
  name: 'CrmWidget5',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget5PtBr, locale: 'pt-BR', ...args }}
      block={CrmWidget5Block}
      complete={(data) => ({ items: withItemIcons(data.items) })}
      empty={{ contact, items: [], stats: [] }}
      widget="crm-widget-5"
    />
  ),
}

export const CrmWidget6: StoryObj<typeof CrmWidget6Block> = {
  ...crmWidgetStory('crm-widget-6', {
    contact: { ...contact, alert: { label: 'Retorno atrasado' } },
    items,
    stats,
  }),
  args: { onAction: fn() },
  name: 'CrmWidget6',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget6PtBr, locale: 'pt-BR', ...args }}
      block={CrmWidget6Block}
      complete={(data) => ({ items: withItemIcons(data.items) })}
      empty={{ contact, items: [], stats: [] }}
      widget="crm-widget-6"
    />
  ),
}

export const CrmWidget7: StoryObj<typeof CrmWidget7Block> = {
  ...crmWidgetStory('crm-widget-7', {
    contact: { ...contact, alert: { label: 'Retorno atrasado' } },
    items,
    stats,
  }),
  args: {
    actions: [
      { id: 'open', label: 'Abrir contato' },
      { id: 'copy', label: 'Copiar email' },
    ],
    onAction: fn(),
    onActionSelect: fn(),
  },
  name: 'CrmWidget7',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget7PtBr, locale: 'pt-BR', ...args }}
      block={CrmWidget7Block}
      complete={(data) => ({ items: withItemIcons(data.items) })}
      empty={{ contact, items: [], stats: [] }}
      widget="crm-widget-7"
    />
  ),
}

export const CrmWidget8: StoryObj<typeof CrmWidget8Block> = {
  ...crmWidgetStory('crm-widget-8', crmWidget8Data),
  args: {
    onAction: fn(),
    onKindFilterChange: fn(),
    title: crmWidget8Data.title,
  },
  name: 'CrmWidget8',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget8PtBr, locale: 'pt-BR', ...args }}
      block={StatefulCrmWidget8}
      complete={(data) => ({ items: withDealIcons(data.items) })}
      empty={{ periods: [], stats: [] }}
      widget="crm-widget-8"
    />
  ),
}

export const CrmWidget9: StoryObj<typeof CrmWidget9Block> = {
  ...crmWidgetStory('crm-widget-9', crmWidget9Data),
  args: { onAdvance: fn(), onWin: fn(), title: crmWidget9Data.title },
  name: 'CrmWidget9',
  render: (args) => (
    <StoredCrmWidget
      args={{ ...crmWidget9PtBr, ...args }}
      block={CrmWidget9Block}
      complete={(data, save) => ({
        alert: data.outcome ? undefined : data.alert,
        onAdvance: (stage) => {
          args.onAdvance?.(stage)
          save({
            stage,
            stats: [
              { id: 'inStage', label: 'Na etapa', value: '0 dias' },
              ...crmWidget9Data.stats.slice(1),
            ],
          })
        },
        onWin: () => {
          args.onWin?.()
          save({ outcome: 'won', stats: [] })
        },
      })}
      empty={{ stage: '', stages: [] }}
      widget="crm-widget-9"
    />
  ),
}
