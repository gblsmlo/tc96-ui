import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  type ActivityEntry,
  ActivityFeedWidget,
  ContactWidget,
  DealList,
  DealListItem,
  DealsWidget,
  defineActivity,
  PipelineWidget,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { expect, fn, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component'
import { CrmCanvas } from './crm-canvas.tsx'
import {
  type CrmControls,
  crmControlArgs,
  crmControlArgTypes,
} from './crm-controls.ts'
import { activityClock } from './crm-data.tsx'
import {
  BareDeals,
  ComposedCrm,
  ContactNameOnlyCard,
  Contact as ContactUsage,
  ContactWithoutActivityCard,
  Kpis,
  LeadSources,
  RecentActivity,
  SalesPipeline,
  TopDeals,
} from './crm-layouts.tsx'

type Args = CrmControls & BehaviorArgs

interface BehaviorArgs {
  onPeriodChange: (period: string) => void
}

const stages = [
  { count: 12, id: 'lead', label: 'Lead', value: 40000 },
  { count: 6, id: 'proposal', label: 'Proposal', value: 50000 },
  { count: 2, id: 'won', label: 'Won', value: 10000 },
]

const periods = [
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
] as const

const twoDeals = [
  {
    closeLabel: 'Closes Jun 30',
    company: 'Acme Corp',
    id: 'acme',
    name: 'Website redesign',
    owner: { id: 'ana', label: 'Ana Martins' },
    stage: { label: 'Negotiation', tone: 'warning' as const },
    value: 48000,
  },
  {
    id: 'globex',
    name: 'Annual license',
    stage: { label: 'Won', tone: 'success' as const },
    value: 12500.5,
  },
]

const twoActivities: ActivityEntry[] = [
  {
    actor: { id: 'ana', kind: 'person', label: 'Ana Martins' },
    at: '2026-06-12T13:00:00.000Z',
    id: 'call',
    kind: 'action',
    object: 'Acme Corp',
    verb: 'called',
  },
  {
    actor: { id: 'gabriel', kind: 'person', label: 'Gabriel Melo' },
    at: '2026-06-11T10:00:00.000Z',
    id: 'mail',
    kind: 'action',
    subject: 'a proposal',
    verb: 'sent',
  },
]

const mailSchema = defineActivity({
  connectors: [{ icon: 'email', id: 'gmail', label: 'Gmail' }],
  connectorStates: [{ category: 'done', id: 'sent', label: 'Sent' }],
  labels: { empty: 'No activity', filter: 'Filter', title: 'Activity' },
  version: 1,
})

const wideCanvas: Decorator = (Story) => (
  <div className="w-full max-w-xl">
    <Story />
  </div>
)

const meta = {
  args: { ...crmControlArgs, onPeriodChange: fn() },
  argTypes: {
    ...crmControlArgTypes,
    onPeriodChange: { control: false },
  },
  component: metaComponent(DealsWidget),
  decorators: [CrmCanvas],
  parameters: {
    controls: { exclude: ['empty', 'widget'] },
    layout: 'padded',
  },
  render: (args) => <ComposedCrm {...args} />,
  subcomponents: {
    ActivityFeedWidget,
    ContactWidget,
    DealList,
    DealListItem,
    PipelineWidget,
  },
  title: 'Patterns/Widgets/CRM',
} satisfies Meta<Args>

export default meta

type Story = StoryObj<Args>

export const Default: Story = {}

export const Pipeline: Story = {
  args: { widget: 'pipeline' },
}

export const ActivityFeed: Story = {
  args: { widget: 'activity-feed' },
  name: 'Activity feed',
}

export const Contact: Story = {
  args: { widget: 'contact' },
}

export const Empty: Story = {
  args: { empty: true },
}

export const PipelineWithPeriods: Story = {
  render: () => <SalesPipeline />,
}

export const DealsWithoutDetails: Story = {
  render: () => <BareDeals />,
}

export const ContactWithoutActivity: Story = {
  render: () => <ContactWithoutActivityCard />,
}

export const ContactNameOnly: Story = {
  render: () => <ContactNameOnlyCard />,
}

export const SalesDashboard: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className="grid min-h-screen place-items-center p-6 sm:p-10">
      <div className="grid w-full max-w-5xl gap-4">
        <Kpis />
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="grid content-start gap-4">
            <SalesPipeline />
            <LeadSources />
          </div>
          <div className="grid content-start gap-4">
            <TopDeals />
            <ContactUsage />
            <RecentActivity />
          </div>
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Sales pipeline' }),
    ).toHaveTextContent('$271,900.00')
    await expect(
      canvas.getByRole('region', { name: 'Conversion rate' }),
    ).toHaveTextContent('24%')
    await expect(canvas.getByRole('list', { name: 'Top deals' })).toBeVisible()
  },
}

