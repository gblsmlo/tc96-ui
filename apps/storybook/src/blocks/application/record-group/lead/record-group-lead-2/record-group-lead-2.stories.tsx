import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupLead2 as RecordGroupLead2Block } from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-2'
import { expect, screen, userEvent, within } from 'storybook/test'
import {
  compareLeads,
  leadFilters,
  leadLabels,
  leadSortOptions,
  leadStatusOf,
  leads,
} from '../../fixtures/leads.tsx'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

function Leads(controls: Readonly<ShellControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareLeads,
    fieldOf: leadStatusOf,
    filters: leadFilters,
    rows: controls.empty || controls.loading ? [] : leads,
    sortOptions: leadSortOptions,
  })

  return (
    <RecordGroupLead2Block
      labels={leadLabels}
      leads={rows}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: shellArgs,
  argTypes: shellArgTypes,
  component: Leads,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Lead/RecordGroupLead2',
} satisfies Meta<typeof Leads>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupLead2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The leads of a contact: each row is a `RecordGroupLink`, so the whole row navigates to the lead `href`; `renderLink` swaps the default anchor for a router link, as the auth blocks do. A 24px `IconFrame` leads in the status tone, the name is followed by the muted stage and owner, which truncate first, and the meta is the `RecordStatusBadge`. Add creates a new lead and View all opens the full list. The block filters and sorts nothing: the story keeps the filter state and passes the visible leads.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Leads/ })

    await expect(group).toHaveAccessibleName('Leads 3')

    const actions = Array.from(
      group.querySelectorAll(
        '[data-slot="record-group-actions"] > [data-slot]',
      ),
    )
    await expect(
      actions.slice(0, 2).map((action) => action.getAttribute('data-slot')),
    ).toEqual(['record-group-view-all', 'record-group-filter-trigger'])
    await expect(actions).toHaveLength(3)
    await expect(actions[2]).toHaveAttribute('aria-label', 'Novo lead')

    const link = canvas.getByRole('link', { name: /Divórcio consensual/ })
    await expect(link).toHaveAttribute('href', '#lead-divorce')
    await expect(link).toHaveTextContent('Perdido')
    await expect(link).toHaveTextContent('Qualificação · Ana Souza')

    await userEvent.click(canvas.getByRole('button', { name: 'Novo lead' }))
    await expect(args.onAdd).toHaveBeenCalledOnce()

    await userEvent.click(canvas.getByRole('button', { name: 'Filtrar' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Status' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Ganho' }),
    )
    await expect(group).toHaveAccessibleName('Leads 1')
    await userEvent.keyboard('{Escape}{Escape}')
  },
}
