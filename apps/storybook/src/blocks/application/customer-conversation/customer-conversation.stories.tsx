import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CustomerConversation1 as CustomerConversation1Block,
  type CustomerConversation1Props,
} from '@tc96/blocks/application/customer-conversation/customer-conversation-1'
import {
  CustomerConversation2 as CustomerConversation2Block,
  type CustomerConversation2Props,
} from '@tc96/blocks/application/customer-conversation/customer-conversation-2'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { customerConversation1PtBr } from './fixtures/customer-conversation-1-texts.ts'
import { customerConversation2PtBr } from './fixtures/customer-conversation-2-texts.ts'
import { customerConversationStory } from './fixtures/customer-conversation-api.ts'
import {
  inboxChannels,
  inboxFilters,
  inboxSorts,
  now,
} from './fixtures/customer-conversation-data.ts'
import { useCustomerInbox } from './fixtures/use-customer-inbox.ts'

const inboxArgs = {
  channels: inboxChannels,
  conversations: [],
  filters: inboxFilters,
  filterValues: { state: ['open'] },
  moreActions: [
    { id: 'assign', label: 'Atribuir a mim' },
    { id: 'unread', label: 'Marcar como não lida' },
  ],
  onClosedChange: fn(),
  onConversationSelect: fn(),
  onConversationsRetry: fn(),
  onDetailsChange: fn(),
  onFilterValuesChange: fn(),
  onMoreAction: fn(),
  onRetry: fn(),
  onSend: fn(),
  onSortChange: fn(),
  onViewChange: fn(),
  sortOptions: inboxSorts,
  sortValue: 'newest',
  today: now,
  view: 'all',
} satisfies CustomerConversation1Props

const meta = {
  component: metaComponent<CustomerConversation1Props>(
    CustomerConversation1Block,
  ),
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  subcomponents: { CustomerConversation2: CustomerConversation2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Customer Conversation',
} satisfies Meta<CustomerConversation1Props>

export default meta

export const CustomerConversation1: StoryObj<CustomerConversation1Props> = {
  ...customerConversationStory,
  args: {
    ...customerConversation1PtBr,
    ...inboxArgs,
  },
  name: 'CustomerConversation1',
  render: (args) => <SupportInbox {...args} />,
}

export const CustomerConversation2: StoryObj<CustomerConversation2Props> = {
  ...customerConversationStory,
  args: {
    ...customerConversation2PtBr,
    ...inboxArgs,
    onDetailsOpenChange: fn(),
    onListOpenChange: fn(),
  },
  name: 'CustomerConversation2',
  render: (args) => <CollapsibleSupportInbox {...args} />,
}

/** What the app holds for the page: the choices of the person and the answers of the server. */
function SupportInbox(args: CustomerConversation1Props) {
  return (
    <CustomerConversation1Block {...useCustomerInbox(args, 'camila-entrega')} />
  )
}

/** The same page, where the app also holds which panels are open. */
function CollapsibleSupportInbox(args: CustomerConversation2Props) {
  const [detailsOpen, setDetailsOpen] = useState(args.detailsOpen ?? true)
  const [listOpen, setListOpen] = useState(args.listOpen ?? true)
  return (
    <CustomerConversation2Block
      {...useCustomerInbox(args, 'camila-entrega')}
      detailsOpen={detailsOpen}
      listOpen={listOpen}
      onDetailsOpenChange={(open) => {
        args.onDetailsOpenChange?.(open)
        setDetailsOpen(open)
      }}
      onListOpenChange={(open) => {
        args.onListOpenChange?.(open)
        setListOpen(open)
      }}
    />
  )
}