export const OpenPipeline: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SalesPipeline />,
  play: async ({ canvasElement }) => {
    const widget = within(canvasElement).getByRole('region', {
      name: 'Sales pipeline',
    })
    await expect(widget).toHaveTextContent('Open pipeline value')
    await expect(widget).toHaveTextContent('$271,900.00')
    await expect(within(widget).getByRole('list')).toHaveTextContent('Won')
  },
}

export const TopOpenDeals: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <TopDeals />,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Top deals' })
    await expect(list).toHaveTextContent('Website redesign')
    await expect(list).toHaveTextContent('$48,000.00')
    await expect(list).toHaveTextContent('Negotiation')
  },
}

export const RecentCustomerActivity: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RecentActivity />,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('group', {
      name: 'Recent activity',
    })
    await expect(list).toHaveTextContent('Ana Martins called Acme Corp')
    await expect(list).toHaveTextContent(
      'Marina Souza booked a demo with Initech',
    )
    await expect(list).toHaveTextContent(
      'Ana Martins flagged Umbrella as at risk',
    )
  },
}

export const RecentActivityShowsTheDayOfOlderEntries: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RecentActivity />,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('group', {
      name: 'Recent activity',
    })
    const times = [...list.querySelectorAll('time')]
    await expect(times).toHaveLength(4)
    await expect(times[0]).not.toHaveTextContent(/Jun/)
    await expect(times[2]).toHaveTextContent(/Jun 11/)
    await expect(times[3]).toHaveTextContent(/Jun 10/)
  },
}

export const ContactCard: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ContactUsage />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('region', { name: 'Ana Martins' }),
    ).toHaveTextContent('Head of Operations · Acme Corp')
    await expect(canvas.getByRole('link', { name: 'Email' })).toBeVisible()
    await expect(
      canvas.getByRole('group', { name: 'Recent activity' }),
    ).toHaveTextContent('Gabriel Melo called Ana')
  },
}

const pipeline = () => <PipelineWidget stages={stages} title="Sales pipeline" />

const barsOf = (canvasElement: HTMLElement) => [
  ...canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="pipeline-stage"] [aria-hidden] > div',
  ),
]

export const PipelineSumsTheStages: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: pipeline,
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', {
      name: 'Sales pipeline',
    })
    await expect(region).toHaveTextContent('$100,000.00')
    await expect(region).toHaveTextContent('Total no funil')
  },
}

export const PipelineAnnouncesEachShare: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: pipeline,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('region', { name: 'Sales pipeline' }),
    ).toHaveTextContent('50.00%')
  },
}

export const PipelineScalesBarsToTheLargestStage: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: pipeline,
  play: async ({ canvasElement }) => {
    await expect(barsOf(canvasElement).map((bar) => bar.style.width)).toEqual([
      '80%',
      '100%',
      '20%',
    ])
  },
}

export const PipelineColorsBarsByPosition: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: pipeline,
  play: async ({ canvasElement }) => {
    await expect(
      barsOf(canvasElement).map((bar) => bar.style.backgroundColor),
    ).toEqual(['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)'])
  },
}

export const PipelineListsStagesInOrder: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: pipeline,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', {
      name: 'Sales pipeline',
    })
    await expect(list.tagName).toBe('OL')
    await expect(
      list.querySelectorAll('[data-slot="pipeline-stage"]'),
    ).toHaveLength(3)
  },
}

export const PipelineReportsPeriodChanges: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: ({ onPeriodChange }) => (
    <PipelineWidget
      onPeriodChange={onPeriodChange}
      period="quarter"
      periods={periods}
      stages={stages}
      title="Sales pipeline"
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Month' }),
    )
    await expect(args.onPeriodChange).toHaveBeenCalledTimes(1)
    await expect(args.onPeriodChange).toHaveBeenCalledWith('month')
  },
}

export const PipelinePeriodsReplaceTheAction: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <PipelineWidget
      action={<Button size="sm">Export</Button>}
      period="month"
      periods={periods}
      stages={stages}
      title="Sales pipeline"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Month' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'Export' })).toBeNull()
  },
}

export const DealsShowValueCompanyAndCloseDate: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => <DealsWidget deals={twoDeals} title="Top deals" />,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Top deals' })
    await expect(list).toHaveAttribute('data-slot', 'deal-list')
    await expect(
      list.querySelectorAll('[data-slot="deal-list-item"]'),
    ).toHaveLength(2)
    await expect(list).toHaveTextContent('$48,000.00')
    await expect(list).toHaveTextContent('$12,500.50')
    await expect(list).toHaveTextContent('Acme Corp')
    await expect(list).toHaveTextContent('Closes Jun 30')
  },
}

export const DealsMapTheStageToneToABadge: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => <DealsWidget deals={twoDeals} title="Top deals" />,
  play: async ({ canvasElement }) => {
    const stageBadges = [
      ...canvasElement.querySelectorAll('[data-slot="deal-stage"]'),
    ]
    await expect(stageBadges.map((stage) => stage.textContent)).toEqual([
      'Negotiation',
      'Won',
    ])
    await expect(
      stageBadges.map((stage) => stage.getAttribute('data-tone')),
    ).toEqual(['warning', 'success'])
    await expect(stageBadges[0]).toHaveClass('text-warning-foreground')
  },
}

export const DealsNameTheOwner: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => <DealsWidget deals={twoDeals} title="Top deals" />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('list', { name: 'Responsável' }),
    ).toHaveTextContent('AMAna Martins')
  },
}

export const DealsEmptyLabelWithoutList: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DealsWidget deals={[]} emptyLabel="Nothing open" title="Deals" />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('list')).toBeNull()
    await expect(canvas.getByText('Nothing open')).toHaveAttribute(
      'data-slot',
      'deals-empty',
    )
  },
}

export const ActivityFeedNamesThePersonAndTime: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ActivityFeedWidget
      entries={twoActivities}
      {...activityClock}
      title="Recent activity"
    />
  ),
  play: async ({ canvasElement }) => {
    const items = [
      ...canvasElement.querySelectorAll('[data-slot="activity-item"]'),
    ]
    await expect(items).toHaveLength(2)
    await expect(items[0]).toHaveTextContent('Ana Martins called Acme Corp')
    await expect(items[0]).toHaveTextContent('2 hours ago')
    await expect(items[0]?.querySelector('time')).toHaveAttribute(
      'datetime',
      '2026-06-12T13:00:00.000Z',
    )
  },
}

export const ActivityFeedDrawsEachEntryKind: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ActivityFeedWidget
      entries={[
        ...twoActivities,
        {
          actor: { id: 'gabriel', kind: 'person', label: 'Gabriel Melo' },
          at: '2026-06-12T12:00:00.000Z',
          body: 'Renewal terms agreed.',
          id: 'note',
          kind: 'comment',
        },
        {
          at: '2026-06-12T11:00:00.000Z',
          connector: 'gmail',
          id: 'gmail',
          kind: 'connector',
          object: 'the proposal',
          state: 'sent',
          verb: 'sent',
        },
      ]}
      schema={mailSchema}
      {...activityClock}
      title="Recent activity"
    />
  ),
  play: async ({ canvasElement }) => {
    const kinds = [
      ...canvasElement.querySelectorAll('[data-slot="activity-item"]'),
    ].map((item) => item.getAttribute('data-kind'))
    await expect(kinds).toEqual(['action', 'action', 'comment', 'connector'])
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('article')).toHaveTextContent(
      'Renewal terms agreed.',
    )
    await expect(
      canvasElement.querySelector('[data-slot="activity-connector-status"]'),
    ).toHaveTextContent('Sent')
  },
}

export const ActivityFeedIsAnOrderedList: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ActivityFeedWidget
      entries={twoActivities}
      {...activityClock}
      title="Recent activity"
    />
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Recent activity',
    })
    await expect(group.querySelector('ol')).not.toBeNull()
    await expect(within(group).getAllByRole('listitem')).toHaveLength(2)
  },
}

export const ContactShowsRoleCompanyAndTags: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      company="Acme Corp"
      jobTitle="Head of Ops"
      person={{ id: 'ana', label: 'Ana Martins' }}
      tags={[{ id: 'vip', label: 'VIP' }]}
    />
  ),
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', {
      name: 'Ana Martins',
    })
    await expect(region).toHaveTextContent('Head of Ops · Acme Corp')
    await expect(region).toHaveTextContent('VIP')
  },
}

export const ContactLinksOnlyTheChannelsItReceives: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      email="ana@acme.com"
      person={{ id: 'ana', label: 'Ana Martins' }}
      whatsapp="+55 (11) 98765-4321"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('link', { name: 'E-mail' })).toHaveAttribute(
      'href',
      'mailto:ana@acme.com',
    )
    await expect(
      canvas.getByRole('link', { name: 'WhatsApp' }),
    ).toHaveAttribute('href', 'https://wa.me/5511987654321')
    await expect(canvas.queryByRole('link', { name: 'Ligar' })).toBeNull()
  },
}

export const ContactBuildsAPhoneLink: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      person={{ id: 'joao', label: 'João Lima' }}
      phone="+5511912345678"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('link', { name: 'Ligar' }),
    ).toHaveAttribute('href', 'tel:+5511912345678')
  },
}

export const ContactOpensWhatsAppInANewTab: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      email="ana@acme.com"
      person={{ id: 'ana', label: 'Ana Martins' }}
      whatsapp="+55 (11) 98765-4321"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const whatsapp = canvas.getByRole('link', { name: 'WhatsApp' })
    await expect(whatsapp).toHaveAttribute('target', '_blank')
    await expect(whatsapp).toHaveAttribute('rel', 'noreferrer')
    await expect(
      canvas.getByRole('link', { name: 'E-mail' }),
    ).not.toHaveAttribute('target')
  },
}

export const ContactReusesTheActivityParts: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      entries={[
        {
          actor: { id: 'ana', kind: 'person', label: 'Ana Martins' },
          at: '2026-06-12T13:00:00.000Z',
          id: 'call',
          kind: 'action',
          object: 'about the renewal',
          verb: 'called',
        },
      ]}
      {...activityClock}
      person={{ id: 'ana', label: 'Ana Martins' }}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('group', { name: 'Atividade recente' }),
    ).toHaveTextContent('Ana Martins called about the renewal')
    await expect(
      canvasElement.querySelectorAll('[data-slot="activity-item"]'),
    ).toHaveLength(1)
  },
}

export const ContactEmptyActivity: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ContactWidget
      emptyLabel="Nenhum contato ainda"
      entries={[]}
      person={{ id: 'joao', label: 'João Lima' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Nenhum contato ainda')).toBeVisible()
    await expect(canvas.queryByRole('list')).toBeNull()
  },
}

export const ContactHidesActivityWithoutAList: Story = {
  decorators: [wideCanvas],
  tags: ['!dev', '!autodocs'],
  render: () => <ContactWidget person={{ id: 'joao', label: 'João Lima' }} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByText('Atividade recente')).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="activity-feed-empty"]'),
    ).toBeNull()
  },
}
